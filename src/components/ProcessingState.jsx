import React, { useEffect, useState } from 'react';
import { Cpu, Loader2, Sparkles, Binary } from 'lucide-react';

export default function ProcessingState({ previewUrl, imageName }) {
  const [step, setStep] = useState(1);

  // Progreso secuencial durante los 2 segundos para dar realismo científico
  useEffect(() => {
    const timer1 = setTimeout(() => setStep(2), 650);
    const timer2 = setTimeout(() => setStep(3), 1350);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="w-full max-w-lg mx-auto px-4 py-8 text-center animate-fade-in">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-8">
        
        {/* Contenedor de la Imagen con Láser de Escaneo */}
        <div className="relative mx-auto w-48 h-64 sm:w-56 sm:h-72 rounded-xl overflow-hidden border-2 border-emerald-500/50 shadow-inner bg-white group flex items-center justify-center p-2">
          <img
            src={previewUrl}
            alt="Hoja en análisis"
            className="w-full h-full object-contain filter contrast-105"
          />

          {/* Cuadrícula convolucional (Overlay HUD científico) */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98115_1px,transparent_1px),linear-gradient(to_bottom,#10b98115_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          {/* Línea láser de escaneo animada */}
          <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#34d399] animate-laser z-20" />
          
          {/* Esquinas guía de enfoque fotográfico / cámara */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-400 pointer-events-none"></div>
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-400 pointer-events-none"></div>
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-400 pointer-events-none"></div>
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-400 pointer-events-none"></div>

          {/* Badge HUD */}
          <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            240×320 TFLITE
          </div>
        </div>

        {/* Spinner e Indicador de Texto Principal */}
        <div className="mt-6 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-3 border border-emerald-200">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
            <span>Motor de Inferencia Edge Activo</span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-slate-800">
            Extrayendo características convolucionales...
          </h3>

          <p className="mt-1 text-xs text-slate-500 font-mono">
            {imageName || 'Muestra_Foliar_Temporal.jpg'}
          </p>

          {/* Barra de progreso visual con etapas */}
          <div className="w-full max-w-xs mt-5">
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
              <div 
                className="bg-emerald-600 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: step === 1 ? '35%' : step === 2 ? '75%' : '95%' }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span className={step >= 1 ? 'text-emerald-700 font-bold' : ''}>
                1. Tensor 240×320
              </span>
              <span className={step >= 2 ? 'text-emerald-700 font-bold' : ''}>
                2. MobileNetV3
              </span>
              <span className={step >= 3 ? 'text-emerald-700 font-bold' : ''}>
                3. Grad-CAM
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

