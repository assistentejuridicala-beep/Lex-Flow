
import React from 'react';

export const COLORS = {
  primary: '#1e293b',
  secondary: '#334155',
  accent: '#c29d0b',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
};

export const MOCK_PROCESSES = [
  {
    id: '1',
    number: '5002134-21.2023.8.21.0001',
    title: 'Ação Revisional de Contrato',
    client: 'João Silva Meira',
    status: 'Em Andamento',
    deadline: '2024-06-15',
    court: 'Tribunal de Justiça RS',
    description: 'Revisão de cláusulas abusivas em contrato bancário.'
  },
  {
    id: '2',
    number: '0012945-10.2022.4.04.7100',
    title: 'Aposentadoria por Tempo de Contribuição',
    client: 'Maria Oliveira Garcia',
    status: 'Suspenso',
    deadline: '2024-07-02',
    court: 'Justiça Federal',
    description: 'Aguardando perícia técnica.'
  },
  {
    id: '3',
    number: '5011223-44.2024.8.26.0100',
    title: 'Inventário e Partilha',
    client: 'Espólio de Roberto Carlos',
    status: 'Inicial',
    deadline: '2024-06-20',
    court: 'TJSP - Vara Cível',
    description: 'Abertura de inventário consensual.'
  }
];

export const MOCK_CLIENTS = [
  { id: '1', name: 'João Silva Meira', email: 'joao@email.com', phone: '(51) 99988-7766', activeCases: 2 },
  { id: '2', name: 'Maria Oliveira Garcia', email: 'maria.g@provider.com', phone: '(11) 98877-6655', activeCases: 1 },
  { id: '3', name: 'Espólio de Roberto Carlos', email: 'adv.familia@office.com', phone: '(21) 97766-5544', activeCases: 1 },
];
