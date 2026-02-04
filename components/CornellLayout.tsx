
import React from 'react';
import MarkdownRenderer from './MarkdownRenderer';

interface CornellLayoutProps {
  content: string;
}

const CornellLayout: React.FC<CornellLayoutProps> = ({ content }) => {
  // We split the content into sections if the AI followed instructions strictly.
  // If not, we render it normally but in a structured container.
  
  return (
    <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-slate-200">
      <div className="bg-indigo-600 px-6 py-3 text-white flex justify-between items-center">
        <span className="font-bold tracking-wider uppercase text-sm">Método Cornell de Estudo Ativo</span>
        <i className="fas fa-graduation-cap"></i>
      </div>
      
      <div className="flex flex-col md:flex-row">
        {/* Left Column: Cues/Questions (Simulation) */}
        <div className="w-full md:w-1/4 bg-slate-50 p-6 cornell-cue">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Dúvidas & Gatilhos</h4>
          <div className="space-y-6">
             <div className="border-b border-slate-200 pb-2">
               <p className="text-sm font-semibold text-indigo-700">O que é Ratio Legis?</p>
             </div>
             <div className="border-b border-slate-200 pb-2">
               <p className="text-sm font-semibold text-indigo-700">Diferença: Poderá vs Deverá</p>
             </div>
             <div className="border-b border-slate-200 pb-2">
               <p className="text-sm font-semibold text-indigo-700">Hierarquia Militar</p>
             </div>
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="w-full md:w-3/4 p-8 bg-white">
          <MarkdownRenderer content={content} />
        </div>
      </div>

      <div className="bg-slate-100 p-6 border-t border-slate-200">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Resumo de Fechamento</h4>
        <p className="text-slate-600 italic text-sm">
          Foco na memorização dos prazos regimentais e na distinção clara entre os sinais de respeito individuais e coletivos. A reciprocidade com as forças armadas é ponto recorrente em provas.
        </p>
      </div>
    </div>
  );
};

export default CornellLayout;
