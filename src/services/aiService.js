/**
 * Servicio de Inferencia para Detección de Antracnosis Foliar en Mango
 *
 * Conexión HTTP real (POST) hacia el backend FastAPI en:
 * http://127.0.0.1:8000/predict
 *
 * Envía la imagen mediante FormData bajo la clave 'file' y procesa el JSON en cascada:
 * - Si pasa el validador:
 *   { estado: "exito", es_hoja_mango: true, diagnostico: "Antracnosis" | "Hoja Sana", ... }
 * - Si NO es una hoja de mango:
 *   { estado: "no_valido", es_hoja_mango: false, diagnostico: "No es una hoja de mango", mensaje: "...", ... }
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
 * @returns {Promise<Object>} JSON con diagnóstico, validación de dominio, confianza, latencia y Grad-CAM
 */
export async function analyzeImage(file) {
  const formData = new FormData();

  let fileBlob = file;

  if (!(fileBlob instanceof Blob)) {
    if (file?.previewUrl) {
      const response = await fetch(file.previewUrl);
      fileBlob = await response.blob();
    } else if (typeof file === 'string') {
      const response = await fetch(file);
      fileBlob = await response.blob();
    } else {
      throw new Error("El archivo proporcionado no es un Blob o File de imagen válido.");
    }
  }

  const fileName = file?.name || (fileBlob instanceof File ? fileBlob.name : 'hoja_mango.jpg');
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
      } catch (_) { }
      throw new Error(errorDetail);
    }

    const data = await response.json();

    const isNoValido = data.estado === "no_valido" || data.es_hoja_mango === false;
    const isAntracnosis = !isNoValido && data.diagnostico?.toLowerCase().includes('antracnosis');

    let recomendaciones = [];
    if (isNoValido) {
      recomendaciones = [
        "Asegúrese de fotografiar únicamente una hoja de mango (Mangifera indica L.).",
        "Enfoque la lámina completa a unos 20 cm de distancia evitando otros objetos o especies vegetales.",
        "Evite el contraluz intenso, reflejos directos o fotografías movidas."
      ];
    } else if (isAntracnosis) {
      recomendaciones = [
        "Aislar y realizar poda fitosanitaria de los brotes y ramas afectadas para evitar la diseminación por salpicaduras de lluvia o viento.",
        "Desinfectar minuciosamente las tijeras de podar con solución de hipoclorito de sodio al 1% o alcohol al 70% entre árbol y árbol.",
        "Aplicar fungicida cúprico protector (Oxicloruro de Cobre o Sulfato de Cobre tribásico) o fungicida sistémico autorizado según fenología de floración.",
        "Programar re-inspección foliar en 7 días para verificar la detención del avance de los bordes necróticos."
      ];
    } else {
      recomendaciones = [
        "El tejido foliar se encuentra sano y sin presencia visible del hongo Colletotrichum gloeosporioides.",
        "Mantener el programa habitual de nutrición foliar (balance de Potasio, Calcio y Boro) para fortalecer la cutícula de las hojas.",
        "Continuar con el monitoreo preventivo quincenal durante períodos secos y semanal durante temporadas de lluvia."
      ];
    }

    return {
      estado: data.estado || "exito",
      es_hoja_mango: !isNoValido,
      diagnostico: data.diagnostico,
      mensaje: data.mensaje || null,
      nivel_confianza: typeof data.nivel_confianza === 'number' ? data.nivel_confianza : parseFloat(data.nivel_confianza),
      probabilidad_mango: data.probabilidad_mango !== undefined ? parseFloat(data.probabilidad_mango) : null,
      tiempo_inferencia_ms: typeof data.tiempo_inferencia_ms === 'number' ? data.tiempo_inferencia_ms : parseFloat(data.tiempo_inferencia_ms),
      gradcam_url: isNoValido ? null : data.gradcam_url,
      metadata: {
        modelo: isNoValido
          ? "Validador Hoja de Mango (MobileNetV3Small)"
          : "FocoFoliar-Net + Validador (Cascada)",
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
 * Plantilla de código de referencia de backend/main.py (arquitectura en cascada)
 */
export const FASTAPI_CODE_SNIPPET = `# backend/main.py - Cascada: Validador Hoja de Mango + FocoFoliar-Net
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
import numpy as np
import time

app = FastAPI(title="MangoScan AI — Cascada", version="4.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

UMBRAL_MANGO = 0.75
validador_model = tf.keras.models.load_model("validador_mango.keras", compile=False)
focofoliar_model = tf.keras.models.load_model("modelo_antracnosis.keras", compile=False)

@app.post("/predict")
async def predict_leaf(file: UploadFile = File(...)):
    img_array, es_vertical = preprocesar_imagen_universal(await file.read())
    input_tensor = tf.convert_to_tensor(np.expand_dims(img_array, axis=0), dtype=tf.float32)

    # Etapa 1: Filtro de dominio (Hoja de mango vs. Otros)
    t0 = time.perf_counter()
    prob_mango = float(inferir_validador(input_tensor).numpy()[0][0])
    t_val_ms = (time.perf_counter() - t0) * 1000

    if prob_mango < UMBRAL_MANGO:
        return {
            "estado": "no_valido",
            "es_hoja_mango": False,
            "diagnostico": "No es una hoja de mango",
            "mensaje": "La imagen no corresponde a una hoja de mango.",
            "nivel_confianza": round(1.0 - prob_mango, 4),
            "tiempo_inferencia_ms": round(t_val_ms, 2),
            "gradcam_url": None,
        }

    # Etapa 2: Diagnóstico fitosanitario con FocoFoliar-Net + Grad-CAM
    t1 = time.perf_counter()
    prob_sana = float(inferir_focofoliar(input_tensor).numpy()[0][0])
    t_cls_ms = (time.perf_counter() - t1) * 1000

    prob_antracnosis = 1.0 - prob_sana
    diagnostico = "Antracnosis" if prob_antracnosis >= 0.5 else "Hoja Sana"

    return {
        "estado": "exito",
        "es_hoja_mango": True,
        "diagnostico": diagnostico,
        "nivel_confianza": round(prob_antracnosis if prob_antracnosis >= 0.5 else prob_sana, 4),
        "tiempo_inferencia_ms": round(t_val_ms + t_cls_ms, 2),
        "gradcam_url": generar_gradcam_base64(img_array, es_vertical),
    }
`;