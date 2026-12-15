import React from 'react';
import { Zap, Eye, ShieldCheck, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="text-center pt-8 pb-6 px-4 sm:px-6 max-w-2xl mx-auto">
      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold mb-4 shadow-xs">
        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
        <span>Modelo Edge Computing v1.2</span>
      </div>

      {/* Título Principal */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-snug">
        Detección Temprana de <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-700">Antracnosis en Mango</span>
      </h1>

      {/* Subtítulo */}
      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
        Sube una fotografía foliar y obtén un diagnóstico en tiempo real impulsado por Deep Learning y Visión Artificial.
      </p>

      {/* Micro-features para transmitir rigor científico y confianza */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-medium text-slate-600">
        <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200/70 shadow-xs">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span>Inferencia ~42 ms</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200/70 shadow-xs">
          <Eye className="w-3.5 h-3.5 text-emerald-600" />
          <span>Grad-CAM Explicable</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200/70 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>Validado en Campo</span>
        </div>
      </div>
    </section>
  );
}

