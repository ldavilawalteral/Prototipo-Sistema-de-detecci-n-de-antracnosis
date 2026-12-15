import React from 'react';
import { 
  FileText, 
  RefreshCw, 
  ShieldCheck, 
  AlertOctagon, 
  CheckCircle2, 
  Calendar, 
  Droplets, 
  Scissors, 
  FlaskConical,
  Printer
} from 'lucide-react';

export default function RecommendationsSection({ 
  diagnostico, 
  recomendaciones, 
  onResetScan, 
  onDownloadReport 
}) {
  const isAntracnosis = diagnostico?.toLowerCase().includes('antracnosis');

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6">
      
      {/* Cabecera de la Sección */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
            <FlaskConical className="w-4 h-4 text-emerald-700" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Recomendaciones Agronómicas Automáticas
            </h3>
            <p className="text-xs text-slate-500">
              Plan de manejo fitosanitario prescrito por el sistema experto
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-slate-500 hidden sm:inline-block">
          Protocolo Fitosanitario ICA / SENASA
        </span>
      </div>

      {/* Cuadro de texto con recomendaciones automáticas */}
      <div className={`rounded-xl p-4 sm:p-5 border mb-6
        ${isAntracnosis 
          ? 'bg-amber-50/50 border-amber-200/80 text-amber-950' 
          : 'bg-emerald-50/50 border-emerald-200/80 text-emerald-950'
        }
      `}>
        <div className="flex items-center gap-2 mb-3">
          {isAntracnosis ? (
            <AlertOctagon className="w-5 h-5 text-amber-600 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          )}
          <h4 className="font-bold text-sm sm:text-base text-slate-800">
            {isAntracnosis 
              ? 'Acciones Correctivas y Terapéuticas Inmediatas' 
              : 'Protocolo de Mantenimiento y Nutrición Preventiva'
            }
          </h4>
        </div>

        {/* Lista estructurada de recomendaciones */}
        <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
          {recomendaciones && recomendaciones.length > 0 ? (
            recomendaciones.map((rec, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0
                  ${isAntracnosis ? 'bg-amber-500' : 'bg-emerald-500'}
                `} />
                <span className="leading-relaxed">{rec}</span>
              </li>
            ))
          ) : (
            <>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <span>Poda fitosanitaria de brotes afectados eliminando material a 10 cm del tejido sano.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <span>Aplicación de fungicida cúprico protector (Oxicloruro de Cobre a 2.5 g/L de agua).</span>
              </li>
            </>
          )}
        </ul>

        {/* Parámetros clave de monitoreo para el agrónomo */}
        <div className="mt-4 pt-3 border-t border-slate-200/60 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-slate-600">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Frecuencia: <strong>{isAntracnosis ? 'Cada 7 días' : 'Cada 15 días'}</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <Droplets className="w-3.5 h-3.5 text-slate-400" />
            <span>Condición crítica: <strong>HR &gt; 80% / 28°C</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <Scissors className="w-3.5 h-3.5 text-slate-400" />
            <span>Manejo: <strong>Desinfección al 70%</strong></span>
          </div>
        </div>
      </div>

      {/* Botones de acción principales (Grandes, táctiles para móvil) */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        
        {/* Botón: Descargar Reporte PDF */}
        <button
          type="button"
          onClick={onDownloadReport}
          className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm bg-slate-900 hover:bg-slate-800 active:bg-black text-white shadow-md hover:shadow-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-slate-900/30"
        >
          <FileText className="w-4 h-4 text-emerald-400" />
          <span>Descargar Reporte PDF</span>
        </button>

        {/* Botón: Escanear Nueva Hoja */}
        <button
          type="button"
          onClick={onResetScan}
          className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-md hover:shadow-lg shadow-emerald-600/20 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Escanear Nueva Hoja</span>
        </button>

      </div>

    </div>
  );
}

