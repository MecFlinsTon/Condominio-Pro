import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { PlatformService } from '../core/platform.service';
import { Priority, TicketStatus } from '../core/models';

@Component({
  selector: 'app-tickets-page',
  imports: [FormsModule],
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Manutencao</p>
        <h2>Chamados</h2>
      </div>
    </section>

    @if (auth.role() !== 'prestador') {
      <form class="toolbar" (ngSubmit)="createTicket()">
        <input name="title" [(ngModel)]="title" placeholder="Titulo" required />
        <input name="category" [(ngModel)]="category" placeholder="Categoria" required />
        <select name="priority" [(ngModel)]="priority">
          <option value="baixa">Baixa</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
        </select>
        <button type="submit">Abrir chamado</button>
      </form>
    }

    @if (message()) {
      <p class="error">{{ message() }}</p>
    }

    <section class="table">
      @for (ticket of platform.visibleTickets(); track ticket.id) {
        <div class="table-row ticket" [class.priority-alta]="ticket.priority === 'alta'">
          <strong>{{ ticket.title }}</strong>
          <span>{{ ticket.category }} - {{ ticket.priority }}</span>
          <span>Status: {{ ticket.status }}</span>
          <span>Prestador: {{ providerName(ticket.providerId) }}</span>
          <div class="actions">
            @if (!ticket.providerId && auth.role() !== 'morador') {
              <button type="button" class="ghost" (click)="assign(ticket.id)">Atribuir ativo</button>
            }
            <select #statusSelect [value]="ticket.status" (change)="changeStatus(ticket.id, statusSelect.value)">
              @for (status of statuses; track status) {
                <option [value]="status">{{ status }}</option>
              }
            </select>
          </div>
        </div>
      } @empty {
        <p class="empty">Nenhum chamado encontrado.</p>
      }
    </section>
  `
})
export class TicketsPage {
  title = '';
  category = 'Manutencao';
  priority: Priority = 'media';
  readonly message = signal('');
  readonly statuses: TicketStatus[] = ['aberto', 'analise', 'atribuido', 'atendimento', 'resolvido', 'finalizado'];

  constructor(
    readonly platform: PlatformService,
    readonly auth: AuthService
  ) {}

  createTicket(): void {
    const user = this.auth.user();
    const residentId = user?.residentId ?? this.platform.state().residents[0]?.id;
    const error = this.platform.addTicket({
      title: this.title || 'Novo chamado',
      description: 'Chamado aberto pela interface.',
      category: this.category || 'Geral',
      priority: this.priority,
      residentId
    });
    this.message.set(error ?? 'Chamado criado com sucesso.');
    if (!error) {
      this.title = '';
    }
  }

  assign(ticketId: string): void {
    const activeProvider = this.platform.state().providers.find((provider) => provider.status === 'ativo');
    const error = activeProvider ? this.platform.assignTicket(ticketId, activeProvider.id) : 'Nenhum prestador ativo disponivel.';
    this.message.set(error ?? 'Chamado atribuido.');
  }

  changeStatus(ticketId: string, status: string): void {
    const error = this.platform.changeTicketStatus(ticketId, status as TicketStatus);
    this.message.set(error ?? 'Status atualizado.');
  }

  providerName(id?: string): string {
    return this.platform.state().providers.find((provider) => provider.id === id)?.name ?? 'Nao atribuido';
  }
}
