import { Component, DestroyRef, ElementRef, afterNextRender, inject, output, viewChild } from '@angular/core';

// Letras de uma fonte pixelada de 5 × 7, acrescentando o acento acima do U.
const glifos: Record<string, number[]> = {
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  C: [15, 16, 16, 16, 16, 16, 15],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  I: [31, 4, 4, 4, 4, 4, 31],
  L: [16, 16, 16, 16, 16, 16, 31],
  N: [17, 25, 25, 21, 19, 19, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
};

function desenharLinha(ctx: CanvasRenderingContext2D, texto: string, y: number, escala: number) {
  const inicio = Math.floor((ctx.canvas.width - (texto.length * 6 - 1) * escala) / 2);
  const pixels: [number, number][] = [];
  for (const [indice, caractere] of [...texto].entries()) {
    const x = inicio + indice * 6 * escala;
    const matriz = glifos[caractere === 'Ú' ? 'U' : caractere] ?? [];
    matriz.forEach((linha, i) => {
      for (let coluna = 0; coluna < 5; coluna++) {
        if (linha & (16 >> coluna)) pixels.push([x + coluna * escala, y + i * escala]);
      }
    });
    if (caractere === 'Ú') pixels.push([x + 2 * escala, y - 2 * escala], [x + 3 * escala, y - 3 * escala]);
  }

  ctx.fillStyle = '#48293a';
  for (const [x, linha] of pixels) ctx.fillRect(x + 1, linha + 2, escala, escala);
  ctx.fillStyle = '#a45d3d';
  for (const [x, linha] of pixels) ctx.fillRect(x, linha + 1, escala, escala);
  for (const [x, linha] of pixels) {
    ctx.fillStyle = linha < y + 3 * escala ? '#ffe1a2' : '#ffa969';
    ctx.fillRect(x, linha, escala, escala);
  }
}

@Component({
  selector: 'app-abertura',
  template: `
    <section class="abertura" aria-labelledby="titulo-abertura">
      <div class="placa">
        <h1 id="titulo-abertura"><span class="somente-leitura">Oito Núcleos de Cobre</span>
          <canvas #titulo width="160" height="43" aria-hidden="true"></canvas>
        </h1>
        <p>Portfólio de Cauã</p>
        <div class="nucleos" aria-hidden="true">
          @for (nucleo of nucleos; track nucleo) {
            <span [style.--ordem]="nucleo"></span>
          }
        </div>
        <button type="button" (click)="encerrar(true)">Pular abertura</button>
      </div>
    </section>
  `,
  styleUrl: './abertura.css',
})
export class Abertura {
  readonly encerrada = output<boolean>();
  protected readonly nucleos = [0, 1, 2, 3, 4, 5, 6, 7];
  private readonly titulo = viewChild.required<ElementRef<HTMLCanvasElement>>('titulo');
  private readonly destruir = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const contexto = this.titulo().nativeElement.getContext('2d');
      if (contexto) {
        desenharLinha(contexto, 'OITO NÚCLEOS', 8, 2);
        desenharLinha(contexto, 'DE COBRE', 27, 2);
      }
      const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const timer = setTimeout(() => this.encerrar(false), reduzir ? 500 : 2200);
      this.destruir.onDestroy(() => clearTimeout(timer));
    });
  }

  protected encerrar(pulada: boolean) {
    this.encerrada.emit(pulada);
  }
}
