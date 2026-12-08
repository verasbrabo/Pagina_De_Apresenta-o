import { Component, ElementRef, afterRenderEffect, input, viewChild } from '@angular/core';
import { animar } from './animacao';
import { desenharCarga } from './sprites/carga.js';
import { desenharDiagnostico } from './sprites/diagnostico.js';
import { desenharRadar } from './sprites/radar.js';
import { desenharSinal } from './sprites/sinal.js';

// O mapa associa cada canto ao seu sprite decorativo.
export const desenhosDosCantos = new Map([
  [0, desenharSinal], [3, desenharRadar], [8, desenharDiagnostico], [11, desenharCarga],
]);

@Component({
  selector: 'div[app-canto]',
  template: '<canvas #canvas width="32" height="32"></canvas>',
})
export class Canto {
  readonly indice = input.required<number>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    afterRenderEffect((limpar) => {
      const desenho = desenhosDosCantos.get(this.indice());
      const contexto = this.canvas().nativeElement.getContext('2d');
      if (!desenho || !contexto) return;
      limpar(animar((quadro) => {
        contexto.clearRect(0, 0, 32, 32);
        desenho(contexto, quadro);
      }, 180));
    });
  }
}
