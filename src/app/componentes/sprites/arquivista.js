import { poligonoEmPixels } from '../poligono.js';

// Arquivista Matricial. A impressora frontal fica entre duas esteiras largas.
export function desenharArquivista(bloco, quadro) {
  const face = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);

  // Elos e cubos da esteira destacam a base mesmo no quadrado pequeno.
  face('sombra', 0,24, 4,19, 10,19, 13,24, 13,30, 10,32, 3,32, 0,29);
  face('sombra', 19,24, 22,19, 28,19, 32,24, 32,29, 29,32, 22,32, 19,30);
  face('ferro', 1,25, 4,21, 9,21, 11,25, 11,29, 9,31, 3,31, 1,28);
  face('ferro', 21,25, 23,21, 28,21, 31,25, 31,28, 29,31, 23,31, 21,29);
  for (const x of [2, 24]) {
    bloco('sombra', x, 25, 6, 4);
    bloco('azul', x + 1, 26, 2, 2);
    bloco('azul', x + 4, 26, 2, 2);
    bloco('cobre', x + 1, 30, 5, 1);
  }

  // A carcaça chanfrada tem tampa azul, visor estreito e luz de impressão.
  face('sombra', 3,21, 3,12, 6,7, 9,4, 24,4, 29,8, 31,18, 27,23, 7,23);
  face('azul', 4,13, 7,8, 10,5, 23,5, 28,9, 29,14, 25,18, 7,18);
  face('luz', 6,12, 10,6, 23,6, 25,8, 12,8, 9,12);
  face('ferro', 5,14, 10,12, 26,12, 29,15, 27,21, 7,22, 5,19);
  face('cobre', 6,14, 10,13, 10,18, 6,19);
  bloco('laranja', 7, 14, 2, 1);
  bloco('sombra', 12, 9, 10, 2);
  bloco('luz', 13, 9, 8, 1);
  bloco(quadro % 4 < 2 ? 'laranja' : 'cobre', 25, 14, 2, 2);
  bloco('sombra', 10, 16, 14, 4);
  bloco('azul', 11, 16, 12, 1);

  // A folha avança em seis passos. Os furos e as linhas deslizam com o papel.
  const avanco = quadro % 6;
  const ponta = 25 + avanco;
  face('ferro', 10,18, 22,18, 21,ponta+1, 9,ponta+1);
  face('papel', 11,18, 22,18, 20,ponta, 9,ponta);
  for (let y = 20 + avanco % 3; y < ponta; y += 3) {
    const x = y > 24 ? 10 : 11;
    bloco('ferro', x, y, 1, 1);
    bloco('ferro', x + 9, y, 1, 1);
    bloco('azul', x + 2, y, 5, 1);
  }
}
