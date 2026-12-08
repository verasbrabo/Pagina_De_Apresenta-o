import { Component, ElementRef, afterRenderEffect, input, viewChild } from '@angular/core';
import { Fase } from '../conteudo';
import { animar } from './animacao';
import { desenharChefe } from './icones.js';

@Component({ selector: 'figure[app-previa]', templateUrl: './previa.html' })
export class Previa {
  readonly fase = input.required<Fase>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    // A troca de fase cancela o ciclo anterior e desenha o novo chefe.
    afterRenderEffect((limpar) => {
      const fase = this.fase();
      const canvas = this.canvas().nativeElement;
      limpar(animar((quadro) => desenharChefe(canvas, fase, quadro % 12), 200));
    });
  }
}
