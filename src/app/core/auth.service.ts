import { computed, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Role, User } from './models';
import { StorageService } from './storage.service';

const SESSION_KEY = 'condominio-current-user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUserId = signal<string | null>(this.loadSession());
  readonly user = computed(() => this.data.state().users.find((user) => user.id === this.currentUserId()) ?? null);
  readonly role = computed<Role | null>(() => this.user()?.role ?? null);
  readonly isLoggedIn = computed(() => Boolean(this.user()));

  constructor(
    private readonly data: StorageService,
    private readonly router: Router
  ) {}

  login(email: string, password: string): boolean {
    const user = this.data.state().users.find(
      (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password.trim()
    );
    if (!user) {
      return false;
    }

    this.currentUserId.set(user.id);
    localStorage.setItem(SESSION_KEY, user.id);
    return true;
  }

  logout(): void {
    this.currentUserId.set(null);
    localStorage.removeItem(SESSION_KEY);
    this.router.navigateByUrl('/login');
  }

  canAccess(roles?: Role[]): boolean {
    const role = this.role();
    return !roles?.length || Boolean(role && roles.includes(role));
  }

  private loadSession(): string | null {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(SESSION_KEY);
  }
}
