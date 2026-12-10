import { Component, ElementRef, output, signal, viewChildren } from '@angular/core';
import { conteudoDasFases, Fase } from '../../conteudo';
import { Canto, desenhosDosCantos } from '../canto';
import { Previa } from '../previa';
import { Retrato } from '../retrato';

const posicoes = [
  [1, 1], [1, 2], [1, 3], [1, 4],
  [2, 1], [2, 4], [3, 1], [3, 4],
  [4, 1], [4, 2], [4, 3], [4, 4],
].map(([linha, coluna], indice) => ({ linha, coluna, indice, area: linha + ' / ' + coluna }));

const direcoes = new Map([
  ['ArrowUp', [-1, 0]], ['ArrowDown', [1, 0]], ['ArrowLeft', [0, -1]], ['ArrowRight', [0, 1]],
]);

@Component({
  selector: 'app-seletor',
  imports: [Canto, Previa, Retrato],
  templateUrl: './seletor.html',
})
export class Seletor {
  readonly faseEscolhida = output<Fase>();
  protected readonly cantos = posicoes.filter(p => desenhosDosCantos.has(p.indice));
  protected readonly fases = posicoes.flatMap(p => {
    const fase = conteudoDasFases.get(p.indice);
    return fase ? [{ ...p, fase }] : [];
  });
  protected readonly faseAtiva = signal(this.fases[0].fase);
  private readonly botoes = viewChildren<ElementRef<HTMLButtonElement>>('botao');

  protected selecionar(fase: Fase) {
    this.faseAtiva.set(fase);
  }

  protected abrir(fase: Fase) {
    this.selecionar(fase);
    this.faseEscolhida.emit(fase);
  }

  focarFase(fase: Fase) {
    const indice = this.fases.findIndex(item => item.fase === fase);
    this.botoes()[indice]?.nativeElement.focus();
  }

  protected apontar(evento: PointerEvent, fase: Fase) {
    if (evento.pointerType === 'mouse') this.selecionar(fase);
  }

  protected navegar(evento: KeyboardEvent, origem: { linha: number; coluna: number }) {
    const direcao = direcoes.get(evento.key);
    if (!direcao || evento.altKey || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    const [deltaLinha, deltaColuna] = direcao;
    // Pula os quadrados decorativos e o monitor ao procurar o próximo botão.
    for (let passo = 1; passo < 4; passo++) {
      const destino = this.fases.findIndex(fase =>
        fase.linha === origem.linha + deltaLinha * passo &&
        fase.coluna === origem.coluna + deltaColuna * passo);
      if (destino >= 0) {
        this.botoes()[destino].nativeElement.focus();
        this.selecionar(this.fases[destino].fase);
        return;
      }
    }
  }
}
