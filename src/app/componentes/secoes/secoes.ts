import { Component, ElementRef, output, viewChildren } from '@angular/core';
import { conteudoDasFases } from '../../conteudo';
import { perfil, habilidades, trajetoria, experimentos } from '../../perfil';
import { Destaque } from '../destaque/destaque';
import { Contato } from '../contato/contato';
import { Moldura } from '../moldura/moldura';
import { Projetos } from '../projetos/projetos';

function ordemNaPagina(rota: string) {
  const posicao = ['sobre-mim', 'destaque', 'projetos'].indexOf(rota);
  return posicao < 0 ? 3 : posicao;
}

// Organiza as oito seções e move o foco para o destino indicado pelo seletor.
@Component({
  selector: 'app-secoes',
  imports: [Contato, Destaque, Moldura, Projetos],
  templateUrl: './secoes.html',
  styleUrl: './secoes.css',
})
export class Secoes {
  readonly voltar = output<void>();
  protected readonly fases = Array.from(conteudoDasFases.values()).sort(
    (a, b) => ordemNaPagina(a.rota) - ordemNaPagina(b.rota),
  );
  protected readonly perfil = perfil;
  protected readonly habilidades = habilidades;
  protected readonly trajetoria = trajetoria;
  protected readonly experimentos = experimentos;
  private readonly destinos = viewChildren<ElementRef<HTMLElement>>('destino');

  mostrar(rota: string) {
    const titulo = this.destinos().find(item => item.nativeElement.dataset['rota'] === rota)?.nativeElement;
    titulo?.focus({ preventScroll: true });
    titulo?.closest('section')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
}
