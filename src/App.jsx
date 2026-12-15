import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ImageUploader from './components/ImageUploader';
import ProcessingState from './components/ProcessingState';
import ResultsDashboard from './components/ResultsDashboard';
import ReportModal from './components/ReportModal';
import FastApiModal from './components/FastApiModal';
import InfoModal from './components/InfoModal';
import MobileDrawer from './components/MobileDrawer';
import { analyzeImage } from './services/aiService';
import { Leaf, ShieldCheck, HeartHandshake, Layers, AlertCircle, RefreshCw, Terminal } from 'lucide-react';

export default function App() {
  // Estados principales de la aplicación
  const [currentImage, setCurrentImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [backendError, setBackendError] = useState(null);

  // Estados de modales y navegación
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  /**
   * Manejador de selección de imagen (drag & drop, cámara o muestra)
   * Dispara la petición POST real a http://127.0.0.1:8000/predict
   */
  const handleImageSelected = async (imageData) => {
    setCurrentImage(imageData);
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setBackendError(null);

    try {
      // Petición fetch real enviando FormData con la clave 'file'
      const result = await analyzeImage(imageData.file);
      setAnalysisResult(result);
    } catch (error) {
      console.error('Error durante la inferencia en FastAPI:', error);
      setBackendError(error.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  /**
   * Reinicia el flujo para escanear una nueva hoja
   */
  const handleResetScan = () => {
    setCurrentImage(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
    setBackendError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800 font-sans">
      
      {/* 1. Header (Cabecera minimalista con logo de hoja y menú) */}
      <Header 
        onOpenMenu={() => setIsMenuOpen(true)}
        isMenuOpen={isMenuOpen}
        onOpenApiModal={() => setIsApiModalOpen(true)}
        onOpenInfoModal={() => setIsInfoModalOpen(true)}
      />

      {/* Contenido Principal */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-4 flex flex-col">
        
        {/* ALERTA DE ERROR DE CONEXIÓN CON FASTAPI */}
        {backendError && !isAnalyzing && (
          <div className="my-6 p-4 sm:p-5 rounded-2xl bg-red-50 border border-red-200 shadow-sm text-red-900 animate-fade-in">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="flex-1 space-y-2">
                <h3 className="font-bold text-sm sm:text-base">
                  Error de Comunicación con el Backend FastAPI
                </h3>
                <p className="text-xs text-red-700 leading-relaxed">
                  {backendError}
                </p>
                <div className="p-3 bg-slate-900 rounded-xl text-emerald-400 font-mono text-[11px] overflow-x-auto flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>cd backend && uvicorn main:app --reload</span>
                  </div>
                </div>
                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={handleResetScan}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors shadow-xs"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Intentar de nuevo</span>
                  </button>
                  <button
                    onClick={() => setIsApiModalOpen(true)}
                    className="text-xs font-semibold text-red-800 underline hover:text-red-950"
                  >
                    Ver detalles del endpoint
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VISTA 1: INICIO & CARGA DE IMAGEN */}
        {!analysisResult && !isAnalyzing && (
          <div className="space-y-6 my-auto py-4 animate-fade-in">
            {/* 2. Hero Section */}
            <Hero />

            {/* 3. Zona de Carga de Imágenes (Upload Area) */}
            <ImageUploader 
              onImageSelected={handleImageSelected}
              isAnalyzing={isAnalyzing}
            />

            {/* Micro-guía visual para agricultores en campo */}
            <div className="max-w-xl mx-auto grid grid-cols-3 gap-3 pt-4 text-center text-slate-500 text-xs">
              <div className="p-3 rounded-xl bg-white border border-slate-200/70 shadow-xs">
                <span className="font-bold text-slate-800 block text-xs">1. Captura</span>
                <span className="text-[11px]">Enfoca la lámina foliar con buena luz</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200/70 shadow-xs">
                <span className="font-bold text-slate-800 block text-xs">2. Inferencia</span>
                <span className="text-[11px]">MobileNetV3 analiza en 42 ms</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200/70 shadow-xs">
                <span className="font-bold text-slate-800 block text-xs">3. Diagnóstico</span>
                <span className="text-[11px]">Verifica mapa térmico Grad-CAM</span>
              </div>
            </div>
          </div>
        )}

        {/* VISTA 2: ESTADO DE PROCESAMIENTO (Simulación 2 segundos) */}
        {isAnalyzing && currentImage && (
          <div className="my-auto py-8">
            <ProcessingState 
              previewUrl={currentImage.previewUrl}
              imageName={currentImage.name}
            />
          </div>
        )}

        {/* VISTA 3: DASHBOARD DE RESULTADOS (NÚCLEO CIENTÍFICO) */}
        {analysisResult && currentImage && !isAnalyzing && (
          <div className="pt-4">
            <ResultsDashboard 
              result={analysisResult}
              originalImage={currentImage.previewUrl}
              imageName={currentImage.name}
              onResetScan={handleResetScan}
              onDownloadReport={() => setIsReportModalOpen(true)}
            />
          </div>
        )}

      </main>

      {/* Footer Minimalista Profesional */}
      <footer className="no-print bg-white border-t border-slate-200/80 py-6 text-xs text-slate-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span className="font-bold text-slate-800">MangoScan AI</span>
            <span>• Prototipo de Diagnóstico Fitosanitario de Precisión</span>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            <button 
              onClick={() => setIsApiModalOpen(true)}
              className="hover:text-emerald-700 transition-colors font-medium"
            >
              Documentación FastAPI
            </button>
            <span>•</span>
            <button 
              onClick={() => setIsInfoModalOpen(true)}
              className="hover:text-emerald-700 transition-colors font-medium"
            >
              Fitosanidad
            </button>
          </div>
        </div>
      </footer>

      {/* MODAL 1: REPORTE PDF OFICIAL */}
      <ReportModal 
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        result={analysisResult}
        originalImage={currentImage?.previewUrl}
        imageName={currentImage?.name}
      />

      {/* MODAL 2: INTEGRACIÓN BACKEND FASTAPI */}
      <FastApiModal 
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
      />

      {/* MODAL 3: FICHA INFORMATIVA ANTRACNOSIS & XAI */}
      <InfoModal 
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
      />

      {/* DRAWER MÓVIL LATERAL */}
      <MobileDrawer 
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenApiModal={() => setIsApiModalOpen(true)}
        onOpenInfoModal={() => setIsInfoModalOpen(true)}
        onResetScan={handleResetScan}
      />

    </div>
  );
}
