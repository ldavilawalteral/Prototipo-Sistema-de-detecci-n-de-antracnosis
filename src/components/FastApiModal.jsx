import React, { useState } from 'react';
import { X, Copy, Check, FileCode2, Terminal, ExternalLink } from 'lucide-react';
import { FASTAPI_CODE_SNIPPET } from '../services/aiService';

export default function FastApiModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(FASTAPI_CODE_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 my-8">
        
        {/* Cabecera */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
              <FileCode2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold">
                Arquitectura de Conexión: Backend FastAPI / Python
              </h3>
              <p className="text-xs text-slate-400">
                Estructura preparada para reemplazar el <code className="text-emerald-400 font-mono">mockAnalyzeImage</code>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cuerpo */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs sm:text-sm text-slate-700">
          
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
            <strong>Integración Activa:</strong> El servicio en <code className="font-mono bg-white px-1 py-0.5 rounded border border-emerald-300 text-emerald-800">src/services/aiService.js</code> ya realiza una petición <code className="font-mono font-bold text-emerald-800">fetch</code> real (POST) a:
            <pre className="mt-2 p-2 bg-slate-900 text-emerald-300 rounded font-mono text-[11px] overflow-x-auto">
{`const formData = new FormData();
formData.append("file", file);

const res = await fetch("http://127.0.0.1:8000/predict", {
  method: "POST",
  body: formData
});
const data = await res.json();
// data: { estado, diagnostico, nivel_confianza, tiempo_inferencia_ms, gradcam_url }`}
            </pre>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-slate-800 flex items-center gap-1.5 text-xs">
                <Terminal className="w-4 h-4 text-slate-600" />
                Plantilla del Endpoint FastAPI (<code className="font-mono text-emerald-700">main.py</code>)
              </span>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar código</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-slate-950 p-4 border border-slate-800 shadow-inner">
              <pre className="font-mono text-[11px] leading-relaxed text-slate-200 overflow-x-auto">
                {FASTAPI_CODE_SNIPPET}
              </pre>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600">
            <h5 className="font-bold text-slate-800 mb-1">JSON de Respuesta Requerido:</h5>
            <pre className="bg-slate-900 text-emerald-400 p-2.5 rounded font-mono text-[11px] overflow-x-auto">
{`{
  "estado": "exito",
  "diagnostico": "Antracnosis",
  "nivel_confianza": 0.987,
  "tiempo_inferencia_ms": 42,
  "gradcam_url": "https://url-del-mapa-termico.png"
}`}
            </pre>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
}

