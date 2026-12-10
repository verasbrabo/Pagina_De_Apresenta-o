import { Location } from '@angular/common';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { Abertura } from './componentes/abertura/abertura';
import { Secoes } from './componentes/secoes/secoes';
import { Fase } from './conteudo';
import { Seletor } from './componentes/seletor/seletor';

@Component({
  selector: 'app-root',
  imports: [Abertura, Seletor, Secoes],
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
      <div>
        <div class="intro"><h1 #tituloMapa tabindex="-1">Seleção de fases</h1></div>
        <app-seletor #seletor (faseEscolhida)="abrirSecao($event)" />
      </div>
      <app-secoes #secoes (voltar)="voltarAoMapa()" />
    </main>
  `,
})
export class App {
  protected readonly exibirAbertura = signal(true);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private faseDaRota: Fase | null = null;
  private readonly seletor = viewChild.required<Seletor>('seletor');
  private readonly secoes = viewChild.required<Secoes>('secoes');
  private readonly tituloMapa = viewChild.required<ElementRef<HTMLHeadingElement>>('tituloMapa');

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(evento => {
      if (evento instanceof NavigationEnd) this.atualizarRota();
    });
  }

  protected abrirSecao(fase: Fase) {
    if (this.exibirAbertura()) return;
    if (this.faseDaRota === fase) {
      this.exibirAbertura.set(true);
      return;
    }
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
      if (anterior) {
        this.exibirAbertura.set(false);
        requestAnimationFrame(() => {
          this.focarMapa();
          this.seletor().focarFase(anterior);
        });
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
      requestAnimationFrame(() => this.focarMapa());
    }
  }

  private mostrarSecao(fase: Fase) {
    requestAnimationFrame(() => {
      if (this.faseDaRota === fase) this.secoes().mostrar(fase.rota);
    });
  }

  private focarMapa() {
    this.tituloMapa().nativeElement.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  protected voltarAoMapa() {
    if (!this.faseDaRota) {
      this.focarMapa();
      return;
    }
    const estado = this.location.getState() as { veioDoMapa?: boolean } | null;
    if (estado?.veioDoMapa === true) {
      this.location.back();
    } else {
      void this.router.navigateByUrl('/', { replaceUrl: true });
    }
  }
}
