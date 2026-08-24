import { Component, computed } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { Role } from '../core/models';

interface NavItem {
  label: string;
  path: string;
  roles?: Role[];
}

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <aside class="sidebar">
        <div>
          <p class="eyebrow">Condominio Pro</p>
          <h1>{{ auth.user()?.name }}</h1>
          <span class="role">{{ auth.role() }}</span>
        </div>

        <nav>
          @for (item of visibleNav(); track item.path) {
            <a [routerLink]="item.path" routerLinkActive="active">{{ item.label }}</a>
          }
        </nav>

        <button class="ghost" type="button" (click)="auth.logout()">Sair</button>
      </aside>

      <main class="content">
        <router-outlet />
      </main>
    </div>
  `
})
export class Shell {
  private readonly nav: NavItem[] = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Condominios', path: '/condominios', roles: ['admin'] },
    { label: 'Unidades', path: '/unidades', roles: ['admin', 'sindico', 'morador'] },
    { label: 'Moradores', path: '/moradores', roles: ['admin', 'sindico'] },
    { label: 'Chamados', path: '/chamados' },
    { label: 'Prestadores', path: '/prestadores', roles: ['admin'] },
    { label: 'Reservas', path: '/reservas', roles: ['admin', 'sindico', 'morador'] },
    { label: 'Despesas', path: '/despesas', roles: ['admin', 'sindico'] },
    { label: 'Comunicados', path: '/comunicados', roles: ['admin', 'sindico', 'morador'] },
    { label: 'Relatorios', path: '/relatorios', roles: ['admin', 'sindico'] }
  ];

  readonly visibleNav = computed(() => this.nav.filter((item) => this.auth.canAccess(item.roles)));

  constructor(readonly auth: AuthService) {}
}
