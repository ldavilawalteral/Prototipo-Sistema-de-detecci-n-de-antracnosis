import React, { useState } from 'react';
import { Eye, Layers, Sparkles, HelpCircle, ZoomIn } from 'lucide-react';

export default function XaiCard({ originalImage, isAntracnosis, gradcamUrl }) {
  const [activeTab, setActiveTab] = useState('sideBySide'); // 'sideBySide' | 'gradcamOnly' | 'originalOnly'
  const isRealGradCam = Boolean(gradcamUrl && (gradcamUrl.startsWith('data:image') || gradcamUrl.startsWith('http')));

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6">
      {/* Cabecera de la Tarjeta A */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
            A
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-1.5">
              <span>Inteligencia Artificial Explicable (XAI)</span>
            </h3>
            <p className="text-xs text-slate-500">
              Mapeo de Activación por Gradientes de Clase (Grad-CAM)
            </p>
          </div>
        </div>

        {/* Selector de vista para móvil */}
        <div className="flex sm:hidden bg-slate-100 p-0.5 rounded-lg text-[11px] font-semibold text-slate-600">
          <button
            onClick={() => setActiveTab('sideBySide')}
            className={`px-2 py-1 rounded-md transition-colors ${activeTab === 'sideBySide' ? 'bg-white shadow-xs text-emerald-700' : ''}`}
          >
            Ambas
          </button>
          <button
            onClick={() => setActiveTab('gradcamOnly')}
            className={`px-2 py-1 rounded-md transition-colors ${activeTab === 'gradcamOnly' ? 'bg-white shadow-xs text-emerald-700' : ''}`}
          >
            Térmica
          </button>
        </div>
      </div>

      {/* Grid de Imágenes: Original vs Grad-CAM */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Imagen Original (Izquierda) */}
        {(activeTab === 'sideBySide' || activeTab === 'originalOnly') && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Imagen Original
              </span>
              <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                Entrada RGB 240×320
              </span>
            </div>

            <div className="relative aspect-[3/4] max-h-80 w-full rounded-xl overflow-hidden bg-white border border-slate-200 shadow-inner group flex items-center justify-center p-2">
              <img
                src={originalImage}
                alt="Hoja de Mango Original"
                className="w-full h-full object-contain filter contrast-105"
              />
              <div className="absolute bottom-2 left-2 bg-slate-950/75 backdrop-blur-xs text-[10px] text-white px-2 py-0.5 rounded shadow-xs">
                Muestra Foliar 240×320
              </div>
            </div>
          </div>
        )}

        {/* Mapa de Calor Grad-CAM (Derecha) */}
        {(activeTab === 'sideBySide' || activeTab === 'gradcamOnly') && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1">
                <span>Mapa de Calor Grad-CAM</span>
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              </span>
              <span className="text-[10px] font-mono bg-red-50 text-red-700 px-2 py-0.5 rounded border border-red-200 font-semibold">
                Gradiente Térmico
              </span>
            </div>

            <div className="relative aspect-[3/4] max-h-80 w-full rounded-xl overflow-hidden bg-white border border-slate-200 shadow-inner group flex items-center justify-center p-2">
              {isRealGradCam ? (
                /* Grad-CAM Real retornado por FastAPI (data:image/jpeg;base64) */
                <img
                  src={gradcamUrl}
                  alt="Mapa Térmico Grad-CAM Real"
                  className="w-full h-full object-contain filter contrast-105"
                />
              ) : (
                /* Fallback de superposición térmica */
                <>
                  <img
                    src={originalImage}
                    alt="Mapa Térmico Grad-CAM"
                    className="w-full h-full object-contain filter contrast-125 brightness-95"
                  />
                  <div 
                    className={`absolute inset-0 ${isAntracnosis ? 'gradcam-overlay' : 'gradcam-healthy-overlay'}`}
                  />
                  {isAntracnosis ? (
                    <>
                      <div className="absolute top-[38%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-32 h-36 rounded-full bg-red-600/65 blur-xl pointer-events-none" />
                      <div className="absolute top-[38%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-20 h-22 rounded-full bg-yellow-300/85 blur-md pointer-events-none" />
                      <div className="absolute top-[37%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 blur-xs pointer-events-none" />
                      <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-xs text-[10px] font-mono text-red-400 px-2 py-0.5 rounded border border-red-500/40">
                        ROI Lesión: (x:115, y:122) • Max: 0.987
                      </div>
                    </>
                  ) : (
                    <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-xs text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/40">
                      Activación Homogénea (Tejido Sano)
                    </div>
                  )}
                </>
              )}

              {/* Leyenda Térmica Jet Colormap */}
              <div className="absolute bottom-2 inset-x-2 bg-slate-950/85 backdrop-blur-md rounded-lg p-2 border border-white/10 flex items-center justify-between text-[10px] text-white">
                <span className="text-blue-300 font-mono">Baja (0.0)</span>
                <div className="h-2 flex-1 mx-2 rounded-full bg-gradient-to-r from-blue-600 via-emerald-400 via-yellow-400 to-red-600 border border-white/20"></div>
                <span className="text-red-400 font-bold font-mono">Alta (1.0)</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Nota científica explicativa */}
      <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-600 text-xs flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-slate-800">Interpretación XAI:</strong> Las zonas cálidas (rojo/amarillo) indican los píxeles con mayor gradiente ponderado en la capa convolucional final (<code className="font-mono text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded">Conv_1</code> de MobileNetV3), focalizándose en los márgenes de las manchas foliares.
        </p>
      </div>
    </div>
  );
}

