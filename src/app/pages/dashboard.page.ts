import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { AuthService } from '../core/auth.service';
import { PlatformService } from '../core/platform.service';

@Component({
  selector: 'app-dashboard-page',
  imports: [CurrencyPipe],
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Dashboard</p>
        <h2>Visao de {{ auth.role() }}</h2>
      </div>
      <button type="button" class="ghost" (click)="platform.resetDemo()">Restaurar demo</button>
    </section>

    <section class="kpi-grid">
      <article class="kpi">
        <span>Chamados abertos</span>
        <strong>{{ platform.openTickets().length }}</strong>
      </article>
      <article class="kpi danger">
        <span>Alta prioridade</span>
        <strong>{{ platform.highPriorityTickets().length }}</strong>
      </article>
      <article class="kpi">
        <span>Despesas do mes</span>
        <strong>{{ platform.monthlyExpensesTotal() | currency:'BRL' }}</strong>
      </article>
      <article class="kpi">
        <span>Reservas hoje</span>
        <strong>{{ platform.todayReservations().length }}</strong>
      </article>
    </section>

    <section class="split">
      <article>
        <h3>Chamados em destaque</h3>
        @if (platform.highPriorityTickets().length) {
          @for (ticket of platform.highPriorityTickets(); track ticket.id) {
            <div class="list-row priority-alta">
              <strong>{{ ticket.title }}</strong>
              <span>{{ ticket.status }} - {{ ticket.category }}</span>
            </div>
          }
        } @else {
          <p class="empty">Nenhum chamado critico encontrado.</p>
        }
      </article>

      <article>
        <h3>Comunicados recentes</h3>
        @for (item of platform.visibleCommunications().slice(0, 4); track item.id) {
          <div class="list-row">
            <strong>{{ item.title }}</strong>
            <span>{{ item.priority }} - {{ item.status }}</span>
          </div>
        }
      </article>
    </section>
  `
})
export class DashboardPage {
  constructor(
    readonly auth: AuthService,
    readonly platform: PlatformService
  ) {}
}
