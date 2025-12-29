
import React, { useState } from 'react';
import { MOCK_PROCESSES } from '../constants';
import { CaseStatus } from '../types';

export const ProcessList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = MOCK_PROCESSES.filter(p => 
    p.number.includes(searchTerm) || 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Em Andamento': return 'bg-blue-100 text-blue-700';
      case 'Concluído': return 'bg-emerald-100 text-emerald-700';
      case 'Suspenso': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Processos</h1>
          <p className="text-slate-500">Gerencie todos os casos judiciais do escritório.</p>
        </div>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-sm">
          + Novo Processo
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-4">
          <input 
            type="text" 
            placeholder="Buscar por número, título ou cliente..."
            className="flex-1 bg-slate-50 border-none rounded-lg px-4 py-2 focus:ring-2 focus:ring-slate-400 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Processo</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Cliente</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Tribunal</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors cursor-pointer group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-800">{p.number}</p>
                    <p className="text-xs text-slate-500 truncate max-w-[200px]">{p.title}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700">{p.client}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-slate-500">{p.court}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${getStatusColor(p.status)}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600 px-2 py-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M128,80a24,24,0,1,0,24,24A24,24,0,0,0,128,80Zm0,32a8,8,0,1,1,8-8A8,8,0,0,1,128,112Zm0,40a24,24,0,1,0,24,24A24,24,0,0,0,128,152Zm0,32a8,8,0,1,1,8-8A8,8,0,0,1,128,184ZM128,8a24,24,0,1,0,24,24A24,24,0,0,0,128,8Zm0,32a8,8,0,1,1,8-8A8,8,0,0,1,128,40Z"></path></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
