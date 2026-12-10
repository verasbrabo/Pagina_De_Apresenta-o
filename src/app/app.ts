import { Location } from '@angular/common';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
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
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private faseDaRota: Fase | null = null;
  private readonly seletor = viewChild.required<Seletor>('seletor');
  private readonly secao = viewChild<Secao>('secao');
  private readonly tituloMapa = viewChild.required<ElementRef<HTMLHeadingElement>>('tituloMapa');

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(evento => {
      if (evento instanceof NavigationEnd) this.atualizarRota();
    });
  }

  protected abrirSecao(fase: Fase) {
    if (this.exibirAbertura()) return;
    void this.router.navigate(['/secao', fase.rota], {
      info: 'mapa',
      state: { veioDoMapa: true },
    });
  }

  // A rota decide a seção. Voltar durante a vinheta cancela a transição.
  private atualizarRota() {
    const anterior = this.faseDaRota;
    const fase = (this.router.routerState.snapshot.root.firstChild?.data['fase'] as Fase | undefined) ?? null;
    this.faseDaRota = fase;

    if (!fase) {
      this.secaoAberta.set(null);
      if (anterior) {
        this.exibirAbertura.set(false);
        requestAnimationFrame(() => this.seletor().focarFase(anterior));
      }
      return;
    }

    if (this.router.currentNavigation()?.extras.info === 'mapa') {
      this.exibirAbertura.set(true);
    } else if (!this.exibirAbertura()) {
      this.mostrarSecao(fase);
    }
  }

  protected fecharAbertura(pulada: boolean) {
    this.exibirAbertura.set(false);
    if (this.faseDaRota) {
      this.mostrarSecao(this.faseDaRota);
    } else if (pulada) {
      requestAnimationFrame(() => this.tituloMapa().nativeElement.focus());
    }
  }

  private mostrarSecao(fase: Fase) {
    this.secaoAberta.set(fase);
    requestAnimationFrame(() => this.secao()?.focarTitulo());
  }

  protected voltarAoMapa() {
    const estado = this.location.getState() as { veioDoMapa?: boolean } | null;
    if (estado?.veioDoMapa === true) {
      this.location.back();
    } else {
      void this.router.navigateByUrl('/', { replaceUrl: true });
    }
  }
}
