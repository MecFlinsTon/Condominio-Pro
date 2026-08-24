import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { StorageService } from '../core/storage.service';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  template: `
    <main class="login-page">
      <section class="login-panel">
        <p class="eyebrow">Condominio Pro</p>
        <h1>Gestao de condominios</h1>
        <p>Entre com um usuario de demonstracao para acessar permissoes, dashboards e operacoes integradas.</p>

        <form (ngSubmit)="submit()">
          <label>
            E-mail
            <input name="email" type="email" [(ngModel)]="email" required />
          </label>
          <label>
            Senha
            <input name="password" type="password" [(ngModel)]="password" required />
          </label>
          @if (error()) {
            <p class="error">{{ error() }}</p>
          }
          <button type="submit">Entrar</button>
        </form>

        <div class="demo-users">
          @for (user of users(); track user.id) {
            <button type="button" class="ghost" (click)="use(user.email)">
              {{ user.role }} - {{ user.email }}
            </button>
          }
        </div>
      </section>
    </main>
  `
})
export class LoginPage {
  email = 'admin@condominio.com';
  password = 'administrador123';
  readonly error = signal('');
  readonly users = computed(() => this.storage.state().users);

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly storage: StorageService
  ) {}

  use(email: string): void {
    this.email = email;
    this.password = this.storage.state().users.find((user) => user.email === email)?.password ?? '';
    this.submit();
  }

  submit(): void {
    if (this.auth.login(this.email, this.password)) {
      this.router.navigateByUrl('/dashboard');
      return;
    }
    this.error.set('E-mail ou senha invalidos.');
  }
}
