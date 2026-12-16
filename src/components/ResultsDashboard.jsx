import React from 'react';
import XaiCard from './XaiCard';
import VerdictCard from './VerdictCard';
import EdgeMetricsCard from './EdgeMetricsCard';
import RecommendationsSection from './RecommendationsSection';
import {
  ArrowLeft,
  FileCheck,
  AlertTriangle,
  RotateCcw,
  Clock,
  Camera
} from 'lucide-react';

export default function ResultsDashboard({
  result,
  originalImage,
  imageName,
  onResetScan,
  onDownloadReport
}) {
  const isNoValido = result?.estado === 'no_valido' || result?.es_hoja_mango === false;
  const isAntracnosis = !isNoValido && result?.diagnostico?.toLowerCase().includes('antracnosis');

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 pb-16 space-y-6 animate-fade-in">

      {/* Barra superior de estado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onResetScan}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Volver a la zona de carga"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isNoValido
                  ? 'Validación de Entrada — Imagen No Compatible'
                  : 'Resultado de Análisis Fitosanitario'}
              </span>
              <span
                className={`flex h-2 w-2 rounded-full ${isNoValido ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
              />
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 truncate max-w-xs sm:max-w-md">
              {imageName || 'Muestra_Foliar_Mango.jpg'}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 self-end sm:self-center">
          <FileCheck className={`w-4 h-4 ${isNoValido ? 'text-amber-600' : 'text-emerald-600'}`} />
          <span>
            ID Evaluación:{' '}
            <code className="font-mono text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
              MNG-2026-X88
            </code>
          </span>
        </div>
      </div>

      {isNoValido ? (
        /* Vista de rechazo controlado cuando la imagen no corresponde a una hoja de mango */
        <div className="bg-white rounded-2xl border border-amber-200 shadow-xs overflow-hidden">
          <div className="bg-amber-50/90 border-b border-amber-200/80 px-6 py-5 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-100 text-amber-700 shrink-0">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-700">
                Filtro de Dominio Activado
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {result.diagnostico || 'No es una hoja de mango'}
              </h3>
              <p className="text-sm sm:text-base text-slate-700">
                {result.mensaje ||
                  'La imagen no corresponde a una hoja de mango. Enfoque claramente una hoja de mango e intente nuevamente.'}
              </p>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
            {originalImage && (
              <div className="md:col-span-2">
                <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50 aspect-[4/3]">
                  <img
                    src={originalImage}
                    alt="Imagen rechazada por el validador"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-amber-600/95 text-white text-xs font-semibold shadow-xs">
                    Imagen descartada
                  </span>
                </div>
              </div>
            )}

            <div className={`${originalImage ? 'md:col-span-3' : 'md:col-span-5'} space-y-4`}>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                  <Camera className="w-4 h-4 text-amber-600" />
                  <span>Guía rápida para una captura válida</span>
                </div>
                <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                  {(result.recomendaciones || []).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>
                    Verificación completada en{' '}
                    <strong className="text-slate-700">{result.tiempo_inferencia_ms} ms</strong>
                    {' · '}No se ejecutó el diagnóstico fitosanitario
                  </span>
                </div>

                <button
                  onClick={onResetScan}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-xs transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Intentar con otra fotografía</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Flujo normal cuando el validador confirma que SÍ es una hoja de mango */
        <>
          {/* Tarjeta B: Veredicto Principal */}
          <VerdictCard
            diagnostico={result.diagnostico}
            nivelConfianza={result.nivel_confianza}
          />

          {/* Tarjeta A: Inteligencia Artificial Explicable (XAI - Grad-CAM) */}
          <XaiCard
            originalImage={originalImage}
            isAntracnosis={isAntracnosis}
            gradcamUrl={result.gradcam_url}
          />

          {/* Tarjeta C: Métricas Edge Computing */}
          <EdgeMetricsCard
            tiempoInferencia={result.tiempo_inferencia_ms}
            metadata={result.metadata}
          />

          {/* Sección 6: Recomendaciones Agronómicas y Botones */}
          <RecommendationsSection
            diagnostico={result.diagnostico}
            recomendaciones={result.recomendaciones}
            onResetScan={onResetScan}
            onDownloadReport={onDownloadReport}
          />
        </>
      )}

    </div>
  );
}