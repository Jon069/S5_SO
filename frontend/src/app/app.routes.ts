import { Routes } from '@angular/router';
import { Dashboard } from './componentes/dashboard';
import { Listado } from './componentes/listado';
import { Registro } from './componentes/registro';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'registro', component: Registro },
  { path: 'casos', component: Listado },
  { path: '**', redirectTo: '' }
];
