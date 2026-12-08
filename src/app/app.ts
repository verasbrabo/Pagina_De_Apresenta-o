import { Component } from '@angular/core';
import { Seletor } from './componentes/seletor';

@Component({
  selector: 'app-root',
  imports: [Seletor],
  template: `
    <div class="reator" aria-hidden="true">
      <div class="reator-lateral">
        <i class="reator-cano"></i>
        <i class="reator-camara"></i>
      </div>
      <div class="reator-lateral reator-lateral--direita">
        <i class="reator-cano"></i>
        <i class="reator-camara"></i>
      </div>
    </div>
    <main>
      <header>Cauã / Portfólio</header>
      <div class="intro"><h1>Seleção de fases</h1></div>
      <app-seletor />
    </main>
  `,
})
export class App {}
