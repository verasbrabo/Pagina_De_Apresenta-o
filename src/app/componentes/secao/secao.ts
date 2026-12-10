import { Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Fase } from '../../conteudo';

@Component({
  selector: 'app-secao',
  template: `
    <section class="console" aria-labelledby="titulo-secao">
      <h2 #titulo id="titulo-secao" tabindex="-1">{{ fase().secao }}</h2>
      <button type="button" (click)="voltar.emit()">Voltar ao mapa</button>
    </section>
  `,
  styles: `
    .console {
      margin-inline: auto;
      padding: clamp(1.5rem, 6vw, 3rem);
      text-align: center;
    }
    h2 { margin: 0 0 1.5rem; color: #ffe1a2; }
    button {
      padding: .65rem 1rem;
      border: 1px solid #8c9eb6;
      background: #15243a;
      color: #e4efff;
      font: inherit;
      cursor: pointer;
    }
    button:focus-visible { outline: 2px solid #ffa969; outline-offset: 3px; }
  `,
})
export class Secao {
  readonly fase = input.required<Fase>();
  readonly voltar = output<void>();
  private readonly titulo = viewChild.required<ElementRef<HTMLHeadingElement>>('titulo');

  focarTitulo() {
    this.titulo().nativeElement.focus();
  }
}
