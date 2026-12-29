import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navegacion } from './componentes/navegacion';

@Component({
  selector: 'app-root',
  imports: [Navegacion, RouterOutlet],
  template: `
    <app-navegacion />
    <main class="container"><router-outlet /></main>
    <footer class="site-footer"><div class="container"><p>© 2026 SICRA</p></div></footer>`
})
export class App {}
