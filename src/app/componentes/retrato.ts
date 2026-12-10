import { Directive, ElementRef, afterRenderEffect, inject, input } from '@angular/core';
import { Fase } from '../conteudo';
import { desenharChefe } from './icones.js';

// Cada botão mostra o primeiro quadro do chefe.
@Directive({ selector: 'canvas[appRetrato]' })
export class Retrato {
  readonly fase = input.required<Pick<Fase, 'arte' | 'retratoAproximado'>>({ alias: 'appRetrato' });
  private readonly canvas = inject<ElementRef<HTMLCanvasElement>>(ElementRef);

  constructor() {
    afterRenderEffect(() => desenharChefe(this.canvas.nativeElement, this.fase(), 0, true));
  }
}
