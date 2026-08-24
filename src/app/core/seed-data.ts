import { AppState } from './models';

export const seedState: AppState = {
  users: [
    { id: 'u-admin', name: 'Ana Administradora', email: 'admin@condominio.com', password: 'administrador123', role: 'admin' },
    { id: 'u-sindico', name: 'Sergio Sindico', email: 'sindico@condominio.com', password: 'sindico123', role: 'sindico', condominiumId: 'c1' },
    { id: 'u-morador', name: 'Marta Moradora', email: 'morador@condominio.com', password: 'morador123', role: 'morador', condominiumId: 'c1', residentId: 'r1' },
    { id: 'u-prestador', name: 'Paulo Prestador', email: 'prestador@condominio.com', password: 'prestador123', role: 'prestador', providerId: 'p1' }
  ],
  condominiums: [
    { id: 'c1', name: 'Residencial Aurora', address: 'Rua das Flores, 120', unitsCount: 80, phone: '(11) 3000-1000', email: 'aurora@adm.com', status: 'ativo', adminNotes: 'Contrato vigente ate dezembro.' },
    { id: 'c2', name: 'Edificio Horizonte', address: 'Av. Central, 88', unitsCount: 48, phone: '(11) 3000-2000', email: 'horizonte@adm.com', status: 'ativo', adminNotes: 'Predio em auditoria financeira.' }
  ],
  units: [
    { id: 'un1', number: '101', block: 'A', condominiumId: 'c1', owner: 'Marta Moradora', residentIds: ['r1'], status: 'ativo' },
    { id: 'un2', number: '202', block: 'A', condominiumId: 'c1', owner: 'Carlos Lima', residentIds: ['r2'], status: 'ativo' },
    { id: 'un3', number: '301', block: 'B', condominiumId: 'c2', owner: 'Joana Rocha', residentIds: [], status: 'inativo' }
  ],
  residents: [
    { id: 'r1', name: 'Marta Moradora', cpf: '123.456.789-00', email: 'marta@email.com', phone: '(11) 99999-1111', unitId: 'un1', type: 'proprietario', status: 'ativo' },
    { id: 'r2', name: 'Carlos Lima', cpf: '987.654.321-00', email: 'carlos@email.com', phone: '(11) 98888-2222', unitId: 'un2', type: 'inquilino', status: 'ativo' }
  ],
  providers: [
    { id: 'p1', name: 'Paulo Prestador', company: 'Paulo Eletrica', phone: '(11) 97777-3333', email: 'paulo@eletrica.com', specialty: 'Eletricista', status: 'ativo' },
    { id: 'p2', name: 'Hidra Servicos', company: 'Hidra Manutencao', phone: '(11) 96666-4444', email: 'contato@hidra.com', specialty: 'Encanador', status: 'inativo' }
  ],
  tickets: [
    { id: 't1', title: 'Elevador com falha', description: 'Elevador social parou duas vezes.', category: 'Elevador', priority: 'alta', unitId: 'un1', residentId: 'r1', condominiumId: 'c1', providerId: 'p1', status: 'atribuido', date: new Date().toISOString(), notes: 'Aguardando visita tecnica.' },
    { id: 't2', title: 'Lampada queimada', description: 'Corredor do segundo andar sem luz.', category: 'Eletrica', priority: 'media', unitId: 'un2', residentId: 'r2', condominiumId: 'c1', status: 'aberto', date: new Date().toISOString() }
  ],
  areas: [
    { id: 'a1', condominiumId: 'c1', name: 'Salao de festas', status: 'ativo', maxDurationHours: 6 },
    { id: 'a2', condominiumId: 'c1', name: 'Churrasqueira', status: 'ativo', maxDurationHours: 4 },
    { id: 'a3', condominiumId: 'c2', name: 'Piscina', status: 'inativo', maxDurationHours: 3 }
  ],
  reservations: [
    { id: 'res1', areaId: 'a1', residentId: 'r1', condominiumId: 'c1', date: '2026-08-25', time: '18:00', durationHours: 4, note: 'Aniversario', status: 'aprovada' }
  ],
  expenses: [
    { id: 'e1', condominiumId: 'c1', description: 'Manutencao do elevador', category: 'Manutencao', value: 1850, date: new Date().toISOString(), supplier: 'Elevadores Sul', status: 'pendente' },
    { id: 'e2', condominiumId: 'c1', description: 'Conta de energia', category: 'Energia', value: 3200, date: new Date().toISOString(), supplier: 'Companhia Eletrica', status: 'paga' },
    { id: 'e3', condominiumId: 'c2', description: 'Limpeza mensal', category: 'Limpeza', value: 2100, date: new Date().toISOString(), supplier: 'Clean Pro', status: 'paga' }
  ],
  communications: [
    { id: 'com1', condominiumId: 'c1', title: 'Manutencao do elevador', content: 'O elevador social ficara em manutencao preventiva na segunda-feira.', date: new Date().toISOString(), author: 'Sergio Sindico', priority: 'alta', status: 'publicado' },
    { id: 'com2', condominiumId: 'c1', title: 'Assembleia ordinaria', content: 'Reuniao para aprovacao das contas do mes.', date: new Date().toISOString(), author: 'Ana Administradora', priority: 'media', status: 'publicado' }
  ]
};
