import { computed, inject, Injectable } from '@angular/core';
import { AppState, Expense, Reservation, Ticket, TicketStatus } from './models';
import { StorageService } from './storage.service';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class PlatformService {
  private readonly storage = inject(StorageService);
  private readonly auth = inject(AuthService);

  readonly state = this.storage.state;
  readonly visibleCondominiumId = computed(() => this.auth.user()?.condominiumId ?? null);

  readonly visibleTickets = computed(() => this.scopeTickets(this.state().tickets));
  readonly visibleReservations = computed(() => this.scopeReservations(this.state().reservations));
  readonly visibleExpenses = computed(() => this.scopeExpenses(this.state().expenses));
  readonly visibleCommunications = computed(() => {
    const condoId = this.visibleCondominiumId();
    return this.state().communications.filter((item) => !condoId || item.condominiumId === condoId);
  });

  readonly openTickets = computed(() => this.visibleTickets().filter((ticket) => ticket.status !== 'finalizado'));
  readonly highPriorityTickets = computed(() => this.visibleTickets().filter((ticket) => ticket.priority === 'alta' && ticket.status !== 'finalizado'));
  readonly monthlyExpensesTotal = computed(() => this.visibleExpenses().filter((expense) => this.isCurrentMonth(expense.date)).reduce((total, expense) => total + expense.value, 0));
  readonly pendingExpenses = computed(() => this.visibleExpenses().filter((expense) => expense.status === 'pendente'));
  readonly todayReservations = computed(() => {
    const today = new Date().toISOString().slice(0, 10);
    return this.visibleReservations().filter((reservation) => reservation.date === today);
  });

  addCondominium(name: string, address: string): void {
    this.storage.update((state) => ({
      ...state,
      condominiums: [
        ...state.condominiums,
        {
          id: crypto.randomUUID(),
          name,
          address,
          unitsCount: 0,
          phone: '(00) 0000-0000',
          email: 'novo@condominio.com',
          status: 'ativo',
          adminNotes: 'Cadastro criado pela plataforma.'
        }
      ]
    }));
  }

  addTicket(input: Pick<Ticket, 'title' | 'description' | 'category' | 'priority' | 'residentId'>): string | null {
    const state = this.state();
    const resident = state.residents.find((item) => item.id === input.residentId);
    if (!resident?.unitId) {
      return 'Morador precisa estar associado a uma unidade para abrir chamado.';
    }

    const unit = state.units.find((item) => item.id === resident.unitId);
    if (!unit) {
      return 'Unidade do morador nao foi encontrada.';
    }

    const ticket: Ticket = {
      id: crypto.randomUUID(),
      title: input.title,
      description: input.description,
      category: input.category,
      priority: input.priority,
      residentId: resident.id,
      unitId: unit.id,
      condominiumId: unit.condominiumId,
      status: 'aberto',
      date: new Date().toISOString()
    };

    this.storage.update((current) => ({ ...current, tickets: [ticket, ...current.tickets] }));
    return null;
  }

  assignTicket(ticketId: string, providerId: string): string | null {
    const provider = this.state().providers.find((item) => item.id === providerId);
    if (!provider || provider.status === 'inativo') {
      return 'Nao e permitido atribuir chamado para prestador inativo.';
    }

    this.patchTicket(ticketId, { providerId, status: 'atribuido' });
    return null;
  }

  changeTicketStatus(ticketId: string, status: TicketStatus): string | null {
    const ticket = this.state().tickets.find((item) => item.id === ticketId);
    if (!ticket) {
      return 'Chamado inexistente.';
    }

    if (ticket.status === 'finalizado' && status === 'aberto') {
      return 'Chamado finalizado nao pode voltar diretamente para aberto.';
    }

    if (status === 'atendimento' && !ticket.providerId) {
      return 'Somente chamados atribuidos podem entrar em atendimento.';
    }

    if (status === 'finalizado' && ticket.status !== 'resolvido') {
      return 'Chamado so pode ser finalizado depois de resolvido.';
    }

    this.patchTicket(ticketId, { status });
    return null;
  }

  addReservation(input: Omit<Reservation, 'id' | 'status' | 'condominiumId'>): string | null {
    const state = this.state();
    const resident = state.residents.find((item) => item.id === input.residentId);
    const area = state.areas.find((item) => item.id === input.areaId);

    if (!resident) {
      return 'Nao e possivel reservar para usuario inexistente.';
    }

    if (!area || area.status === 'inativo') {
      return 'Nao e possivel reservar uma area inativa.';
    }

    if (new Date(`${input.date}T${input.time}`) < new Date()) {
      return 'Nao e possivel reservar uma data no passado.';
    }

    if (input.durationHours <= 0 || input.durationHours > area.maxDurationHours) {
      return `Duracao maxima para ${area.name}: ${area.maxDurationHours}h.`;
    }

    const start = this.toMinutes(input.time);
    const end = start + input.durationHours * 60;
    const hasConflict = state.reservations.some((reservation) => {
      if (reservation.areaId !== input.areaId || reservation.date !== input.date || reservation.status === 'cancelada') {
        return false;
      }
      const otherStart = this.toMinutes(reservation.time);
      const otherEnd = otherStart + reservation.durationHours * 60;
      return start < otherEnd && end > otherStart;
    });

    if (hasConflict) {
      return 'Ja existe reserva para essa area no mesmo horario.';
    }

    this.storage.update((current) => ({
      ...current,
      reservations: [{ ...input, id: crypto.randomUUID(), condominiumId: area.condominiumId, status: 'pendente' }, ...current.reservations]
    }));
    return null;
  }

  addExpense(expense: Omit<Expense, 'id'>): void {
    this.storage.update((state) => ({ ...state, expenses: [{ ...expense, id: crypto.randomUUID() }, ...state.expenses] }));
  }

  resetDemo(): void {
    this.storage.reset();
  }

  private patchTicket(ticketId: string, patch: Partial<Ticket>): void {
    this.storage.update((state) => ({
      ...state,
      tickets: state.tickets.map((ticket) => (ticket.id === ticketId ? { ...ticket, ...patch } : ticket))
    }));
  }

  private scopeTickets(tickets: Ticket[]): Ticket[] {
    const user = this.auth.user();
    if (!user) {
      return [];
    }
    if (user.role === 'admin') {
      return tickets;
    }
    if (user.role === 'sindico') {
      return tickets.filter((ticket) => ticket.condominiumId === user.condominiumId);
    }
    if (user.role === 'morador') {
      return tickets.filter((ticket) => ticket.residentId === user.residentId);
    }
    return tickets.filter((ticket) => ticket.providerId === user.providerId);
  }

  private scopeReservations(reservations: Reservation[]): Reservation[] {
    const user = this.auth.user();
    if (!user || user.role === 'admin') {
      return reservations;
    }
    if (user.role === 'morador') {
      return reservations.filter((reservation) => reservation.residentId === user.residentId);
    }
    return reservations.filter((reservation) => reservation.condominiumId === user.condominiumId);
  }

  private scopeExpenses(expenses: Expense[]): Expense[] {
    const condoId = this.visibleCondominiumId();
    return expenses.filter((expense) => !condoId || expense.condominiumId === condoId);
  }

  private isCurrentMonth(date: string): boolean {
    const parsed = new Date(date);
    const now = new Date();
    return parsed.getMonth() === now.getMonth() && parsed.getFullYear() === now.getFullYear();
  }

  private toMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }
}
