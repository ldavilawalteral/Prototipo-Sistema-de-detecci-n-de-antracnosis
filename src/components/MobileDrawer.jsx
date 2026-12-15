import React from 'react';
import { 
  X, 
  Leaf, 
  FileCode2, 
  Info, 
  Cpu, 
  ShieldCheck, 
  WifiOff, 
  HelpCircle,
  ExternalLink
} from 'lucide-react';

export default function MobileDrawer({ 
  isOpen, 
  onClose, 
  onOpenApiModal, 
  onOpenInfoModal,
  onResetScan 
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end transition-opacity">
      
      {/* Fondo clickeable para cerrar */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-left">
        
        {/* Cabecera del Drawer */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-emerald-800 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-emerald-200" />
            </div>
            <div>
              <span className="font-extrabold text-sm block">MangoScan AI</span>
              <span className="text-[10px] text-emerald-200 block">Menú Principal</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-emerald-700 text-emerald-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lista de Navegación */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 text-sm text-slate-700">
          
          <button
            onClick={() => {
              onResetScan();
              onClose();
            }}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 text-left font-semibold text-slate-800 transition-colors"
          >
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span>Nuevo Diagnóstico Foliar</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenApiModal();
            }}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 text-left font-semibold text-slate-800 transition-colors"
          >
            <FileCode2 className="w-4 h-4 text-emerald-600" />
            <span>Plantilla Backend FastAPI</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenInfoModal();
            }}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 text-left font-semibold text-slate-800 transition-colors"
          >
            <Info className="w-4 h-4 text-emerald-600" />
            <span>Ficha Fitopatológica (Colletotrichum)</span>
          </button>

          <div className="pt-3 border-t border-slate-100">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3">
              Capacidades de Campo
            </span>

            <div className="mt-2 space-y-1">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 text-xs text-slate-600">
                <WifiOff className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <strong className="block text-slate-800">Modo Fuera de Línea (PWA)</strong>
                  <span>Opera sin conexión a internet en parcelas remotas.</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 text-xs text-slate-600">
                <Cpu className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <strong className="block text-slate-800">Edge Computing (42ms)</strong>
                  <span>Cuantizado FP16 para inferencia instantánea.</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer del Drawer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-500">
          <p className="font-semibold text-slate-700">MangoScan AI v1.2</p>
          <p className="text-[11px] mt-0.5">Diseñado para Agricultores e Ingenieros Agrónomos.</p>
        </div>

      </div>

    </div>
  );
}

