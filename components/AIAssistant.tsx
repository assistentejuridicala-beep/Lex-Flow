
import React, { useState } from 'react';
import { summarizeLegalDoc, draftPetition, analyzeCaseProbability } from '../services/geminiService';

export const AIAssistant: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'summarize' | 'draft' | 'probability'>('summarize');

  const handleAction = async () => {
    if (!inputText) return;
    setLoading(true);
    try {
      let result = '';
      if (activeTab === 'summarize') {
        result = await summarizeLegalDoc(inputText);
      } else if (activeTab === 'draft') {
        result = await draftPetition("Dados do cliente fictício (Simulação)", inputText);
      } else {
        const json = await analyzeCaseProbability(inputText);
        result = `### Probabilidade de Êxito: ${json.probability}%\n\n**Riscos Identificados:**\n${json.risks.map((r: string) => `- ${r}`).join('\n')}\n\n**Estratégia Recomendada:**\n${json.strategy}`;
      }
      setOutput(result);
    } catch (error) {
      setOutput("Erro ao processar sua solicitação.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <header className="text-center">
        <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-1.5 rounded-full text-xs font-bold mb-4 animate-pulse">
          <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
          AI JURÍDICA ATIVA
        </div>
        <h1 className="text-3xl font-bold text-slate-800">Assistente Inteligente</h1>
        <p className="text-slate-500">Automatize tarefas complexas com IA de última geração.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row">
        {/* Sidebar Mini */}
        <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-4 space-y-2">
          {[
            { id: 'summarize', label: 'Resumir Documento', icon: '📄' },
            { id: 'draft', label: 'Rascunhar Petição', icon: '⚖️' },
            { id: 'probability', label: 'Probabilidade de Êxito', icon: '📊' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id ? 'bg-white shadow-sm border border-slate-200 text-slate-900' : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              <span className="mr-2">{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 space-y-4">
          <textarea
            className="w-full h-48 bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-slate-900 outline-none transition-all resize-none"
            placeholder={
              activeTab === 'summarize' ? "Cole o texto da movimentação processual ou do documento aqui..." :
              activeTab === 'draft' ? "Descreva o que deseja na petição (ex: Ação de cobrança de honorários)..." :
              "Descreva os fatos e o direito pleiteado para análise de riscos..."
            }
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          
          <div className="flex justify-end">
            <button
              onClick={handleAction}
              disabled={loading || !inputText}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg ${
                loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-800 active:scale-95'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processando...
                </>
              ) : 'Gerar Resultado com IA'}
            </button>
          </div>

          {output && (
            <div className="mt-8 border-t border-slate-100 pt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48-88a8,8,0,0,1-8,8H136v32a8,8,0,0,1-16,0V128a8,8,0,0,1,8-8h32A8,8,0,0,1,176,128ZM128,80a12,12,0,1,1-12,12A12,12,0,0,1,128,80Z"></path></svg>
                Resultado Analítico
              </h4>
              <div className="prose prose-slate prose-sm max-w-none bg-slate-900 text-slate-100 p-6 rounded-xl shadow-inner font-mono text-[13px] leading-relaxed whitespace-pre-wrap border border-slate-700">
                {output}
              </div>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => navigator.clipboard.writeText(output)}
                  className="px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Copiar Texto
                </button>
                <button className="px-3 py-1.5 text-xs font-bold bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 transition-colors">
                  Salvar no Processo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
