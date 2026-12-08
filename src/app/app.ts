import { Component } from '@angular/core';
import { Seletor } from './componentes/seletor';

@Component({
  selector: 'app-root',
  imports: [Seletor],
  template: `
    <div class="tunel" aria-hidden="true">
      <div class="tunel-arco" style="--escala: .42; --opacidade: .38"></div>
      <div class="tunel-arco" style="--escala: .57; --opacidade: .5"></div>
      <div class="tunel-arco" style="--escala: .75; --opacidade: .7"></div>
      <div class="tunel-arco" style="--escala: .98; --opacidade: .86"></div>
      <div class="tunel-arco" style="--escala: 1.24; --opacidade: 1"></div>
    </div>
    <main>
      <header>Cauã / Portfólio</header>
      <div class="intro"><h1>Seleção de fases</h1></div>
      <app-seletor />
    </main>
  `,
})
export class App {}
