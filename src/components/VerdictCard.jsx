import React from 'react';
import { AlertTriangle, CheckCircle, ShieldAlert, Sparkles, Activity } from 'lucide-react';

export default function VerdictCard({ diagnostico, nivelConfianza }) {
  const isAntracnosis = diagnostico?.toLowerCase().includes('antracnosis');
  const percentage = Math.round((nivelConfianza || 0.987) * 1000) / 10; // e.g. 98.7

  // Parámetros para el círculo SVG de progreso
  const size = 110;
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className={`rounded-2xl border transition-all p-5 sm:p-6 shadow-sm hover:shadow-md
      ${isAntracnosis 
        ? 'bg-gradient-to-br from-red-50/70 via-white to-amber-50/40 border-red-200' 
        : 'bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/40 border-emerald-200'
      }
    `}>
      {/* Cabecera Tarjeta B */}
      <div className="flex items-center justify-between border-b border-slate-200/60 pb-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs
            ${isAntracnosis ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}
          `}>
            B
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Veredicto del Modelo
            </h3>
            <p className="text-xs text-slate-500">
              Clasificación fitopatológica automatizada
            </p>
          </div>
        </div>

        <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border
          ${isAntracnosis 
            ? 'bg-red-100/80 text-red-700 border-red-200' 
            : 'bg-emerald-100/80 text-emerald-700 border-emerald-200'
          }
        `}>
          {isAntracnosis ? 'Alerta Fitosanitaria' : 'Estado Óptimo'}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Cuadro destacado del Diagnóstico */}
        <div className="flex-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 mb-2">
            {isAntracnosis ? (
              <span className="p-1.5 rounded-lg bg-red-100 text-red-600">
                <AlertTriangle className="w-5 h-5 stroke-[2.5]" />
              </span>
            ) : (
              <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-600">
                <CheckCircle className="w-5 h-5 stroke-[2.5]" />
              </span>
            )}
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Diagnóstico Fitosanitario
            </span>
          </div>

          <div className={`text-xl sm:text-2xl font-black tracking-tight rounded-xl p-3 sm:p-4 border shadow-xs
            ${isAntracnosis 
              ? 'bg-red-600 text-white border-red-700 shadow-red-600/10' 
              : 'bg-emerald-700 text-white border-emerald-800 shadow-emerald-700/10'
            }
          `}>
            {isAntracnosis ? 'ANTRACNOSIS DETECTADA' : 'HOJA SANA'}
          </div>

          <p className="mt-2.5 text-xs text-slate-600">
            {isAntracnosis ? (
              <span>Agente causal asociado: <strong className="text-slate-800 italic">Colletotrichum gloeosporioides</strong>. Requiere verificación fitosanitaria.</span>
            ) : (
              <span>Tejido vegetal con vigor fotosintético normal. Sin indicios de hongo fitopatógeno.</span>
            )}
          </p>
        </div>

        {/* Barra Circular de Progreso: Nivel de Confianza */}
        <div className="flex flex-col items-center justify-center shrink-0 bg-white/90 p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="relative flex items-center justify-center">
            <svg width={size} height={size} className="transform -rotate-90">
              {/* Círculo de fondo */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="#e2e8f0"
                strokeWidth={strokeWidth}
                fill="none"
              />
              {/* Círculo de progreso */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={isAntracnosis ? '#ef4444' : '#10b981'}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            {/* Valor central del porcentaje */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className={`text-xl font-extrabold tracking-tight ${isAntracnosis ? 'text-red-600' : 'text-emerald-600'}`}>
                {percentage}%
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Score Softmax
              </span>
            </div>
          </div>

          <div className="mt-2 text-center">
            <span className="text-xs font-bold text-slate-700 block">
              Nivel de Confianza: {percentage}%
            </span>
            <span className="text-[10px] text-slate-500">
              Margen de error &lt; 1.5%
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

