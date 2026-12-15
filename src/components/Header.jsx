import React from 'react';
import { Leaf, Scan, Menu, X, Cpu, FileCode2, Info } from 'lucide-react';

export default function Header({ onOpenMenu, isMenuOpen, onOpenApiModal, onOpenInfoModal }) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Logo minimalista: Hoja con símbolo de escaneo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-md shadow-emerald-600/20">
            <Leaf className="w-5 h-5 text-white transform -rotate-12" />
            <Scan className="w-6 h-6 text-emerald-200 absolute inset-0 m-auto animate-pulse-subtle stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
                Mango<span className="text-emerald-600">Scan</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200/60">
                AI
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-500 leading-none hidden sm:block">
              Edge Diagnostic • MobileNetV3
            </p>
          </div>
        </div>

        {/* Acciones directas de cabecera */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Botón rápido para ver endpoint FastAPI */}
          <button
            onClick={onOpenApiModal}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/90 rounded-lg transition-colors border border-slate-200"
            title="Ver especificación para Backend FastAPI"
          >
            <FileCode2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>FastAPI REST</span>
          </button>

          <button
            onClick={onOpenInfoModal}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/90 rounded-lg transition-colors border border-slate-200"
            title="Detalles sobre Antracnosis y XAI"
          >
            <Info className="w-3.5 h-3.5 text-emerald-600" />
            <span>Info Fitopatología</span>
          </button>

          {/* Botón simple de menú hamburguesa */}
          <button
            onClick={onOpenMenu}
            aria-label="Abrir menú de opciones"
            className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors border border-transparent hover:border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-slate-800" />
            ) : (
              <Menu className="w-5 h-5 text-slate-800" />
            )}
          </button>
        </div>

      </div>
    </header>
  );
}

