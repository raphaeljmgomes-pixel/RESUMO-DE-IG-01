
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { StudyService } from './services/geminiService';
import { Unit, AppState } from './types';
import CornellLayout from './components/CornellLayout';

const OCR_BASE_TEXT = `INSTRUÇÃO GERAL CFO 2024 ... [Simulação do conteúdo do PDF fornecido] ...`; // This would be the full text in a real app

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    units: [],
    currentUnitIndex: -1,
    isInitialLoading: false,
    isGeneratingNext: false,
    error: null
  });

  const studyService = useRef<StudyService | null>(null);

  const startStudy = async () => {
    setState(prev => ({ ...prev, isInitialLoading: true, error: null }));
    try {
      studyService.current = new StudyService(OCR_BASE_TEXT);
      const firstUnitContent = await studyService.current.startConversation();
      
      const unit1: Unit = {
        id: 1,
        title: "Unidade 01 - Introdução e Sinais de Respeito",
        content: firstUnitContent,
        status: 'completed'
      };

      setState(prev => ({
        ...prev,
        units: [unit1],
        currentUnitIndex: 0,
        isInitialLoading: false
      }));
    } catch (err: any) {
      setState(prev => ({ ...prev, isInitialLoading: false, error: "Falha ao iniciar: " + err.message }));
    }
  };

  const loadNextUnit = async () => {
    if (!studyService.current) return;
    
    setState(prev => ({ ...prev, isGeneratingNext: true }));
    try {
      const nextIndex = state.units.length;
      const content = await studyService.current.proceedToNextUnit(nextIndex);
      
      const newUnit: Unit = {
        id: nextIndex + 1,
        title: `Unidade 0${nextIndex + 1} - Continuidade do Estudo`,
        content: content,
        status: 'completed'
      };

      setState(prev => ({
        ...prev,
        units: [...prev.units, newUnit],
        currentUnitIndex: nextIndex,
        isGeneratingNext: false
      }));
    } catch (err: any) {
      setState(prev => ({ ...prev, isGeneratingNext: false, error: "Erro ao gerar próxima unidade: " + err.message }));
    }
  };

  const currentUnit = state.units[state.currentUnitIndex];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-80 bg-slate-900 text-white flex flex-col h-auto md:h-screen sticky top-0 z-20">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <i className="fas fa-shield-halved text-indigo-400"></i>
            <span>CFO PMPE 2024</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Revisão Sistematizada</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {state.units.length === 0 && !state.isInitialLoading && (
            <div className="text-center py-10 opacity-50">
              <i className="fas fa-book-open text-4xl mb-3 block"></i>
              <p className="text-sm">Inicie o caderno para gerar o material de estudo.</p>
            </div>
          )}

          {state.units.map((unit, idx) => (
            <button
              key={unit.id}
              onClick={() => setState(prev => ({ ...prev, currentUnitIndex: idx }))}
              className={`w-full text-left p-4 rounded-lg transition-all flex items-center gap-3 ${
                state.currentUnitIndex === idx 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                state.currentUnitIndex === idx ? 'bg-white text-indigo-600' : 'bg-slate-700'
              }`}>
                {unit.id}
              </div>
              <span className="text-sm font-medium truncate">{unit.title}</span>
            </button>
          ))}

          {state.isGeneratingNext && (
            <div className="p-4 bg-slate-800 rounded-lg animate-pulse flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                <i className="fas fa-spinner fa-spin text-xs"></i>
              </div>
              <span className="text-sm text-slate-400">Gerando Unidade...</span>
            </div>
          )}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <button
            onClick={state.units.length === 0 ? startStudy : loadNextUnit}
            disabled={state.isInitialLoading || state.isGeneratingNext}
            className="w-full bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            {state.isInitialLoading || state.isGeneratingNext ? (
              <><i className="fas fa-circle-notch fa-spin"></i> Processando...</>
            ) : state.units.length === 0 ? (
              <><i className="fas fa-play"></i> Iniciar Análise</>
            ) : (
              <><i className="fas fa-arrow-right"></i> Prossiga Unit {state.units.length + 1}</>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-10 relative">
        <div className="max-w-4xl mx-auto">
          {state.error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded flex items-center gap-3 text-red-700">
              <i className="fas fa-exclamation-triangle"></i>
              <span>{state.error}</span>
            </div>
          )}

          {!currentUnit && !state.isInitialLoading && (
            <div className="h-[70vh] flex flex-col items-center justify-center text-center px-4">
              <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-scroll text-4xl text-indigo-500"></i>
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Bem-vindo ao Caderno de Revisão Sistematizado</h2>
              <p className="text-slate-500 max-w-md">
                Utilizamos o Método Cornell e análise densa de legislação militar para preparar você para o CFO PMPE. Clique em "Iniciar Análise" na barra lateral.
              </p>
            </div>
          )}

          {state.isInitialLoading && (
             <div className="h-[70vh] flex flex-col items-center justify-center text-center">
               <div className="relative w-20 h-20 mb-6">
                 <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                 <div className="absolute inset-0 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
               </div>
               <h3 className="text-xl font-semibold text-slate-800">Preparando Unidade 01</h3>
               <p className="text-slate-500 mt-2 animate-pulse">Analisando Instrução Geral 2024, tabelas e prazos...</p>
               <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg w-full">
                 <div className="bg-white p-4 rounded-lg shadow-sm border flex items-center gap-3">
                   <i className="fas fa-check-circle text-green-500"></i>
                   <span className="text-sm">Carregando Ratio Legis</span>
                 </div>
                 <div className="bg-white p-4 rounded-lg shadow-sm border flex items-center gap-3">
                   <i className="fas fa-check-circle text-green-500"></i>
                   <span className="text-sm">Estruturando Cornell</span>
                 </div>
               </div>
             </div>
          )}

          {currentUnit && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest">{currentUnit.title}</h2>
                  <h3 className="text-2xl font-bold text-slate-800">Caderno de Revisão Estratégica</h3>
                </div>
                <button 
                  onClick={() => window.print()}
                  className="bg-white p-2 rounded-full border border-slate-200 text-slate-400 hover:text-indigo-600 transition-colors shadow-sm"
                  title="Imprimir Unidade"
                >
                  <i className="fas fa-print"></i>
                </button>
              </div>

              <CornellLayout content={currentUnit.content} />
              
              <div className="mt-12 mb-20 border-t pt-8">
                <div className="bg-indigo-900 text-white rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                  <div className="text-center md:text-left">
                    <h4 className="text-xl font-bold mb-1">Pronto para a próxima unidade?</h4>
                    <p className="text-indigo-200 text-sm">O conteúdo continuará com a mesma densidade e rigor técnico.</p>
                  </div>
                  <button
                    onClick={loadNextUnit}
                    disabled={state.isGeneratingNext}
                    className="whitespace-nowrap bg-white text-indigo-900 font-bold py-3 px-8 rounded-lg hover:bg-indigo-50 transition-colors flex items-center gap-2"
                  >
                    {state.isGeneratingNext ? (
                      <><i className="fas fa-spinner fa-spin"></i> Gerando...</>
                    ) : (
                      <><i className="fas fa-bolt"></i> Gerar Unidade 0{state.units.length + 1}</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Floating Progress Tracker (Mobile) */}
      <div className="md:hidden fixed bottom-4 right-4 z-50">
        <div className="bg-indigo-600 text-white px-4 py-2 rounded-full shadow-lg font-bold text-sm">
          Unidade {state.units.length} / 10
        </div>
      </div>
    </div>
  );
};

export default App;
