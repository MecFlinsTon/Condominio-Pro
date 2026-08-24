import { Injectable, signal } from '@angular/core';
import { AppState } from './models';
import { seedState } from './seed-data';

const STORAGE_KEY = 'condominio-app-state';

@Injectable({ providedIn: 'root' })
export class StorageService {
  readonly state = signal<AppState>(this.load());

  update(mutator: (state: AppState) => AppState): void {
    const next = mutator(this.state());
    this.state.set(next);
    this.persist(next);
  }

  reset(): void {
    const next = structuredClone(seedState);
    this.state.set(next);
    this.persist(next);
  }

  private load(): AppState {
    const fallback = structuredClone(seedState);
    if (typeof localStorage === 'undefined') {
      return fallback;
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }

    try {
      return JSON.parse(stored) as AppState;
    } catch {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }
  }

  private persist(state: AppState): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }
}
