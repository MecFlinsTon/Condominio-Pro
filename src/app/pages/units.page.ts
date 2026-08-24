import { Component } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { PlatformService } from '../core/platform.service';

@Component({
  selector: 'app-units-page',
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Operacao</p>
        <h2>Unidades</h2>
      </div>
    </section>

    <section class="table">
      @for (unit of units(); track unit.id) {
        <div class="table-row">
          <strong>Bloco {{ unit.block }} - {{ unit.number }}</strong>
          <span>{{ condominiumName(unit.condominiumId) }}</span>
          <span>Proprietario: {{ unit.owner }}</span>
          <span>Moradores: {{ unit.residentIds.length }}</span>
        </div>
      } @empty {
        <p class="empty">Nenhuma unidade encontrada.</p>
      }
    </section>
  `
})
export class UnitsPage {
  constructor(
    readonly platform: PlatformService,
    readonly auth: AuthService
  ) {}

  units() {
    const user = this.auth.user();
    const state = this.platform.state();
    if (user?.role === 'morador') {
      const resident = state.residents.find((item) => item.id === user.residentId);
      return state.units.filter((unit) => unit.id === resident?.unitId);
    }
    if (user?.role === 'sindico') {
      return state.units.filter((unit) => unit.condominiumId === user.condominiumId);
    }
    return state.units;
  }

  condominiumName(id: string): string {
    return this.platform.state().condominiums.find((item) => item.id === id)?.name ?? 'Condominio removido';
  }
}
