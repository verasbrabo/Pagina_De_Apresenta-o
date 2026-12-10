import { DOCUMENT } from '@angular/common';
import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { marked } from 'marked';

@Component({
  selector: 'app-destaque',
  template: `<div class="destaque-markdown" [innerHTML]="conteudo()"></div>`,
  styleUrl: './destaque.css',
  // O HTML do Markdown é inserido em tempo de execução. O prefixo limita os estilos à seção.
  encapsulation: ViewEncapsulation.None,
})
export class Destaque {
  protected readonly conteudo = signal('Carregando projeto…');

  constructor() {
    const base = inject(DOCUMENT).baseURI;
    const arquivo = new URL('projeto-destaque/conteudo.md', base);
    void this.carregar(arquivo);
  }

  private async carregar(arquivo: URL) {
    try {
      const resposta = await fetch(arquivo);
      if (!resposta.ok) throw new Error('Markdown indisponível');
      const texto = await resposta.text();
      const renderizado = await marked.parse(texto, {
        walkTokens(token) {
          if (token.type === 'image' && 'href' in token && typeof token.href === 'string') {
            token.href = new URL(token.href, arquivo).href;
          }
        },
      });
      this.conteudo.set(renderizado);
    } catch {
      this.conteudo.set('A descrição do projeto está indisponível.');
    }
  }
}
