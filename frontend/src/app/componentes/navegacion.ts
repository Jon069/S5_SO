import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navegacion',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="container header-inner">
        <div class="brand">
          <img src="logo.png" alt="Logo de SICRA" width="56" height="56">
          <div><h1>SICRA</h1><p>Sistema de Control de Rescate y Adopción Animal</p></div>
        </div>
        <nav aria-label="Menú principal">
          <ul class="nav-list">
            <li><a routerLink="/" routerLinkActive [routerLinkActiveOptions]="{ exact: true }" ariaCurrentWhenActive="page">Inicio</a></li>
            <li><a routerLink="/registro" routerLinkActive ariaCurrentWhenActive="page">Reportar rescate</a></li>
            <li><a routerLink="/casos" routerLinkActive ariaCurrentWhenActive="page">Casos registrados</a></li>
          </ul>
        </nav>
      </div>
    </header>`
})
export class Navegacion {}
