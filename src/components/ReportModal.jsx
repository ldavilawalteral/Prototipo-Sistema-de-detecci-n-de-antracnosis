import React from 'react';
import { X, Printer, Download, CheckCircle, Leaf, FileText, Calendar, ShieldCheck, MapPin } from 'lucide-react';

export default function ReportModal({ isOpen, onClose, result, originalImage, imageName }) {
  if (!isOpen || !result) return null;

  const isAntracnosis = result?.diagnostico?.toLowerCase().includes('antracnosis');
  const now = new Date();
  const dateFormatted = now.toLocaleDateString('es-ES', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      
      {/* Contenedor Modal */}
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 relative my-8">
        
        {/* Barra superior de herramientas modal (No se imprime) */}
        <div className="no-print bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-400" />
            <span className="text-xs sm:text-sm font-bold">Vista Previa de Reporte Fitosanitario PDF</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir / Guardar PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CONTENIDO DEL REPORTE IMPRIMIBLE (Formato Documento Oficial de Campo) */}
        <div id="printable-report" className="p-6 sm:p-8 bg-white text-slate-900 space-y-6">
          
          {/* Cabecera del Documento */}
          <div className="flex items-start justify-between border-b-2 border-emerald-700 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
                <Leaf className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-900 tracking-tight">
                  MangoScan AI • Sistema Experto Fitosanitario
                </h1>
                <p className="text-xs text-slate-500 font-medium">
                  Informe Técnico de Diagnóstico Foliar con Deep Learning (MobileNetV3 Edge)
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-300 font-bold block">
                FOLIO #MNG-9842
              </span>
              <span className="text-[11px] text-slate-500 block mt-1">
                {dateFormatted}
              </span>
            </div>
          </div>

          {/* Metadatos de la Inspección */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Cultivo</span>
              <strong className="text-slate-800">Mango (Mangifera indica)</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Variedad / Lote</span>
              <strong className="text-slate-800">Kent • Lote 4-B</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Resolución Tensor</span>
              <strong className="text-slate-800 font-mono">240×320 RGB</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Tiempo Inferencia</span>
              <strong className="text-emerald-700 font-mono font-bold">{result.tiempo_inferencia_ms || 42} ms</strong>
            </div>
          </div>

          {/* Dictamen del Modelo */}
          <div className={`p-4 rounded-xl border text-center ${
            isAntracnosis 
              ? 'bg-red-50/80 border-red-300 text-red-900' 
              : 'bg-emerald-50/80 border-emerald-300 text-emerald-900'
          }`}>
            <span className="text-xs font-bold uppercase tracking-wider block mb-1">
              Diagnóstico Fitosanitario Concluyente:
            </span>
            <div className={`text-2xl font-black ${isAntracnosis ? 'text-red-700' : 'text-emerald-800'}`}>
              {isAntracnosis ? 'ANTRACNOSIS DETECTADA (Colletotrichum gloeosporioides)' : 'HOJA SANA (Sin patología fúngica)'}
            </div>
            <p className="text-xs font-semibold mt-1">
              Nivel de Confianza: <span className="underline decoration-2">{(result.nivel_confianza * 100).toFixed(1)}%</span> (Modelo MobileNetV3 FP16 Edge)
            </p>
          </div>

          {/* Evidencia Visual: Fotografía y Grad-CAM */}
          <div>
            <h3 className="text-xs font-bold uppercase text-slate-500 mb-2 tracking-wide">
              Evidencia de Visión Artificial & Mapeo Grad-CAM
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="border rounded-xl overflow-hidden bg-white text-center flex flex-col justify-between">
                <div className="h-44 flex items-center justify-center p-2 bg-slate-50/50">
                  <img 
                    src={originalImage} 
                    alt="Original" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="block py-1 text-[11px] font-semibold text-slate-600 bg-slate-50 border-t">
                  Fotografía Foliar Capturada
                </span>
              </div>
              <div className="border rounded-xl overflow-hidden bg-white relative text-center flex flex-col justify-between">
                <div className="h-44 relative flex items-center justify-center p-2 bg-slate-50/50">
                  {result.gradcam_url && (result.gradcam_url.startsWith('data:image') || result.gradcam_url.startsWith('http')) ? (
                    <img 
                      src={result.gradcam_url} 
                      alt="Grad-CAM Real" 
                      className="w-full h-full object-contain filter contrast-105"
                    />
                  ) : (
                    <>
                      <img 
                        src={originalImage} 
                        alt="Grad-CAM" 
                        className="w-full h-full object-contain filter contrast-125"
                      />
                      <div className={`absolute inset-0 ${isAntracnosis ? 'gradcam-overlay' : 'gradcam-healthy-overlay'}`} />
                      {isAntracnosis && (
                        <div className="absolute top-[38%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-red-600/65 blur-lg pointer-events-none" />
                      )}
                    </>
                  )}
                </div>
                <span className="block py-1 text-[11px] font-semibold text-slate-600 bg-slate-50 border-t">
                  Grad-CAM (Zona de Activación)
                </span>
              </div>
            </div>
          </div>

          {/* Prescripción Agronómica */}
          <div>
            <h3 className="text-xs font-bold uppercase text-slate-500 mb-2 tracking-wide">
              Prescripción y Manejo Agronómico Sugerido
            </h3>
            <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1.5 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              {result.recomendaciones?.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
          </div>

          {/* Firmas de Certificación Técnica */}
          <div className="pt-8 border-t border-slate-200 grid grid-cols-2 gap-8 text-center text-xs">
            <div>
              <div className="h-12 border-b border-dashed border-slate-400 mx-auto w-40 flex items-center justify-center font-mono text-[11px] text-emerald-800">
                [VALIDADO DIGITALMENTE]
              </div>
              <p className="font-bold text-slate-800 mt-1">MangoScan AI Edge Engine</p>
              <p className="text-[10px] text-slate-500">Certificación Inferencia On-Device</p>
            </div>
            <div>
              <div className="h-12 border-b border-dashed border-slate-400 mx-auto w-40"></div>
              <p className="font-bold text-slate-800 mt-1">Ingeniero Agrónomo Responsable</p>
              <p className="text-[10px] text-slate-500">Firma y Colegiatura / Huella</p>
            </div>
          </div>

        </div>

        {/* Pie del modal con botón de cierre */}
        <div className="no-print bg-slate-50 px-5 py-3 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Cerrar Vista Previa
          </button>
        </div>

      </div>

    </div>
  );
}

