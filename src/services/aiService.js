/**
 * Servicio de Inferencia para Detección de Antracnosis Foliar en Mango
 * 
 * Conexión HTTP real (POST) hacia el backend FastAPI en:
 * http://127.0.0.1:8000/predict
 * 
 * Envía la imagen mediante FormData bajo la clave 'file' y procesa el JSON:
 * {
 *   "estado": "exito",
 *   "diagnostico": "Antracnosis" | "Hoja Sana",
 *   "nivel_confianza": 0.987,
 *   "tiempo_inferencia_ms": 42.15,
 *   "gradcam_url": "data:image/jpeg;base64,..."
 * }
 */

export const API_URL = "http://127.0.0.1:8000/predict";

// Muestra real proporcionada para simulación / prueba de Antracnosis
export const SAMPLE_ANTRACNOSIS = {
  id: 'sample-antracnosis',
  name: 'Muestra_Mango_Antracnosis_Campo.jpg',
  imageUrl: '/samples/hoja_antracnosis.jpg',
  description: 'Hoja de mango con severas lesiones necróticas circulares coalescentes a lo largo del margen foliar.'
};

// Muestra real proporcionada para simulación / prueba de Hoja Sana
export const SAMPLE_SANA = {
  id: 'sample-sana',
  name: 'Muestra_Mango_Hoja_Sana_Control.jpg',
  imageUrl: '/samples/hoja_sana.jpg',
  description: 'Hoja de mango íntegra, sin necrosis ni sintomatología de Colletotrichum gloeosporioides.'
};

/**
 * Envía una imagen al backend en FastAPI mediante petición POST real con FormData.
 *
 * @param {File|Blob|Object} file - Archivo de imagen a analizar
 * @returns {Promise<Object>} JSON con diagnóstico, nivel de confianza, tiempo de inferencia y mapa Grad-CAM
 */
export async function analyzeImage(file) {
  const formData = new FormData();

  // Asegurar que file sea un Blob/File válido
  let fileBlob = file;

  if (!(fileBlob instanceof Blob)) {
    if (file?.previewUrl) {
      // Si proviene de una muestra o DataURL, convertir a Blob
      const response = await fetch(file.previewUrl);
      fileBlob = await response.blob();
    } else if (typeof file === 'string') {
      const response = await fetch(file);
      fileBlob = await response.blob();
    } else {
      throw new Error("El archivo proporcionado no es un Blob o File de imagen válido.");
    }
  }

  // Nombre de archivo por defecto si no está definido
  const fileName = file?.name || (fileBlob instanceof File ? fileBlob.name : 'hoja_mango.jpg');

  // Enviar bajo la clave 'file' requerida por FastAPI (file: UploadFile = File(...))
  formData.append('file', fileBlob, fileName);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      let errorDetail = `Error en el servidor de inferencia (HTTP ${response.status})`;
      try {
        const errorJson = await response.json();
        if (errorJson.detail) {
          errorDetail = errorJson.detail;
        }
      } catch (_) {}
      throw new Error(errorDetail);
    }

    const data = await response.json();

    // Interpretar veredicto para recomendaciones agronómicas
    const isAntracnosis = data.diagnostico?.toLowerCase().includes('antracnosis');

    const recomendaciones = isAntracnosis
      ? [
          "Aislar y realizar poda fitosanitaria de los brotes y ramas afectadas para evitar la diseminación por salpicaduras de lluvia o viento.",
          "Desinfectar minuciosamente las tijeras de podar con solución de hipoclorito de sodio al 1% o alcohol al 70% entre árbol y árbol.",
          "Aplicar fungicida cúprico protector (Oxicloruro de Cobre o Sulfato de Cobre tribásico) o fungicida sistémico autorizado según fenología de floración.",
          "Programar re-inspección foliar en 7 días para verificar la detención del avance de los bordes necróticos."
        ]
      : [
          "El tejido foliar se encuentra sano y sin presencia visible del hongo Colletotrichum gloeosporioides.",
          "Mantener el programa habitual de nutrición foliar (balance de Potasio, Calcio y Boro) para fortalecer la cutícula de las hojas.",
          "Continuar con el monitoreo preventivo quincenal durante períodos secos y semanal durante temporadas de lluvia."
        ];

    return {
      estado: data.estado || "exito",
      diagnostico: data.diagnostico,
      nivel_confianza: typeof data.nivel_confianza === 'number' ? data.nivel_confianza : parseFloat(data.nivel_confianza),
      tiempo_inferencia_ms: typeof data.tiempo_inferencia_ms === 'number' ? data.tiempo_inferencia_ms : parseFloat(data.tiempo_inferencia_ms),
      gradcam_url: data.gradcam_url,
      metadata: {
        modelo: "MobileNetV3Small (Optimizado)",
        precision: "FP32 / Keras Graph",
        resolucion_entrada: "240x320",
        timestamp: new Date().toISOString(),
        servidor: "FastAPI / Uvicorn",
        endpoint: API_URL
      },
      recomendaciones: recomendaciones
    };
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error(
        `No se pudo establecer conexión con el backend en ${API_URL}. ` +
        `Asegúrate de haber iniciado el servidor FastAPI ejecutando: 'uvicorn main:app --reload' dentro del directorio backend.`
      );
    }
    throw error;
  }
}

// Mantener compatibilidad con el nombre anterior
export const mockAnalyzeImage = analyzeImage;

/**
 * Plantilla de código de referencia de backend/main.py
 */
export const FASTAPI_CODE_SNIPPET = `# backend/main.py - FastAPI Inference Endpoint
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
from PIL import Image
import numpy as np
import io, time

app = FastAPI(title="MangoScan AI API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = tf.keras.models.load_model("modelo_antracnosis.keras")

@app.post("/predict")
async def predict_leaf(file: UploadFile = File(...)):
    contents = await file.read()
    image = Image.open(io.BytesIO(contents)).convert("RGB").resize((320, 240))
    img_array = np.array(image, dtype=np.float32)
    input_tensor = np.expand_dims(img_array, axis=0)

    inicio = time.perf_counter()
    pred = model.predict(input_tensor, verbose=0)[0][0]
    tiempo_ms = round((time.perf_counter() - inicio) * 1000, 2)

    prob_sana = float(pred)
    prob_antracnosis = 1.0 - prob_sana

    diagnostico = "Antracnosis" if prob_antracnosis >= 0.5 else "Hoja Sana"
    nivel_confianza = round(prob_antracnosis if prob_antracnosis >= 0.5 else prob_sana, 4)
    gradcam_url = generar_gradcam_base64(img_array)

    return {
        "estado": "exito",
        "diagnostico": diagnostico,
        "nivel_confianza": nivel_confianza,
        "tiempo_inferencia_ms": tiempo_ms,
        "gradcam_url": gradcam_url,
    }
`;
