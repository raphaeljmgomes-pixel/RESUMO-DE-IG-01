
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // Simple heuristic to detect Cornell blocks if the AI outputs specific markers
  // or just clean formatting of standard markdown.
  
  const parseContent = (text: string) => {
    // We can inject custom classes into specific markdown elements using standard CSS
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('# ')) {
        return <h1 key={idx} className="text-3xl font-bold text-slate-800 border-b-2 border-indigo-500 pb-2 mt-8 mb-4 serif">{line.replace('# ', '')}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={idx} className="text-2xl font-semibold text-slate-700 mt-6 mb-3">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={idx} className="text-xl font-medium text-indigo-700 mt-4 mb-2">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('> ')) {
        return <blockquote key={idx} className="border-l-4 border-indigo-200 bg-indigo-50 p-4 my-4 italic text-slate-700 rounded-r-md">{line.replace('> ', '')}</blockquote>;
      }
      if (line.includes('|')) {
         // Simple table detection (minimalistic)
         return <div key={idx} className="overflow-x-auto my-4"><p className="text-sm font-mono whitespace-pre bg-white p-2 border rounded">{line}</p></div>;
      }
      if (line.trim() === '') return <br key={idx} />;
      
      return (
        <p key={idx} className="mb-4 leading-relaxed text-slate-700">
          {line.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="text-indigo-900 font-bold">{part}</strong> : part)}
        </p>
      );
    });
  };

  return (
    <div className="prose max-w-none">
      {parseContent(content)}
    </div>
  );
};

export default MarkdownRenderer;
