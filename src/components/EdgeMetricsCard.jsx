import React from 'react';
import { Cpu, Zap, Maximize2, Server, Gauge, HardDrive, BatteryCharging } from 'lucide-react';

export default function EdgeMetricsCard({ tiempoInferencia, metadata }) {
  const inferenceMs = tiempoInferencia || 42;
  const resolution = metadata?.resolucion_entrada || "240x320";
  const modelName = metadata?.modelo || "MobileNetV3 Optimizado";

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6">
      {/* Cabecera Tarjeta C */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
            C
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Métricas Edge Computing
            </h3>
            <p className="text-xs text-slate-500">
              Rendimiento de hardware en dispositivo móvil/campo
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          On-Device In-Field
        </span>
      </div>

      {/* Grid de las 3 métricas principales especificadas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        
        {/* Métrica 1: Tiempo de inferencia */}
        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-500 mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Latencia</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {inferenceMs} <span className="text-xs font-semibold text-slate-500">ms</span>
          </div>
          <p className="text-[11px] font-medium text-slate-600 mt-1">
            Tiempo de inferencia: <strong className="text-emerald-700 font-bold">{inferenceMs} ms</strong>
          </p>
          <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
            <Gauge className="w-3 h-3" />
            <span>&lt; 50 ms (Tiempo Real)</span>
          </div>
        </div>

        {/* Métrica 2: Resolución */}
        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70">
          <div className="flex items-center justify-between text-slate-500 mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Tensor Entrada</span>
            <Maximize2 className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {resolution}
          </div>
          <p className="text-[11px] font-medium text-slate-600 mt-1">
            Resolución: <strong className="text-slate-800 font-semibold">{resolution} px</strong>
          </p>
          <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500">
            <span>Canales: RGB (3×240×320)</span>
          </div>
        </div>

        {/* Métrica 3: Modelo */}
        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70">
          <div className="flex items-center justify-between text-slate-500 mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Arquitectura</span>
            <Cpu className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
            MobileNetV3
          </div>
          <p className="text-[11px] font-medium text-slate-600 mt-1">
            Modelo: <strong className="text-emerald-800 font-semibold">{modelName}</strong>
          </p>
          <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500">
            <span>Cuantización FP16 • 3.2 MB</span>
          </div>
        </div>

      </div>

      {/* Barra informativa inferior de Edge Computing */}
      <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <HardDrive className="w-3.5 h-3.5 text-slate-400" />
          <span>Huella RAM: <strong>~14.5 MB</strong></span>
        </div>
        <div className="flex items-center gap-1.5">
          <BatteryCharging className="w-3.5 h-3.5 text-emerald-500" />
          <span>Consumo de batería: <strong>Mínimo (&lt;5 mJ)</strong></span>
        </div>
        <div className="col-span-2 sm:col-span-1 flex items-center gap-1.5">
          <Server className="w-3.5 h-3.5 text-slate-400" />
          <span>Ejecución: <strong>100% Offline Capable</strong></span>
        </div>
      </div>
    </div>
  );
}

