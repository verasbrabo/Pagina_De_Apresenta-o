import { poligonoEmPixels } from '../poligono.js';

// Desenho e animação do chefe piloto.
export function desenharPiloto(bloco, quadro) {
  // Capacete inclinado em três quartos, com viseira e o C na proteção lateral.
  const face = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);
  face('sombra', 0,32, 0,24, 5,20, 3,14, 4,8, 9,2, 19,0, 26,2, 31,9, 30,16, 32,20, 29,26, 32,30, 32,32);
  face('ferro', 0,25, 8,20, 21,21, 30,26, 32,32, 0,32);
  face('azul', 0,28, 6,25, 12,25, 18,32, 0,32);
  face('luz', 2,28, 6,25, 10,25, 12,27, 4,29);
  face('azul', 5,10, 9,5, 16,2, 24,3, 28,6, 30,10, 26,13, 21,11, 15,7, 11,8, 9,14, 7,19);
  face('luz', 8,8, 15,3, 23,3, 27,5, 17,5, 13,7, 10,12, 6,14);
  face('ferro', 13,9, 19,10, 24,14, 29,12, 30,17, 28,19, 31,21, 28,25, 20,26, 13,22);
  face('cobre', 9,11, 14,9, 17,11, 17,21, 14,24, 9,22, 7,17);
  face('laranja', 9,12, 14,10, 15,13, 15,21, 12,22, 9,20);
  bloco('sombra', 10,14, 4,1); bloco('sombra', 10,15, 1,4); bloco('sombra', 10,19, 4,1);
  face('sombra', 16,11, 23,14, 29,12, 28,17, 24,20, 19,18, 17,16);
  if (quadro !== 3) {
    face('luz', 18,13, 23,15, 28,13, 27,16, 24,18, 20,17);
    bloco('brilho', 24,15, 3,1);
  }
  face('azul', 16,22, 22,23, 29,21, 28,24, 23,26, 18,25);
  bloco('laranja', 23,28, 5,2);
}
