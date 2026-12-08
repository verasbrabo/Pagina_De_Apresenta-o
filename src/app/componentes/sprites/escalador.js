import { poligonoEmPixels } from '../poligono.js';

// Escalador de Trilhos. O casco de besouro sobe entre dois guias de aço.
export function desenharEscalador(bloco, quadro) {
  const parada = Math.floor(quadro / 2) % 3;
  const elevacao = parada * 3;

  // Os guias ficam fixos, com uma luz laranja que acompanha a parada ativa.
  for (const x of [1, 28]) {
    bloco('sombra', x, 1, 3, 30);
    bloco('ferro', x + 1, 2, 2, 28);
    bloco('azul', x + 1, 2, 1, 28);
    for (let indice = 0; indice < 3; indice++) {
      const y = 22 - indice * 6;
      bloco(indice === parada ? 'laranja' : 'ferro', x, y, 3, 2);
      if (indice === parada) bloco('brilho', x + 1, y, 1, 1);
    }
  }

  const casco = (cor, ...pontos) => poligonoEmPixels(bloco, cor,
    pontos.map((valor, indice) => indice % 2 === 0 ? valor : valor - elevacao));
  const placa = (cor, x, y, largura, altura) =>
    bloco(cor, x, y - elevacao, largura, altura);

  // Quatro garras em dois planos se fecham sobre as bordas dos trilhos.
  casco('sombra', 11,18, 7,16, 3,17, 2,22, 5,22, 6,19, 11,22);
  casco('ferro', 10,18, 7,17, 4,18, 4,21, 6,19, 10,20);
  casco('sombra', 21,17, 26,15, 30,16, 31,20, 28,21, 26,18, 21,21);
  casco('azul', 23,17, 26,16, 29,17, 28,19, 26,18, 23,19);
  casco('sombra', 11,24, 7,23, 3,25, 3,29, 6,29, 7,26, 12,28);
  casco('ferro', 10,24, 7,24, 4,26, 4,28, 6,27, 7,26, 10,26);
  casco('sombra', 22,23, 26,22, 30,24, 30,28, 27,29, 27,26, 21,27);
  casco('azul', 23,24, 26,23, 29,24, 29,27, 27,26, 26,25, 23,26);

  // O gancho recortado e o casco facetado formam a silhueta do besouro.
  casco('sombra', 12,17, 11,13, 13,10, 17,11, 20,8, 24,7, 25,9, 23,13, 19,17);
  casco('cobre', 13,16, 12,13, 14,11, 17,12, 21,9, 24,8, 23,11, 20,13, 18,16);
  casco('brilho', 17,12, 21,9, 24,8, 23,10, 20,11, 18,14);
  casco('sombra', 6,23, 8,18, 12,15, 18,14, 23,16, 26,20, 25,26, 22,30, 17,32, 11,31, 8,28);
  casco('cobre', 7,23, 9,19, 13,16, 18,15, 23,17, 25,21, 24,26, 21,29, 17,31, 12,30, 9,27);
  casco('laranja', 8,23, 10,19, 14,17, 18,16, 22,18, 23,20, 18,19, 14,21, 11,25, 9,26);
  casco('brilho', 11,19, 15,17, 18,17, 20,18, 15,19, 12,21);
  casco('ferro', 13,24, 17,20, 23,20, 24,24, 22,28, 18,30, 14,29);
  casco('sombra', 15,23, 22,21, 24,23, 22,26, 17,26);
  casco('luz', 16,23, 22,22, 23,23, 21,25, 17,25);
  placa('azul', 17, 27, 4, 1);
}
