import { poligonoEmPixels } from '../poligono.js';

// Morcego de Rádio. As asas de metal servem de antenas para os pulsos de contato.
export function desenharMorcego(bloco, quadro) {
  const face = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);
  const batida = [0, 1, 2, 1, 0, -1][quadro % 6];
  const pulso = quadro % 3;

  // Duas asas espelhadas. As pontas se movem mais do que as dobradiças.
  for (const direita of [false, true]) {
    const asa = (cor, ...pontos) => face(cor, ...pontos.map((valor, indice) => {
      if (indice % 2 === 0) return direita ? 32 - valor : valor;
      return valor + Math.round(batida * (16 - pontos[indice - 1]) / 16);
    }));

    asa('sombra', 0,8, 5,9, 9,11, 13,14, 16,15, 15,26, 11,23, 7,26, 6,22, 2,24, 2,18, 0,15);
    asa('ferro', 1,10, 6,11, 10,13, 15,16, 14,24, 11,21, 8,24, 7,20, 3,22, 4,17, 1,15);
    asa('azul', 2,12, 7,13, 11,15, 14,17, 13,22, 11,20, 8,22, 8,19, 5,20, 5,17);
    asa('luz', 1,10, 6,11, 10,13, 13,15, 10,14, 5,13, 2,13);
    asa('sombra', 3,13, 8,17, 12,19, 12,21, 8,19, 5,16);
    asa('cobre', 10,17, 13,16, 15,18, 14,21, 12,21);
    asa('laranja', 11,17, 13,17, 13,19, 12,19);
    asa('laranja', 0,9, 2,9, 2,11, 0,11);
    asa(pulso === 0 ? 'brilho' : 'laranja',
      1 + pulso, 6 - pulso, 4 + pulso, 6 - pulso, 4 + pulso, 7 - pulso, 1 + pulso, 7 - pulso);
    if (pulso === 2) {
      asa('brilho', 2,2, 3,2, 3,3, 2,3);
    }
  }

  // Orelhas pontudas, visor azul e uma placa de cobre abaixo do focinho.
  face('sombra', 8,13, 10,5, 14,9, 18,9, 22,5, 24,13, 24,22, 21,28, 16,32, 11,28, 8,22);
  face('ferro', 10,13, 11,8, 14,11, 18,11, 21,8, 22,13, 22,22, 19,27, 16,29, 12,26, 10,22);
  face('azul', 10,14, 11,10, 14,12, 18,12, 21,10, 22,14, 19,16, 13,16);
  bloco('laranja', 11,9, 1,3);
  bloco('laranja', 20,9, 1,3);
  face('sombra', 10,15, 14,16, 18,16, 22,15, 21,19, 18,21, 16,19, 14,21, 11,19);
  face('luz', 11,16, 15,17, 16,18, 18,17, 21,16, 20,18, 18,19, 14,19, 12,18);
  face('cobre', 12,22, 16,20, 20,22, 19,25, 16,27, 13,25);
  bloco('laranja', 15,22, 2,2);
  bloco('brilho', 15,22, 2,1);
}
