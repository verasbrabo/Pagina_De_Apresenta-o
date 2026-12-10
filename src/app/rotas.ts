import { Routes } from '@angular/router';
import { conteudoDasFases } from './conteudo';

// O mapa permanece montado no App para preservar a seleção ao voltar.
export const rotas: Routes = [
  { path: '', pathMatch: 'full', children: [] },
  ...Array.from(conteudoDasFases.values(), fase => ({
    path: 'secao/' + fase.rota,
    data: { fase },
    children: [],
  })),
  { path: '**', redirectTo: '' },
];
