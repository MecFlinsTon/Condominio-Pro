import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { Shell } from './layout/shell';
import { LoginPage } from './pages/login.page';
import { DashboardPage } from './pages/dashboard.page';
import { CondominiumsPage } from './pages/condominiums.page';
import { UnitsPage } from './pages/units.page';
import { ResidentsPage } from './pages/residents.page';
import { TicketsPage } from './pages/tickets.page';
import { ProvidersPage } from './pages/providers.page';
import { ReservationsPage } from './pages/reservations.page';
import { ExpensesPage } from './pages/expenses.page';
import { CommunicationsPage } from './pages/communications.page';
import { ReportsPage } from './pages/reports.page';
import { NotFoundPage } from './pages/not-found.page';

export const routes: Routes = [
  { path: 'login', component: LoginPage },
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardPage },
      { path: 'condominios', component: CondominiumsPage, data: { roles: ['admin'] } },
      { path: 'unidades', component: UnitsPage, data: { roles: ['admin', 'sindico', 'morador'] } },
      { path: 'moradores', component: ResidentsPage, data: { roles: ['admin', 'sindico'] } },
      { path: 'chamados', component: TicketsPage },
      { path: 'prestadores', component: ProvidersPage, data: { roles: ['admin'] } },
      { path: 'reservas', component: ReservationsPage, data: { roles: ['admin', 'sindico', 'morador'] } },
      { path: 'despesas', component: ExpensesPage, data: { roles: ['admin', 'sindico'] } },
      { path: 'comunicados', component: CommunicationsPage, data: { roles: ['admin', 'sindico', 'morador'] } },
      { path: 'relatorios', component: ReportsPage, data: { roles: ['admin', 'sindico'] } }
    ]
  },
  { path: '**', component: NotFoundPage }
];
