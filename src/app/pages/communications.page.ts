import { Component } from '@angular/core';
import { PlatformService } from '../core/platform.service';

@Component({
  selector: 'app-communications-page',
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Comunicacao</p>
        <h2>Comunicados</h2>
      </div>
    </section>

    <section class="table">
      @for (item of platform.visibleCommunications(); track item.id) {
        <div class="table-row" [class.priority-alta]="item.priority === 'alta'">
          <strong>{{ item.title }}</strong>
          <span>{{ item.content }}</span>
          <span>{{ item.author }}</span>
          <span class="badge">{{ item.priority }}</span>
        </div>
      } @empty {
        <p class="empty">Nenhum comunicado publicado.</p>
      }
    </section>
  `
})
export class CommunicationsPage {
  constructor(readonly platform: PlatformService) {}
}
