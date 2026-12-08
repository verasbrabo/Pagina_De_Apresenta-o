import { poligonoEmPixels } from '../poligono.js';

// Retrato do Cauã. O rosto ocupa o centro e o traje mantém as cores do seletor.
export function desenharCaua(bloco, quadro) {
  const forma = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);

  // Gola e ombreiras de um traje azul com um pequeno emblema de cobre.
  forma('sombra', 0,32, 1,28, 6,25, 11,24, 12,21, 21,21, 23,25, 28,26, 31,29, 32,32);
  forma('ferro', 1,32, 3,28, 9,25, 14,25, 19,26, 22,25, 28,27, 31,32);
  forma('azul', 1,32, 4,28, 9,26, 13,28, 11,32);
  forma('azul', 22,26, 28,28, 31,32, 25,32);
  forma('luz', 3,30, 5,28, 9,27, 10,28, 6,30);
  forma('sombra', 10,25, 14,24, 21,24, 23,27, 20,30, 14,30);
  forma('peleSombra', 12,22, 21,22, 21,26, 18,28, 15,28, 12,26);
  bloco(quadro % 6 < 3 ? 'laranja' : 'brilho', 23, 29, 3, 2);
  bloco('cobre', 22, 30, 1, 2);

  // Cabelo escuro com volume no topo. A faixa lateral acompanha o rosto.
  forma('sombra', 6,15, 5,10, 6,6, 9,3, 13,2, 16,0, 22,1, 26,3, 28,7, 28,14, 27,19, 24,24, 21,27, 13,27, 9,23, 7,20);
  forma('cabelo', 6,13, 6,8, 8,5, 12,4, 16,1, 22,1, 26,3, 27,7, 26,13);
  forma('cabeloLuz', 7,8, 9,6, 13,5, 16,2, 21,2, 23,3, 18,4, 14,6, 10,7);
  forma('cabelo', 20,3, 25,4, 27,7, 26,10, 24,7, 22,6);

  // Tom de pele iluminado à direita, com sombra na mandíbula e no nariz.
  forma('peleSombra', 7,14, 8,10, 12,8, 16,6, 21,6, 24,8, 26,11, 26,15, 27,16, 26,20, 23,24, 20,26, 15,26, 11,24, 8,21);
  forma('pele', 9,14, 9,11, 13,9, 17,7, 21,7, 24,9, 25,12, 25,19, 22,24, 19,25, 14,25, 11,23, 9,19);
  forma('peleLuz', 14,10, 17,8, 21,8, 23,10, 23,12, 19,12, 17,14, 15,12);
  forma('peleLuz', 21,17, 24,16, 24,19, 22,21, 20,21);
  bloco('peleSombra', 16, 15, 1, 3);
  bloco('peleLuz', 17, 16, 2, 2);
  bloco('peleSombra', 17, 18, 3, 1);

  // Sobrancelhas marcadas, piscada curta, bigode e barba rala no queixo.
  bloco('cabelo', 10, 13, 4, 1);
  bloco('cabelo', 20, 12, 4, 1);
  if (quadro === 9) {
    bloco('cabelo', 11, 15, 3, 1);
    bloco('cabelo', 20, 14, 3, 1);
  } else {
    bloco('papel', 11, 14, 4, 2);
    bloco('papel', 20, 13, 4, 2);
    bloco('cabelo', 12, 14, 2, 2);
    bloco('cabelo', 21, 13, 2, 2);
  }
  bloco('barba', 12, 20, 4, 1);
  bloco('barba', 19, 19, 3, 1);
  bloco('barba', 20, 20, 3, 1);
  bloco('peleSombra', 14, 21, 7, 1);
  bloco('peleLuz', 15, 22, 5, 1);
  forma('barba', 11,23, 14,25, 19,25, 22,23, 22,25, 19,27, 15,27, 12,25);
}
