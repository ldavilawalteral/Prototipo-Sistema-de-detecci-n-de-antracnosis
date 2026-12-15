import React from 'react';
import { X, Sprout, ShieldAlert, Cpu, Sparkles, BookOpen } from 'lucide-react';

export default function InfoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 my-8">
        
        {/* Cabecera */}
        <div className="bg-emerald-800 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-700 text-emerald-200">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold">
                Ficha Técnica: Antracnosis en Mango
              </h3>
              <p className="text-xs text-emerald-200">
                Fitopatología foliar y Visión Artificial Edge
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-emerald-700 text-emerald-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cuerpo */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs sm:text-sm text-slate-700">
          
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              ¿Qué es la Antracnosis foliar?
            </h4>
            <p className="leading-relaxed text-slate-600 text-xs">
              Es la enfermedad fitopatológica más devastadora del cultivo de mango (<em>Mangifera indica</em>), causada por el hongo ascomiceto <strong className="text-slate-800">Colletotrichum gloeosporioides</strong>. En hojas se manifiesta inicialmente como diminutas manchas redondeadas de color café rojizo que luego crecen, coalescen y necrosan gran parte de la lámina foliar.
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
              <Cpu className="w-4 h-4 text-emerald-600" />
              ¿Por qué Edge Computing y MobileNetV3?
            </h4>
            <p className="leading-relaxed text-slate-600 text-xs">
              Los campos agrícolas suelen presentar conectividad deficiente o nula a internet. La cuantización de <strong className="text-slate-800">MobileNetV3 (FP16/INT8)</strong> reduce el peso del modelo a solo 3.2 MB y permite inferencias locales en <strong className="text-emerald-700">~42 milisegundos</strong> directamente en la GPU/NPU del smartphone, sin requerir conexión a la nube ni consumir batería excesiva.
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-amber-500" />
              ¿Cómo funciona Grad-CAM (XAI)?
            </h4>
            <p className="leading-relaxed text-slate-600 text-xs">
              Gradient-weighted Class Activation Mapping (Grad-CAM) calcula los gradientes de la puntuación de la clase "Antracnosis" con respecto a los mapas de activación convolucionales finales. Esto genera un mapa de calor que resalta las características visuales (lesiones y necrosis) que motivaron el veredicto del modelo, brindando transparencia y confianza científica al agrónomo.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Cerrar Ficha
          </button>
        </div>

      </div>
    </div>
  );
}

