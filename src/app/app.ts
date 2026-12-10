import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { Abertura } from './componentes/abertura/abertura';
import { Seletor } from './componentes/seletor/seletor';

@Component({
  selector: 'app-root',
  imports: [Abertura, Seletor],
  template: `
    <div class="tunel" aria-hidden="true">
      <div class="tunel-arco" style="--escala: .42; --opacidade: .38"></div>
      <div class="tunel-arco" style="--escala: .57; --opacidade: .5"></div>
      <div class="tunel-arco" style="--escala: .75; --opacidade: .7"></div>
      <div class="tunel-arco" style="--escala: .98; --opacidade: .86"></div>
      <div class="tunel-arco" style="--escala: 1.24; --opacidade: 1"></div>
    </div>
    @if (exibirAbertura()) {
      <app-abertura (encerrada)="fecharAbertura($event)" />
    }
    <main [attr.inert]="exibirAbertura() ? '' : null">
      <header>Cauã / Portfólio</header>
      <div class="intro"><h1 #tituloMapa tabindex="-1">Seleção de fases</h1></div>
      <app-seletor />
    </main>
  `,
})
export class App {
  protected readonly exibirAbertura = signal(true);
  private readonly tituloMapa = viewChild.required<ElementRef<HTMLHeadingElement>>('tituloMapa');

  protected fecharAbertura(pulada: boolean) {
    this.exibirAbertura.set(false);
    if (pulada) requestAnimationFrame(() => this.tituloMapa().nativeElement.focus());
  }
}
