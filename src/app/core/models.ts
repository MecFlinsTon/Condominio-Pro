export type Role = 'admin' | 'sindico' | 'morador' | 'prestador';
export type Status = 'ativo' | 'inativo';
export type TicketStatus = 'aberto' | 'analise' | 'atribuido' | 'atendimento' | 'resolvido' | 'finalizado';
export type Priority = 'baixa' | 'media' | 'alta';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  condominiumId?: string;
  residentId?: string;
  providerId?: string;
}

export interface Condominium {
  id: string;
  name: string;
  address: string;
  unitsCount: number;
  phone: string;
  email: string;
  status: Status;
  adminNotes: string;
}

export interface Unit {
  id: string;
  number: string;
  block: string;
  condominiumId: string;
  owner: string;
  residentIds: string[];
  status: Status;
}

export interface Resident {
  id: string;
  name: string;
  cpf: string;
  email: string;
  phone: string;
  unitId?: string;
  type: 'proprietario' | 'inquilino' | 'dependente';
  status: Status;
}

export interface Provider {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  specialty: string;
  status: Status;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  unitId: string;
  residentId: string;
  condominiumId: string;
  providerId?: string;
  status: TicketStatus;
  date: string;
  notes?: string;
}

export interface CommonArea {
  id: string;
  condominiumId: string;
  name: string;
  status: Status;
  maxDurationHours: number;
}

export interface Reservation {
  id: string;
  areaId: string;
  residentId: string;
  condominiumId: string;
  date: string;
  time: string;
  durationHours: number;
  note?: string;
  status: 'pendente' | 'aprovada' | 'cancelada';
}

export interface Expense {
  id: string;
  condominiumId: string;
  description: string;
  category: string;
  value: number;
  date: string;
  supplier: string;
  status: 'pendente' | 'paga';
  note?: string;
}

export interface Communication {
  id: string;
  condominiumId: string;
  title: string;
  content: string;
  date: string;
  author: string;
  priority: Priority;
  status: 'publicado' | 'rascunho';
}

export interface AppState {
  users: User[];
  condominiums: Condominium[];
  units: Unit[];
  residents: Resident[];
  providers: Provider[];
  tickets: Ticket[];
  areas: CommonArea[];
  reservations: Reservation[];
  expenses: Expense[];
  communications: Communication[];
}
