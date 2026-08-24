import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <section class="empty-state">
      <p class="eyebrow">404</p>
      <h2>Pagina nao encontrada</h2>
      <a routerLink="/dashboard">Voltar ao dashboard</a>
    </section>
  `
})
export class NotFoundPage {}
