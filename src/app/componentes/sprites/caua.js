import { poligonoEmPixels } from '../poligono.js';

// Retrato ampliado do botão, com o rosto levemente voltado para a direita.
function desenharRetrato(bloco) {
  const forma = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);

  // Gola e ombreiras de um traje azul com um pequeno emblema de cobre.
  forma('sombra', 0,32, 1,28, 6,25, 11,24, 12,21, 21,21, 23,25, 28,26, 31,29, 32,32);
  forma('ferro', 1,32, 3,28, 9,25, 14,25, 19,26, 22,25, 28,27, 31,32);
  forma('azul', 1,32, 4,28, 9,26, 13,28, 11,32);
  forma('azul', 22,26, 28,28, 31,32, 25,32);
  forma('luz', 3,30, 5,28, 9,27, 10,28, 6,30);
  forma('sombra', 10,25, 14,24, 21,24, 23,27, 20,30, 14,30);
  forma('peleSombra', 12,22, 21,22, 21,26, 18,28, 15,28, 12,26);
  bloco('laranja', 23, 29, 3, 2);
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
  bloco('papel', 11, 14, 4, 2);
  bloco('papel', 20, 13, 4, 2);
  bloco('cabelo', 13, 14, 2, 2);
  bloco('cabelo', 22, 13, 1, 2);
  bloco('barba', 12, 20, 4, 1);
  bloco('barba', 19, 19, 3, 1);
  bloco('barba', 20, 20, 3, 1);
  bloco('peleSombra', 14, 21, 7, 1);
  bloco('peleLuz', 15, 22, 5, 1);
  forma('barba', 11,23, 14,25, 19,25, 22,23, 22,25, 19,27, 15,27, 12,25);
}

// A prévia usa um sprite inteiro. O botão mantém o rosto em primeiro plano.
export function desenharCaua(bloco, quadro, retrato) {
  if (retrato) {
    desenharRetrato(bloco);
    return;
  }

  const forma = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);
  const subida = [0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0][quadro % 12];
  const torso = (cor, ...pontos) => forma(cor,
    ...pontos.map((valor, indice) => indice % 2 === 0 ? valor : valor - subida)
  );
  const detalhe = (cor, x, y, largura, altura) =>
    bloco(cor, x, y - subida, largura, altura);

  // A bota traseira e o joelho dianteiro criam uma base larga para a pose.
  forma('sombra', 13,18, 19,20, 14,24, 11,28, 10,31, 0,31, 0,28, 4,27, 7,21);
  forma('ferro', 12,19, 17,20, 12,24, 9,28, 8,30, 2,30, 3,28, 6,28, 8,23);
  forma('azul', 8,23, 12,22, 11,25, 8,28, 5,29, 2,29, 4,28, 6,28);
  forma('sombra', 15,19, 23,18, 26,22, 24,26, 26,28, 30,29, 31,32, 20,32, 19,29, 18,26, 19,23);
  forma('azul', 17,20, 23,20, 25,22, 23,26, 24,29, 28,29, 29,31, 21,31, 20,28, 19,26, 21,23);
  forma('luz', 20,21, 23,21, 24,22, 23,24, 21,24, 22,22);
  forma('ferro', 20,26, 23,25, 25,29, 28,29, 29,31, 21,31);
  bloco('laranja', 22, 27, 2, 1);
  bloco('luz', 25, 29, 3, 1);

  // Torso assimétrico, ombreira de cobre e mão dianteira aberta.
  torso('sombra', 7,13, 12,10, 18,10, 22,13, 23,17, 25,17, 25,14, 28,12, 31,13, 32,16, 30,19, 25,21, 21,20, 17,23, 13,22, 11,20, 7,21, 4,18, 4,15);
  torso('ferro', 5,15, 9,13, 13,14, 14,18, 11,20, 8,20, 5,18);
  torso('azul', 6,15, 9,14, 11,15, 11,17, 8,19, 6,18);
  torso('cobre', 8,12, 12,11, 14,13, 12,16, 8,16, 6,14);
  torso('laranja', 8,12, 12,12, 11,14, 8,15, 7,14);
  torso('azul', 12,14, 16,11, 20,13, 22,17, 19,20, 16,22, 13,20);
  torso('luz', 14,14, 17,13, 19,14, 17,17, 14,17);
  detalhe('laranja', 15, 18, 5, 1);
  torso('azul', 18,15, 22,14, 23,17, 26,17, 27,19, 24,20, 21,19, 19,18);
  torso('luz', 21,15, 22,15, 23,17, 24,18, 22,18);
  torso('ferro', 25,15, 28,13, 30,13, 30,15, 31,16, 29,18, 26,18);
  detalhe('papel', 28, 13, 2, 1);
  detalhe('luz', 27, 15, 3, 1);

  // Rosto de perfil, cabelo penteado e barba reduzida a poucos pixels.
  torso('sombra', 10,8, 10,5, 12,3, 16,1, 20,1, 23,3, 24,7, 26,9, 24,10, 23,13, 20,14, 16,13, 13,11);
  torso('peleSombra', 13,7, 18,4, 21,4, 23,6, 23,8, 25,9, 23,10, 23,12, 20,13, 16,12, 14,10);
  torso('pele', 15,7, 18,5, 21,5, 22,7, 22,8, 24,9, 22,10, 22,11, 20,12, 17,11);
  torso('cabelo', 11,8, 11,5, 13,3, 17,2, 21,2, 23,4, 22,6, 20,5, 17,6, 15,8, 15,10, 13,10);
  torso('cabeloLuz', 12,6, 14,4, 18,2, 21,3, 17,4, 15,6);
  detalhe('peleLuz', 20, 6, 2, 1);
  detalhe('cabelo', 21, 7, 2, 1);
  detalhe('barba', 21, 10, 2, 1);
  detalhe('barba', 19, 12, 3, 1);
}
