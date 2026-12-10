import { Component, ElementRef, output, viewChildren } from '@angular/core';
import { conteudoDasFases } from '../../conteudo';
import { Destaque } from '../destaque/destaque';
import { Projetos } from '../projetos/projetos';

function ordemNaPagina(rota: string) {
  const posicao = ['sobre-mim', 'destaque', 'projetos'].indexOf(rota);
  return posicao < 0 ? 3 : posicao;
}

@Component({
  selector: 'app-secoes',
  imports: [Destaque, Projetos],
  templateUrl: './secoes.html',
  styleUrl: './secoes.css',
})
export class Secoes {
  readonly voltar = output<void>();
  protected readonly fases = Array.from(conteudoDasFases.values()).sort(
    (a, b) => ordemNaPagina(a.rota) - ordemNaPagina(b.rota),
  );
  // Troque pelo nome completo quando quiser.
  protected readonly nomeCompleto = 'Cauã';
  private readonly destinos = viewChildren<ElementRef<HTMLElement>>('destino');

  mostrar(rota: string) {
    const titulo = this.destinos().find(item => item.nativeElement.dataset['rota'] === rota)?.nativeElement;
    titulo?.focus({ preventScroll: true });
    titulo?.closest('section')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
}
