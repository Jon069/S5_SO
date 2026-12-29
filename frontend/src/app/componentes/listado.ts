import { Component, inject, signal } from '@angular/core';
import { ESTADOS, Rescate, RescateService } from '../servicios/rescate';

// Seguridad XSS: {{ }} escapa los textos y no se usa innerHTML
@Component({
  selector: 'app-listado',
  template: `
    <h2>Casos registrados</h2>
    @if (mensaje()) { <p class="aviso" role="status">{{ mensaje() }}</p> }
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th>Caso</th><th>Categoría</th><th>Urgencia</th><th>Ubicación</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          @for (c of casos(); track c.id) {
            <tr>
              <th scope="row" data-label="Caso"><span>{{ c.titulo }}<br><small>{{ c.descripcion }}</small></span></th>
              <td data-label="Categoría">{{ c.categoria }}</td>
              <td data-label="Urgencia"><span class="badge badge-{{ c.urgencia.toLowerCase() }}">{{ c.urgencia }}</span></td>
              <td data-label="Ubicación">{{ c.ubicacion || 'Sin dato' }}</td>
              <td data-label="Estado">
                <select #s class="form-control" aria-label="Cambiar estado" (change)="cambiar(c, s.value)">
                  @for (e of estados; track e) { <option [value]="e" [selected]="e === c.estado">{{ e }}</option> }
                </select>
              </td>
              <td data-label="Acciones"><button type="button" class="btn btn-danger" (click)="eliminar(c)">Eliminar</button></td>
            </tr>
          }
        </tbody>
      </table>
    </div>`
})
export class Listado {
  private api = inject(RescateService);
  casos = signal<Rescate[]>([]);
  mensaje = signal('Cargando casos. El servidor puede tardar hasta un minuto.');
  estados = ESTADOS;

  constructor() { this.cargar(); }

  cargar(aviso = '') {
    this.api.listar().subscribe({
      next: (datos) => {
        this.casos.set(datos);
        this.mensaje.set(aviso || (datos.length ? '' : 'Aún no hay casos. Registra el primero en "Reportar rescate".'));
      },
      error: () => this.mensaje.set('No se pudo conectar con el servidor. Recarga la página.')
    });
  }

  cambiar(c: Rescate, estado: string) {
    this.api.actualizar(c.id!, { estado }).subscribe({
      next: () => this.cargar('Estado actualizado.'),
      error: () => this.mensaje.set('No se pudo actualizar el estado. Recarga la página.')
    });
  }

  eliminar(c: Rescate) {
    if (!confirm(`¿Eliminar el caso "${c.titulo}"?`)) return;
    this.api.eliminar(c.id!).subscribe({
      next: () => this.cargar('Caso eliminado.'),
      error: () => this.mensaje.set('No se pudo eliminar. Inténtalo otra vez.')
    });
  }
}
