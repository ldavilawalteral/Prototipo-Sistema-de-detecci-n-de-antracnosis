import React from 'react';
import XaiCard from './XaiCard';
import VerdictCard from './VerdictCard';
import EdgeMetricsCard from './EdgeMetricsCard';
import RecommendationsSection from './RecommendationsSection';
import { ArrowLeft, CheckCircle2, ShieldCheck, FileCheck } from 'lucide-react';

export default function ResultsDashboard({ 
  result, 
  originalImage, 
  imageName, 
  onResetScan, 
  onDownloadReport 
}) {
  const isAntracnosis = result?.diagnostico?.toLowerCase().includes('antracnosis');

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 pb-16 space-y-6 animate-fade-in">
      
      {/* Barra superior de estado de diagnóstico */}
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
                Resultado de Análisis Fitosanitario
              </span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 truncate max-w-xs sm:max-w-md">
              {imageName || 'Muestra_Foliar_Mango.jpg'}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 self-end sm:self-center">
          <FileCheck className="w-4 h-4 text-emerald-600" />
          <span>ID Evaluación: <code className="font-mono text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">MNG-2026-X88</code></span>
        </div>
      </div>

      {/* Tarjeta B: Veredicto Principal (Destacado en la parte superior para rápida lectura) */}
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

    </div>
  );
}

