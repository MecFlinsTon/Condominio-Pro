import { Component } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { PlatformService } from '../core/platform.service';

@Component({
  selector: 'app-residents-page',
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Cadastro</p>
        <h2>Moradores</h2>
      </div>
    </section>

    <section class="table">
      @for (resident of residents(); track resident.id) {
        <div class="table-row">
          <strong>{{ resident.name }}</strong>
          <span>{{ resident.email }}</span>
          <span>{{ resident.phone }}</span>
          <span class="badge">{{ resident.type }}</span>
        </div>
      } @empty {
        <p class="empty">Nenhum morador encontrado.</p>
      }
    </section>
  `
})
export class ResidentsPage {
  constructor(
    readonly platform: PlatformService,
    readonly auth: AuthService
  ) {}

  residents() {
    const state = this.platform.state();
    const user = this.auth.user();
    if (user?.role !== 'sindico') {
      return state.residents;
    }
    const units = state.units.filter((unit) => unit.condominiumId === user.condominiumId).map((unit) => unit.id);
    return state.residents.filter((resident) => resident.unitId && units.includes(resident.unitId));
  }
}
