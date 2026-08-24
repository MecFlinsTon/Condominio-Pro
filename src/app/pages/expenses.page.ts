import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PlatformService } from '../core/platform.service';

@Component({
  selector: 'app-expenses-page',
  imports: [CurrencyPipe, FormsModule],
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Financeiro</p>
        <h2>Despesas</h2>
      </div>
      <strong>{{ platform.monthlyExpensesTotal() | currency:'BRL' }}</strong>
    </section>

    <form class="toolbar" (ngSubmit)="add()">
      <input name="description" [(ngModel)]="description" placeholder="Descricao" required />
      <input name="category" [(ngModel)]="category" placeholder="Categoria" required />
      <input name="value" type="number" min="1" [(ngModel)]="value" />
      <button type="submit">Registrar</button>
    </form>

    <section class="table">
      @for (expense of platform.visibleExpenses(); track expense.id) {
        <div class="table-row">
          <strong>{{ expense.description }}</strong>
          <span>{{ expense.category }}</span>
          <span>{{ expense.value | currency:'BRL' }}</span>
          <span class="badge">{{ expense.status }}</span>
        </div>
      }
    </section>
  `
})
export class ExpensesPage {
  description = '';
  category = 'Manutencao';
  value = 100;

  constructor(readonly platform: PlatformService) {}

  add(): void {
    const condominiumId = this.platform.visibleCondominiumId() ?? this.platform.state().condominiums[0].id;
    this.platform.addExpense({
      condominiumId,
      description: this.description || 'Nova despesa',
      category: this.category || 'Geral',
      value: Number(this.value),
      date: new Date().toISOString(),
      supplier: 'Fornecedor local',
      status: 'pendente'
    });
    this.description = '';
  }
}
