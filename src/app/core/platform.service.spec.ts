import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PlatformService } from './platform.service';

describe('PlatformService', () => {
  let service: PlatformService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    service = TestBed.inject(PlatformService);
    service.resetDemo();
  });

  it('impede atribuicao para prestador inativo', () => {
    const error = service.assignTicket('t2', 'p2');

    expect(error).toContain('prestador inativo');
    expect(service.state().tickets.find((ticket) => ticket.id === 't2')?.providerId).toBeUndefined();
  });

  it('impede chamado finalizado voltar diretamente para aberto', () => {
    service.changeTicketStatus('t1', 'resolvido');
    service.changeTicketStatus('t1', 'finalizado');

    const error = service.changeTicketStatus('t1', 'aberto');

    expect(error).toContain('nao pode voltar');
  });

  it('impede atendimento sem prestador atribuido', () => {
    const error = service.changeTicketStatus('t2', 'atendimento');

    expect(error).toContain('Somente chamados atribuidos');
  });

  it('impede finalizacao de chamado nao resolvido', () => {
    const error = service.changeTicketStatus('t1', 'finalizado');

    expect(error).toContain('depois de resolvido');
  });

  it('impede conflito de reserva', () => {
    const error = service.addReservation({
      areaId: 'a1',
      residentId: 'r2',
      date: '2026-08-25',
      time: '19:00',
      durationHours: 2
    });

    expect(error).toContain('mesmo horario');
  });

  it('impede reserva no passado', () => {
    const error = service.addReservation({
      areaId: 'a1',
      residentId: 'r1',
      date: '2000-01-01',
      time: '10:00',
      durationHours: 2
    });

    expect(error).toContain('passado');
  });

  it('calcula despesas do mes com base nos dados', () => {
    expect(service.monthlyExpensesTotal()).toBeGreaterThan(0);
    expect(service.pendingExpenses().length).toBeGreaterThan(0);
  });
});
