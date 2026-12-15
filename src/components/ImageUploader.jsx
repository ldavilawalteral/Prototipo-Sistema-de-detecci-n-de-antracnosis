import React, { useRef, useState } from 'react';
import { Camera, UploadCloud, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { SAMPLE_ANTRACNOSIS, SAMPLE_SANA } from '../services/aiService';

export default function ImageUploader({ onImageSelected, isAnalyzing }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const validateAndProcessFile = (file, presetType = 'auto') => {
    setErrorMessage(null);
    if (!file) return;

    // Validación básica de tipo de archivo (incluyendo formatos como HEIC/HEIF que pueden tener MIME vacío)
    const allowedExtensions = /\.(jpe?g|png|webp|heic|heif|bmp|tiff?)$/i;
    const isValidImage = file.type?.startsWith('image/') || allowedExtensions.test(file.name || '');
    if (!isValidImage) {
      setErrorMessage('Por favor selecciona un archivo de imagen válido (JPG, PNG, WEBP, HEIC, BMP o TIFF).');
      return;
    }

    // Leemos la imagen como Data URL para vista previa y procesamiento
    const reader = new FileReader();
    reader.onload = (event) => {
      onImageSelected({
        file: file,
        previewUrl: event.target.result,
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        presetType: presetType
      });
    };
    reader.onerror = () => {
      setErrorMessage('Error al leer el archivo. Intenta con otra imagen.');
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      validateAndProcessFile(droppedFile);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  // Carga directa de muestras de prueba para agilizar la evaluación
  const handleSelectSample = async (sample, type) => {
    setErrorMessage(null);
    try {
      // Obtenemos el Blob real de la imagen local para que FormData lo envíe a FastAPI
      const response = await fetch(sample.imageUrl);
      const blob = await response.blob();
      const sampleFile = new File([blob], sample.name, { type: blob.type || 'image/jpeg' });
      onImageSelected({
        file: sampleFile,
        previewUrl: sample.imageUrl,
        name: sample.name,
        size: (sampleFile.size / 1024).toFixed(1) + ' KB',
        presetType: type
      });
    } catch (_) {
      onImageSelected({
        file: { name: sample.name, previewUrl: sample.imageUrl },
        previewUrl: sample.imageUrl,
        name: sample.name,
        size: '240 KB',
        presetType: type
      });
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 sm:px-0">
      {/* Zona Drag & Drop */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isAnalyzing && fileInputRef.current?.click()}
        className={`group relative cursor-pointer rounded-2xl border-2 border-dashed p-8 sm:p-10 text-center transition-all duration-200 bg-white
          ${isDragOver 
            ? 'border-emerald-500 bg-emerald-50/50 scale-[1.01] shadow-lg ring-4 ring-emerald-500/10' 
            : 'border-slate-300 hover:border-emerald-500 hover:bg-slate-50/60 shadow-sm hover:shadow-md'
          }
          ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        {/* Inputs de archivo ocultos: uno general y uno con capture para cámara en móviles */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.heic,.heif,.webp,.bmp,.tiff,.tif"
          className="hidden"
          onChange={handleFileInputChange}
        />

        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileInputChange}
        />

        {/* Icono de Cámara Principal */}
        <div className="mx-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 group-hover:scale-105 group-hover:bg-emerald-100 transition-all duration-200 border border-emerald-100 shadow-inner">
          <Camera className="h-8 w-8 sm:h-10 sm:w-10 stroke-[1.8]" />
        </div>

        {/* Texto de llamada a la acción */}
        <h3 className="mt-5 text-base sm:text-lg font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">
          Haz clic para tomar una foto o arrastra una imagen aquí
        </h3>

        {/* Botón táctil explícito para móvil */}
        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              cameraInputRef.current?.click();
            }}
            className="inline-flex sm:hidden items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white shadow-sm active:bg-emerald-700"
          >
            <Camera className="w-4 h-4" />
            <span>Abrir Cámara del Teléfono</span>
          </button>
        </div>

        {/* Texto pequeño de especificaciones */}
        <p className="mt-3 text-xs text-slate-500 font-medium">
          Formatos soportados: <span className="font-semibold text-slate-700">JPG, PNG, WEBP, HEIC, BMP, TIFF</span>. Resolución óptima: <span className="font-semibold text-slate-700">240x320px</span>.
        </p>

        {/* Micro-pista de accesibilidad */}
        <div className="mt-2 text-[11px] text-slate-400 flex items-center justify-center gap-1">
          <UploadCloud className="w-3.5 h-3.5" />
          <span>Arrastra y suelta tu archivo o presiona para explorar</span>
        </div>
      </div>

      {/* Alerta de error si el archivo no es compatible */}
      {errorMessage && (
        <div className="mt-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Selector de Muestras Rápidas (Preserva el flujo de evaluación rápida) */}
      <div className="mt-5 bg-white rounded-xl p-3.5 border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            ¿No tienes una foto a mano? Prueba una muestra de campo:
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {/* Muestra 1: Antracnosis */}
          <button
            type="button"
            disabled={isAnalyzing}
            onClick={() => handleSelectSample(SAMPLE_ANTRACNOSIS, 'antracnosis')}
            className="flex items-center gap-2.5 p-2 rounded-lg border border-red-100 bg-red-50/40 hover:bg-red-50 hover:border-red-300 text-left transition-all text-xs group"
          >
            <img 
              src={SAMPLE_ANTRACNOSIS.imageUrl} 
              alt="Muestra Antracnosis"
              className="w-10 h-10 object-cover rounded-md border border-red-200"
            />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-800 group-hover:text-red-700 truncate">
                Muestra con Antracnosis
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                Lesiones foliares necróticas
              </p>
            </div>
            <span className="text-[10px] bg-red-100 text-red-800 font-bold px-1.5 py-0.5 rounded">
              Test +
            </span>
          </button>

          {/* Muestra 2: Hoja Sana */}
          <button
            type="button"
            disabled={isAnalyzing}
            onClick={() => handleSelectSample(SAMPLE_SANA, 'sana')}
            className="flex items-center gap-2.5 p-2 rounded-lg border border-emerald-100 bg-emerald-50/40 hover:bg-emerald-50 hover:border-emerald-300 text-left transition-all text-xs group"
          >
            <img 
              src={SAMPLE_SANA.imageUrl} 
              alt="Muestra Hoja Sana" 
              className="w-10 h-10 object-cover rounded-md border border-emerald-200"
            />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-800 group-hover:text-emerald-700 truncate">
                Muestra de Hoja Sana
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                Control foliar sin síntomas
              </p>
            </div>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
              Control
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

