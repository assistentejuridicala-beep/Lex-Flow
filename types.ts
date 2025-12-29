
export enum CaseStatus {
  INICIAL = 'Inicial',
  EM_ANDAMENTO = 'Em Andamento',
  SUSPENSO = 'Suspenso',
  CONCLUIDO = 'Concluído'
}

export interface LegalProcess {
  id: string;
  number: string;
  title: string;
  client: string;
  status: CaseStatus;
  deadline: string;
  court: string;
  description: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  activeCases: number;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
}
