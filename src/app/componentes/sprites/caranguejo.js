import { poligonoEmPixels } from '../poligono.js';

// Desenho e animação do chefe caranguejo.
export function desenharCaranguejo(bloco, quadro) {
  // Articulações e pinças espelhadas deixam a silhueta legível de frente.
  const face = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);
  const abertura = [0, 0, 1, 2, 2, 1][quadro % 6];

  for (const direita of [false, true]) {
    const lado = (cor, ...pontos) => face(cor, ...pontos.map((valor, i) =>
      direita && i % 2 === 0 ? 32 - valor : valor
    ));

    // Pernas em dois planos, com placas douradas protegendo os segmentos externos.
    lado('sombra', 12,22, 7,21, 4,22, 1,26, 0,31, 2,31, 4,27, 7,26, 10,27, 13,25);
    lado('ferro', 11,22, 6,22, 3,24, 2,28, 4,26, 7,24, 10,25);
    lado('sombra', 10,24, 6,25, 5,29, 5,32, 7,32, 7,29, 9,27, 12,27);
    lado('laranja', 12,22, 8,22, 7,24, 9,25, 12,24);
    lado('brilho', 5,23, 3,24, 2,27, 4,26);
    lado('cobre', 7,26, 6,29, 7,30, 8,28);

    // O braço escuro sobe até o punho blindado da pinça.
    lado('sombra', 12,20, 8,16, 6,11, 2,10, 1,14, 4,19, 9,23, 12,23);
    lado('ferro', 10,20, 5,17, 3,13, 5,12, 7,16, 11,19);
    lado('azul', 4,14, 5,13, 7,16, 6,17);
    lado('cobre', 3,12, 5,11, 7,13, 5,15, 3,14);

    // A mandíbula superior abre para cima. Os dentes ficam voltados para a fenda.
    lado('sombra', 4,8, 7,4-abertura, 11,2-abertura, 15,3-abertura, 13,6-abertura, 9,8, 7,11);
    lado('ferro', 7,6, 11,3-abertura, 14,3-abertura, 12,5-abertura, 9,7);
    lado('brilho', 9,5-abertura, 11,4-abertura, 12,4-abertura, 11,6-abertura);
    lado('sombra', 3,10, 6,7, 10,8, 14,6, 13,10, 9,12, 6,14);
    lado('ferro', 8,9, 12,7, 13,7, 12,9, 9,11);
    lado('cobre', 1,11, 3,7, 6,5, 9,8, 8,12, 5,14, 2,13);
    lado('laranja', 2,10, 4,7, 6,6, 8,8, 6,11, 3,12);
    lado('brilho', 3,9, 5,7, 6,7, 5,9, 3,10);
  }

  // Carapaça facetada e dois olhos elevados sobre o visor escuro.
  face('sombra', 8,19, 10,14, 14,12, 19,12, 22,14, 24,19, 22,25, 18,29, 13,28, 9,25);
  face('ferro', 10,22, 13,21, 19,21, 22,22, 20,26, 17,28, 14,27, 11,25);
  face('cobre', 9,19, 11,15, 14,13, 19,13, 22,16, 23,19, 21,23, 18,23, 16,21, 13,24, 10,23);
  face('laranja', 10,18, 12,15, 15,14, 19,14, 21,16, 20,19, 17,20, 13,19, 11,21);
  face('brilho', 12,16, 15,14, 19,14, 20,15, 18,16, 15,16, 13,18);
  face('sombra', 12,18, 15,19, 18,19, 21,17, 20,20, 17,21, 14,21);
  bloco('luz', 14,19, 2,1);
  bloco('luz', 18,19, 2,1);
  bloco('ferro', 13,11, 1,3);
  bloco('ferro', 19,11, 1,3);
  bloco('sombra', 12,9, 3,3);
  bloco('sombra', 18,9, 3,3);
  bloco('brilho', 13,10, 1,1);
  bloco('brilho', 19,10, 1,1);
}
