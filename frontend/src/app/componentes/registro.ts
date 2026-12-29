import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CATEGORIAS, ESTADOS, RescateService, URGENCIAS } from '../servicios/rescate';

@Component({
  selector: 'app-registro',
  imports: [FormsModule],
  template: `
    <h2>Reportar un animal rescatado</h2>
    <p>Los campos marcados con * son obligatorios.</p>
    <article class="card"><div class="card-body">
      <form #f="ngForm" (ngSubmit)="guardar(f)">
        <div class="form-group">
          <label class="form-label" for="titulo">Título del caso *</label>
          <input class="form-control" id="titulo" name="titulo" ngModel required maxlength="80">
        </div>
        <div class="form-group">
          <label class="form-label" for="descripcion">Descripción *</label>
          <textarea class="form-control" id="descripcion" name="descripcion" ngModel required maxlength="500" rows="4"></textarea>
        </div>
        <div class="grid-2">
          @for (s of selectores; track s.nombre) {
            <div class="form-group">
              <label class="form-label" [for]="s.nombre">{{ s.etiqueta }} *</label>
              <select class="form-control" [id]="s.nombre" [name]="s.nombre" ngModel required>
                <option value="">Selecciona</option>
                @for (o of s.opciones; track o) { <option [value]="o">{{ o }}</option> }
              </select>
            </div>
          }
        </div>
        <div class="form-group">
          <label class="form-label" for="ubicacion">Ubicación</label>
          <input class="form-control" id="ubicacion" name="ubicacion" ngModel maxlength="120">
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" [disabled]="f.invalid || enviando()">{{ enviando() ? 'Guardando…' : 'Guardar caso' }}</button>
        </div>
      </form>
      @if (mensaje()) { <p class="aviso" [class.aviso-ok]="!fallo()" [class.aviso-error]="fallo()" role="status">{{ mensaje() }}</p> }
    </div></article>`
})
export class Registro {
  private api = inject(RescateService);
  enviando = signal(false);
  mensaje = signal('');
  fallo = signal(false);
  selectores = [
    { nombre: 'categoria', etiqueta: 'Categoría', opciones: CATEGORIAS },
    { nombre: 'urgencia', etiqueta: 'Urgencia', opciones: URGENCIAS },
    { nombre: 'estado', etiqueta: 'Estado', opciones: ESTADOS }
  ];

  guardar(f: NgForm) {
    this.enviando.set(true);
    this.api.crear(f.value).subscribe({
      next: () => {
        f.resetForm({ categoria: '', urgencia: '', estado: '' });
        this.fin('Caso guardado.', false);
      },
      error: () => this.fin('No se pudo guardar. Revisa los datos e inténtalo otra vez.', true)
    });
  }

  private fin(texto: string, fallo: boolean) {
    this.mensaje.set(texto);
    this.fallo.set(fallo);
    this.enviando.set(false);
  }
}
