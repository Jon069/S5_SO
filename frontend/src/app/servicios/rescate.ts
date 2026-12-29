import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URL } from '../config';

export const CATEGORIAS = ['Perro', 'Gato', 'Silvestre'];
export const URGENCIAS = ['Alta', 'Media', 'Baja'];
export const ESTADOS = ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'];

export interface Rescate {
  id?: string;
  titulo: string;
  descripcion: string;
  categoria: string;
  urgencia: string;
  estado: string;
  ubicacion?: string;
  createdAt?: string;
}

// Servicio: concentra las peticiones HTTP asíncronas a la API REST
@Injectable({ providedIn: 'root' })
export class RescateService {
  private http = inject(HttpClient);

  listar() { return this.http.get<Rescate[]>(API_URL); }
  crear(caso: Rescate) { return this.http.post<Rescate>(API_URL, caso); }
  actualizar(id: string, cambios: Partial<Rescate>) {
    return this.http.put<Rescate>(`${API_URL}/${encodeURIComponent(id)}`, cambios);
  }
  eliminar(id: string) { return this.http.delete(`${API_URL}/${encodeURIComponent(id)}`); }
}
