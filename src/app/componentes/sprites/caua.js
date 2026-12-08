import { poligonoEmPixels } from '../poligono.js';

// Retrato em três quartos. O ombro mais próximo conduz o olhar para o rosto.
function desenharRetrato(bloco) {
  const forma = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);

  // A gola escura separa o rosto do traje, com luz fria no ombro da frente.
  forma('sombra', 0,32, 0,27, 5,23, 11,21, 19,22, 23,25, 29,28, 32,32);
  forma('ferro', 1,32, 2,27, 8,24, 13,23, 19,24, 24,27, 28,30, 29,32);
  forma('azul', 1,32, 2,28, 7,25, 12,24, 16,28, 12,32);
  forma('luz', 2,30, 4,27, 8,25, 11,25, 9,27, 5,28);
  forma('cobre', 22,26, 27,28, 29,32, 23,32, 21,29);
  bloco('laranja', 23, 27, 3, 1);
  forma('peleSombra', 12,20, 21,20, 21,24, 18,28, 14,27, 11,24);

  // O lado próximo é mais largo. O contorno de nariz e queixo avança à direita.
  forma('sombra', 5,15, 5,8, 8,4, 12,3, 16,1, 23,1, 27,4, 29,9,
    28,14, 30,17, 28,19, 28,22, 24,26, 20,27, 14,25, 9,22, 6,20);
  forma('peleSombra', 8,13, 10,9, 16,7, 22,6, 26,8, 27,11, 27,15,
    29,17, 27,18, 27,22, 24,25, 20,26, 15,24, 10,20, 8,19);
  forma('pele', 12,12, 15,9, 21,7, 25,8, 26,11, 26,15, 28,17, 26,18,
    26,22, 23,24, 19,24, 15,22, 12,18);
  forma('peleLuz', 15,10, 20,8, 24,8, 25,11, 20,12, 16,13);
  forma('peleLuz', 24,14, 26,15, 27,17, 25,17, 24,16);
  forma('peleLuz', 15,17, 19,16, 22,18, 20,20, 16,19);
  forma('pele', 8,15, 10,15, 11,18, 10,20, 8,19, 7,17);
  bloco('peleSombra', 9, 17, 1, 2);

  // A mecha sobe no topo e cai junto à têmpora mais próxima.
  forma('cabelo', 6,15, 6,9, 9,5, 13,4, 17,2, 23,2, 27,4, 28,8,
    26,11, 24,7, 20,7, 16,9, 13,9, 11,12, 11,16, 9,14);
  forma('cabeloLuz', 7,10, 10,6, 14,5, 18,3, 23,3, 25,4, 19,4, 14,7, 11,8);
  forma('cabeloLuz', 18,6, 22,5, 25,6, 24,7, 20,7);

  // Sobrancelhas e olhos em perspectiva. A barba curva pela mandíbula.
  forma('cabelo', 14,14, 16,13, 20,13, 20,14, 16,15);
  bloco('cabelo', 24, 12, 2, 1);
  bloco('papel', 16, 15, 4, 1);
  bloco('cabelo', 18, 15, 2, 2);
  bloco('papel', 24, 14, 2, 1);
  bloco('cabelo', 25, 14, 1, 1);
  bloco('peleSombra', 24, 17, 2, 1);
  bloco('barba', 21, 19, 2, 1);
  bloco('barba', 24, 19, 2, 1);
  bloco('peleSombra', 21, 21, 4, 1);
  bloco('peleLuz', 22, 22, 2, 1);
  forma('barba', 13,21, 16,23, 20,25, 24,24, 27,22, 24,26, 20,27, 16,25);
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
