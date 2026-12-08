import { poligonoEmPixels } from '../poligono.js';

// Guardião de Cobre em vista frontal, com ombreiras largas e um reator no peito.
export function desenharGuardiao(bloco, quadro) {
  const face = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);

  // O contorno escuro separa as placas de blindagem do fundo do seletor.
  face('sombra', 0,32, 0,15, 3,9, 9,7, 10,3, 14,0, 19,0, 23,3, 24,7, 29,9, 32,15, 32,32);
  face('ferro', 2,32, 2,20, 9,14, 23,14, 30,20, 30,32);
  face('cobre', 1,24, 2,14, 6,10, 11,9, 13,14, 10,23, 6,27, 2,27);
  face('cobre', 31,24, 30,14, 26,10, 21,9, 19,14, 22,23, 26,27, 30,27);
  face('laranja', 2,17, 4,12, 10,10, 11,13, 8,17, 4,19);
  face('laranja', 30,17, 28,12, 22,10, 21,13, 24,17, 28,19);
  face('brilho', 3,15, 5,12, 9,11, 8,13, 5,15);
  face('brilho', 29,15, 27,12, 23,11, 24,13, 27,15);
  bloco('sombra', 3,20, 4,2);
  bloco('sombra', 25,20, 4,2);

  // Capacete com crista de cobre e uma única faixa de luz azul.
  face('cobre', 9,12, 11,5, 14,2, 19,2, 22,5, 23,12, 20,16, 12,16);
  face('laranja', 11,8, 13,4, 16,2, 19,3, 21,6, 17,5, 14,6);
  face('sombra', 10,9, 14,8, 19,8, 22,9, 21,12, 12,12);
  bloco('azul', 12,9, 8,2);
  bloco('luz', 13,9, 6,1);
  face('ferro', 12,12, 20,12, 19,15, 14,15);
  bloco('laranja', 15,13, 3,1);

  // O visor do reator repete a moldura de cobre e os quatro cantos do mapa.
  face('sombra', 7,24, 12,17, 20,17, 25,24, 23,32, 9,32);
  face('cobre', 9,24, 12,19, 20,19, 23,24, 21,31, 11,31);
  bloco('laranja', 11,20, 10,1);
  bloco('sombra', 11,21, 10,8);
  bloco('azul', 14,23, 4,4);
  bloco(quadro % 4 === 2 ? 'brilho' : 'luz', 15,24, 2,2);
  [[12,22],[18,22],[18,26],[12,26]].forEach(([x, y], indice) => {
    bloco(indice === quadro % 4 ? 'brilho' : 'cobre', x, y, 2, 2);
  });
  bloco('ferro', 2,28, 6,4);
  bloco('ferro', 24,28, 6,4);
  bloco('azul', 3,29, 4,1);
  bloco('azul', 25,29, 4,1);
}
