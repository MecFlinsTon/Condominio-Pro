import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { PlatformService } from '../core/platform.service';

@Component({
  selector: 'app-reports-page',
  imports: [CurrencyPipe],
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Relatorios</p>
        <h2>Indicadores operacionais</h2>
      </div>
    </section>

    <section class="split">
      <article>
        <h3>Chamados por categoria</h3>
        @for (item of ticketsByCategory(); track item.label) {
          <div class="list-row">
            <strong>{{ item.label }}</strong>
            <span>{{ item.value }} chamados</span>
          </div>
        }
      </article>

      <article>
        <h3>Despesas por categoria</h3>
        @for (item of expensesByCategory(); track item.label) {
          <div class="list-row">
            <strong>{{ item.label }}</strong>
            <span>{{ item.value | currency:'BRL' }}</span>
          </div>
        }
      </article>

      <article>
        <h3>Chamados por condominio</h3>
        @for (item of ticketsByCondominium(); track item.label) {
          <div class="list-row">
            <strong>{{ item.label }}</strong>
            <span>{{ item.value }} chamados</span>
          </div>
        }
      </article>
    </section>
  `
})
export class ReportsPage {
  constructor(readonly platform: PlatformService) {}

  ticketsByCategory() {
    return this.countBy(this.platform.visibleTickets(), (item) => item.category);
  }

  expensesByCategory() {
    return this.sumBy(this.platform.visibleExpenses(), (item) => item.category, (item) => item.value);
  }

  ticketsByCondominium() {
    const state = this.platform.state();
    return this.countBy(this.platform.visibleTickets(), (item) => state.condominiums.find((condo) => condo.id === item.condominiumId)?.name ?? 'Removido');
  }

  private countBy<T>(items: T[], label: (item: T) => string) {
    const map = new Map<string, number>();
    items.forEach((item) => map.set(label(item), (map.get(label(item)) ?? 0) + 1));
    return [...map.entries()].map(([key, value]) => ({ label: key, value }));
  }

  private sumBy<T>(items: T[], label: (item: T) => string, value: (item: T) => number) {
    const map = new Map<string, number>();
    items.forEach((item) => map.set(label(item), (map.get(label(item)) ?? 0) + value(item)));
    return [...map.entries()].map(([key, total]) => ({ label: key, value: total }));
  }
}
