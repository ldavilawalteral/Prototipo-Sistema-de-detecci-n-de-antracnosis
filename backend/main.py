import io
import time
import base64
from pathlib import Path
import cv2
import numpy as np
import tensorflow as tf
import pillow_heif
from PIL import Image, ImageOps
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# Registrar decodificador universal (incluye .heic / .heif de celulares)
pillow_heif.register_heif_opener()

app = FastAPI(title="MangoScan AI — Cascada Validador + FocoFoliar-Net", version="4.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

IMG_HEIGHT = 240
IMG_WIDTH = 320
UMBRAL_MANGO = 0.75  # Umbral calibrado en validación

BASE_DIR = Path(__file__).parent
RUTA_VALIDADOR = BASE_DIR / "validador_mango.keras"
RUTA_MODELO = BASE_DIR / "modelo_antracnosis.keras"

# 1. Cargar ambos modelos en memoria al iniciar el servidor
validador_model = tf.keras.models.load_model(str(RUTA_VALIDADOR), compile=False)
focofoliar_model = tf.keras.models.load_model(str(RUTA_MODELO), compile=False)

# 2. Submodelo Grad-CAM sobre capa_gradcam_final (15x20) y logit de FocoFoliar-Net
grad_model = tf.keras.Model(
    inputs=focofoliar_model.inputs,
    outputs=[
        focofoliar_model.get_layer("capa_gradcam_final").output,
        focofoliar_model.get_layer("logit").output,
    ],
)


@tf.function(input_signature=[tf.TensorSpec((1, IMG_HEIGHT, IMG_WIDTH, 3), tf.float32)])
def inferir_validador(x):
    return validador_model(x, training=False)


@tf.function(input_signature=[tf.TensorSpec((1, IMG_HEIGHT, IMG_WIDTH, 3), tf.float32)])
def inferir_focofoliar(x):
    return focofoliar_model(x, training=False)


# 3. Precalentamiento de ambos grafos para garantizar baja latencia desde la primera foto
_cero = tf.zeros((1, IMG_HEIGHT, IMG_WIDTH, 3), dtype=tf.float32)
_ = inferir_validador(_cero).numpy()
_ = inferir_focofoliar(_cero).numpy()


def preprocesar_imagen_universal(contents: bytes) -> tuple[np.ndarray, bool]:
    """Convierte cualquier imagen al tensor 240x320 RGB en rango [0, 255] usado en ambos modelos."""
    try:
        image = Image.open(io.BytesIO(contents))
        image = ImageOps.exif_transpose(image)
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Archivo no reconocido como imagen válida (acepta JPG, PNG, WEBP, HEIC, BMP, TIFF).",
        )

    if image.mode in ("RGBA", "LA") or (image.mode == "P" and "transparency" in image.info):
        fondo = Image.new("RGB", image.size, (255, 255, 255))
        img_rgba = image.convert("RGBA")
        fondo.paste(img_rgba, mask=img_rgba.split()[-1])
        image = fondo
    else:
        image = image.convert("RGB")

    es_vertical = image.height > image.width
    if es_vertical:
        image = image.rotate(90, expand=True)

    image = image.resize((IMG_WIDTH, IMG_HEIGHT), Image.Resampling.LANCZOS)
    img_array = np.array(image, dtype=np.float32)  # [0, 255]
    return img_array, es_vertical


def generar_gradcam_base64(img_array: np.ndarray, es_vertical: bool, alpha: float = 0.55) -> str:
    input_tensor = tf.convert_to_tensor(np.expand_dims(img_array, axis=0), dtype=tf.float32)

    with tf.GradientTape() as tape:
        conv_outputs, logit = grad_model(input_tensor, training=False)
        puntaje_antracnosis = -logit[:, 0]

    grads = tape.gradient(puntaje_antracnosis, conv_outputs)
    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))

    conv_outputs = conv_outputs[0]
    heatmap = conv_outputs @ pooled_grads[..., tf.newaxis]
    heatmap = tf.squeeze(heatmap)
    heatmap = tf.maximum(heatmap, 0) / (tf.math.reduce_max(heatmap) + 1e-8)
    heatmap = heatmap.numpy()

    heatmap_resized = cv2.resize(heatmap, (IMG_WIDTH, IMG_HEIGHT))
    heatmap_colored = cv2.applyColorMap(np.uint8(255 * heatmap_resized), cv2.COLORMAP_JET)
    heatmap_colored = cv2.cvtColor(heatmap_colored, cv2.COLOR_BGR2RGB)

    peso = (alpha * heatmap_resized)[..., None]
    superimposed = np.uint8(heatmap_colored * peso + img_array * (1 - peso))

    if es_vertical:
        superimposed = np.array(Image.fromarray(superimposed).rotate(-90, expand=True))

    superimposed_bgr = cv2.cvtColor(superimposed, cv2.COLOR_RGB2BGR)
    _, buffer = cv2.imencode(".jpg", superimposed_bgr, [int(cv2.IMWRITE_JPEG_QUALITY), 92])
    b64_str = base64.b64encode(buffer).decode("utf-8")
    return f"data:image/jpeg;base64,{b64_str}"


@app.get("/")
def health_check():
    return {
        "status": "online",
        "modelo": "Cascada: Validador Hoja de Mango + FocoFoliar-Net - MangoScan AI",
        "umbral_validador": UMBRAL_MANGO,
    }


@app.post("/predict")
async def predict_leaf(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        img_array, es_vertical = preprocesar_imagen_universal(contents)
        input_tensor = tf.convert_to_tensor(np.expand_dims(img_array, axis=0), dtype=tf.float32)

        # ETAPA 1: Validar si la fotografía corresponde a una hoja de mango
        t0 = time.perf_counter()
        prob_es_mango = float(inferir_validador(input_tensor).numpy()[0][0])
        t_val_ms = (time.perf_counter() - t0) * 1000

        if prob_es_mango < UMBRAL_MANGO:
            return {
                "estado": "no_valido",
                "es_hoja_mango": False,
                "diagnostico": "No es una hoja de mango",
                "mensaje": "La imagen no corresponde a una hoja de mango. Enfoque claramente una hoja de mango e intente nuevamente.",
                "nivel_confianza": round(1.0 - prob_es_mango, 4),
                "probabilidad_mango": round(prob_es_mango, 4),
                "tiempo_inferencia_ms": round(t_val_ms, 2),
                "gradcam_url": None,
            }

        # ETAPA 2: Diagnóstico fitosanitario con FocoFoliar-Net
        t1 = time.perf_counter()
        pred = inferir_focofoliar(input_tensor).numpy()[0][0]
        t_cls_ms = (time.perf_counter() - t1) * 1000

        tiempo_total_ms = round(t_val_ms + t_cls_ms, 2)

        # {'Anthracnose': 0, 'Healthy': 1}
        prob_sana = float(pred)
        prob_antracnosis = 1.0 - prob_sana

        if prob_antracnosis >= 0.5:
            diagnostico = "Antracnosis"
            nivel_confianza = round(prob_antracnosis, 4)
        else:
            diagnostico = "Hoja Sana"
            nivel_confianza = round(prob_sana, 4)

        gradcam_url = generar_gradcam_base64(img_array, es_vertical)

        return {
            "estado": "exito",
            "es_hoja_mango": True,
            "diagnostico": diagnostico,
            "nivel_confianza": nivel_confianza,
            "probabilidad_mango": round(prob_es_mango, 4),
            "tiempo_inferencia_ms": tiempo_total_ms,
            "gradcam_url": gradcam_url,
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error procesando la imagen: {str(e)}")