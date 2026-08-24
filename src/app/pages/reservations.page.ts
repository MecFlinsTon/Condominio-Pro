import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { PlatformService } from '../core/platform.service';

@Component({
  selector: 'app-reservations-page',
  imports: [FormsModule],
  template: `
    <section class="page-header">
      <div>
        <p class="eyebrow">Areas comuns</p>
        <h2>Reservas</h2>
      </div>
    </section>

    @if (auth.role() === 'morador' || auth.role() === 'admin') {
      <form class="toolbar" (ngSubmit)="reserve()">
        <select name="areaId" [(ngModel)]="areaId">
          @for (area of platform.state().areas; track area.id) {
            <option [value]="area.id">{{ area.name }} - {{ area.status }}</option>
          }
        </select>
        <input name="date" type="date" [(ngModel)]="date" required />
        <input name="time" type="time" [(ngModel)]="time" required />
        <input name="duration" type="number" min="1" [(ngModel)]="durationHours" />
        <button type="submit">Reservar</button>
      </form>
    }

    @if (message()) {
      <p class="error">{{ message() }}</p>
    }

    <section class="table">
      @for (reservation of platform.visibleReservations(); track reservation.id) {
        <div class="table-row">
          <strong>{{ areaName(reservation.areaId) }}</strong>
          <span>{{ reservation.date }} as {{ reservation.time }}</span>
          <span>{{ reservation.durationHours }}h</span>
          <span class="badge">{{ reservation.status }}</span>
        </div>
      } @empty {
        <p class="empty">Nenhuma reserva encontrada.</p>
      }
    </section>
  `
})
export class ReservationsPage {
  areaId = 'a1';
  date = '2026-08-26';
  time = '18:00';
  durationHours = 2;
  readonly message = signal('');

  constructor(
    readonly platform: PlatformService,
    readonly auth: AuthService
  ) {}

  reserve(): void {
    const residentId = this.auth.user()?.residentId ?? this.platform.state().residents[0]?.id;
    const error = this.platform.addReservation({
      areaId: this.areaId,
      residentId,
      date: this.date,
      time: this.time,
      durationHours: Number(this.durationHours),
      note: 'Reserva criada pela interface.'
    });
    this.message.set(error ?? 'Reserva solicitada com sucesso.');
  }

  areaName(id: string): string {
    return this.platform.state().areas.find((area) => area.id === id)?.name ?? 'Area removida';
  }
}
