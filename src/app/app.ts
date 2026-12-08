import { Component } from '@angular/core';
import { Seletor } from './componentes/seletor';

@Component({
  selector: 'app-root',
  imports: [Seletor],
  template: `
    <main>
      <header>Cauã / Portfólio</header>
      <div class="intro"><h1>Seleção de fases</h1></div>
      <app-seletor />
    </main>
  `,
})
export class App {}
