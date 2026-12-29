import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ESTADOS, Rescate, RescateService } from '../servicios/rescate';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe],
  template: `
    <section class="hero">
      <h2>Bienvenido al refugio</h2>
      <p>Reporta animales en peligro y sigue cada caso hasta su adopción.</p>
      <div class="row">
        <a class="btn btn-primary" routerLink="/registro">Reportar un animal</a>
        <a class="btn btn-secondary" routerLink="/casos">Ver casos registrados</a>
      </div>
    </section>

    <section>
      <h2>Resumen del refugio</h2>
      @if (cargando()) { <p class="aviso" role="status">Cargando datos. El servidor puede tardar hasta un minuto.</p> }
      @else if (error()) { <p class="aviso aviso-error" role="alert">No se pudo conectar con el servidor. Recarga la página.</p> }
      @else {
        <div class="grid-cards">
          @for (r of resumen(); track r.estado) {
            <article class="card stat-card"><div class="card-body">
              <h3 class="card-title">{{ r.estado }}</h3>
              <p class="card-text"><strong>{{ r.total }}</strong> casos</p>
            </div></article>
          }
        </div>
      }
    </section>

    @if (casos().length) {
      <section>
        <h2>Actividad reciente</h2>
        <ul class="activity-list">
          @for (c of casos().slice(0, 3); track c.id) {
            <li>{{ c.createdAt | date: 'dd/MM/yyyy' }}: {{ c.titulo }} ({{ c.categoria }}, urgencia {{ c.urgencia }})</li>
          }
        </ul>
      </section>
    }`
})
export class Dashboard {
  casos = signal<Rescate[]>([]);
  cargando = signal(true);
  error = signal(false);
  resumen = computed(() => ESTADOS.map((estado) => ({ estado, total: this.casos().filter((c) => c.estado === estado).length })));

  constructor() {
    inject(RescateService).listar().subscribe({
      next: (datos) => { this.casos.set(datos); this.cargando.set(false); },
      error: () => { this.error.set(true); this.cargando.set(false); }
    });
  }
}
