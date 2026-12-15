import { Component, ViewEncapsulation } from '@angular/core';
import { marked } from 'marked';
import texto from '../../../../public/projeto-destaque/conteudo.md';

// Inclui o texto no build para manter a posição das seções mesmo em acessos por link direto.
@Component({
  selector: 'app-destaque',
  template: '<article class="destaque-markdown" [innerHTML]="conteudo"></article>',
  styleUrl: './destaque.css',
  // O HTML gerado pelo Markdown recebe apenas regras com o prefixo da seção.
  encapsulation: ViewEncapsulation.None,
})
export class Destaque {
  protected readonly conteudo = marked.parse(texto, {
    async: false,
    walkTokens(token) {
      if (token.type === 'image' && 'href' in token && typeof token.href === 'string') {
        token.href = new URL(token.href, new URL('projeto-destaque/', document.baseURI)).href;
      }
    },
  });
}
