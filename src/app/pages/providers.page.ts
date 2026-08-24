import { Component } from '@angular/core';
import { PlatformService } from '../core/platform.service';

@Component({
  selector: 'app-providers-page',
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Manutencao</p>
        <h2>Prestadores</h2>
      </div>
    </section>

    <section class="table">
      @for (provider of platform.state().providers; track provider.id) {
        <div class="table-row">
          <strong>{{ provider.name }}</strong>
          <span>{{ provider.company }}</span>
          <span>{{ provider.specialty }}</span>
          <span class="badge" [class.inactive]="provider.status === 'inativo'">{{ provider.status }}</span>
        </div>
      }
    </section>
  `
})
export class ProvidersPage {
  constructor(readonly platform: PlatformService) {}
}
