import { Component } from '@angular/core';

// A seção é a área fixa de navegação. Apenas o painel interno se move com o mouse.
@Component({
  selector: 'section[appMoldura]',
  template: '<div class="painel"><ng-content /></div>',
  styleUrl: './moldura.css',
  host: {
    '(pointermove)': 'inclinar($event)',
    '(pointerleave)': 'restaurar($event)',
    '(pointercancel)': 'restaurar($event)',
  },
})
export class Moldura {
  private readonly movimento = matchMedia('(prefers-reduced-motion: no-preference)');

  protected inclinar(evento: PointerEvent) {
    if (evento.pointerType !== 'mouse' || !this.movimento.matches) return;
    const secao = evento.currentTarget as HTMLElement;
    secao.classList.add('com-mouse');
    const { left, top, width, height } = secao.getBoundingClientRect();
    const x = 2 * (evento.clientX - left) / width - 1;
    const y = 2 * (evento.clientY - top) / height - 1;
    // Evita distorcer as linhas de texto nas seções longas, como o estudo do Apollo.
    const limite = Math.min(1, 700 / height);
    secao.style.setProperty('--giro-x', (-y * limite * 0.7).toFixed(2) + 'deg');
    secao.style.setProperty('--giro-y', (x * limite).toFixed(2) + 'deg');
  }

  protected restaurar(evento: PointerEvent) {
    const secao = evento.currentTarget as HTMLElement;
    secao.classList.remove('com-mouse');
    secao.style.removeProperty('--giro-x');
    secao.style.removeProperty('--giro-y');
  }
}
