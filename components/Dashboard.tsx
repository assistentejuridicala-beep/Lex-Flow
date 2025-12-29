
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MOCK_PROCESSES, COLORS } from '../constants';

const data = [
  { name: 'Jan', processos: 4 },
  { name: 'Fev', processos: 7 },
  { name: 'Mar', processos: 5 },
  { name: 'Abr', processos: 8 },
  { name: 'Mai', processos: 12 },
  { name: 'Jun', processos: 10 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">Painel de Controle</h1>
        <p className="text-slate-500">Bem-vindo ao LexFlow AI. Aqui está o resumo do seu escritório hoje.</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Processos Ativos', value: '42', color: 'bg-blue-600', trend: '+12%' },
          { label: 'Prazos da Semana', value: '08', color: 'bg-amber-500', trend: 'Crítico' },
          { label: 'Novos Clientes', value: '05', color: 'bg-emerald-600', trend: '+20%' },
          { label: 'Honorários Estimados', value: 'R$ 84k', color: 'bg-slate-800', trend: '+5%' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className={`text-xs font-bold ${stat.trend.includes('+') ? 'text-emerald-500' : 'text-amber-500'}`}>{stat.trend}</span>
            </div>
            <div className={`h-1 w-full rounded-full mt-4 ${stat.color} opacity-20`}>
              <div className={`h-1 rounded-full ${stat.color}`} style={{ width: '60%' }}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold mb-6">Produtividade de Novos Casos</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="processos" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? COLORS.accent : COLORS.primary} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Deadlines */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold mb-4">Próximos Prazos</h3>
          <div className="space-y-4">
            {MOCK_PROCESSES.map((p) => (
              <div key={p.id} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-lg transition-colors border-l-4 border-amber-500">
                <div className="flex-1">
                  <p className="text-sm font-bold truncate">{p.title}</p>
                  <p className="text-xs text-slate-500">{p.client}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-amber-600">{new Date(p.deadline).toLocaleDateString('pt-BR')}</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Urgente</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">
            Ver Agenda Completa
          </button>
        </div>
      </div>
    </div>
  );
};
