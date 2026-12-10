import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { Abertura } from './componentes/abertura/abertura';
import { Secao } from './componentes/secao/secao';
import { Fase } from './conteudo';
import { Seletor } from './componentes/seletor/seletor';

@Component({
  selector: 'app-root',
  imports: [Abertura, Seletor, Secao],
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
      <div [hidden]="secaoAberta() !== null">
        <div class="intro"><h1 #tituloMapa tabindex="-1">Seleção de fases</h1></div>
        <app-seletor #seletor (faseEscolhida)="abrirSecao($event)" />
      </div>
      @if (secaoAberta(); as fase) {
        <app-secao #secao [fase]="fase" (voltar)="voltarAoMapa()" />
      }
    </main>
  `,
})
export class App {
  protected readonly exibirAbertura = signal(true);
  protected readonly secaoAberta = signal<Fase | null>(null);
  private fasePendente: Fase | null = null;
  private readonly seletor = viewChild.required<Seletor>('seletor');
  private readonly secao = viewChild<Secao>('secao');
  private readonly tituloMapa = viewChild.required<ElementRef<HTMLHeadingElement>>('tituloMapa');

  // A mesma vinheta é usada na entrada e entre o mapa e uma seção.
  protected abrirSecao(fase: Fase) {
    if (this.exibirAbertura()) return;
    this.fasePendente = fase;
    this.exibirAbertura.set(true);
  }

  protected fecharAbertura(pulada: boolean) {
    const fase = this.fasePendente;
    this.fasePendente = null;
    this.exibirAbertura.set(false);
    if (fase) {
      this.secaoAberta.set(fase);
      requestAnimationFrame(() => this.secao()?.focarTitulo());
    } else if (pulada) {
      requestAnimationFrame(() => this.tituloMapa().nativeElement.focus());
    }
  }

  protected voltarAoMapa() {
    const fase = this.secaoAberta();
    this.secaoAberta.set(null);
    if (fase) requestAnimationFrame(() => this.seletor().focarFase(fase));
  }
}
