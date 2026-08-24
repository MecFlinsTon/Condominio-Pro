import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PlatformService } from '../core/platform.service';

@Component({
  selector: 'app-condominiums-page',
  imports: [FormsModule],
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Administracao</p>
        <h2>Condominios</h2>
      </div>
    </section>

    <form class="toolbar" (ngSubmit)="add()">
      <input name="name" [(ngModel)]="name" placeholder="Nome do condominio" required />
      <input name="address" [(ngModel)]="address" placeholder="Endereco" required />
      <button type="submit">Cadastrar</button>
    </form>

    <section class="table">
      @for (condo of platform.state().condominiums; track condo.id) {
        <div class="table-row">
          <strong>{{ condo.name }}</strong>
          <span>{{ condo.address }}</span>
          <span>{{ condo.unitsCount }} unidades</span>
          <span class="badge">{{ condo.status }}</span>
        </div>
      }
    </section>
  `
})
export class CondominiumsPage {
  name = '';
  address = '';

  constructor(readonly platform: PlatformService) {}

  add(): void {
    if (!this.name.trim() || !this.address.trim()) {
      return;
    }
    this.platform.addCondominium(this.name.trim(), this.address.trim());
    this.name = '';
    this.address = '';
  }
}
