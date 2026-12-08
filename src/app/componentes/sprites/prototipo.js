import { poligonoEmPixels } from '../poligono.js';

// Protótipo de Uma Roda. A roda sustenta uma carcaça de teste com um lado aberto.
export function desenharPrototipo(bloco, quadro) {
  const face = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);

  // Pneu largo, aro de aço e uma marca no cubo para indicar o movimento.
  face('sombra', 9,25, 11,21, 15,19, 20,20, 24,23, 25,27, 22,31, 18,32, 13,31, 10,29);
  face('ferro', 10,25, 13,22, 19,21, 23,24, 24,27, 21,30, 16,31, 12,29);
  face('sombra', 13,25, 15,23, 20,23, 22,25, 21,28, 18,30, 14,29);
  face('azul', 15,25, 17,23, 20,24, 21,27, 19,29, 16,28, 14,27);
  bloco('luz', 17, 26, 2, 2);
  const marcas = [[13,24], [15,22], [21,24], [21,28], [17,29], [12,27]];
  const [marcaX, marcaY] = marcas[quadro % marcas.length];
  bloco('laranja', marcaX, marcaY, 2, 1);

  // A parte de cima inclina mais do que a base, como se o robô se equilibrasse sobre o eixo.
  const balanco = [0, 1, 1, 0, -1, -1][quadro % 6];
  const deslocar = y => balanco * (y < 11 ? 2 : y < 20 ? 1 : 0);
  const corpo = (cor, ...pontos) => face(cor, ...pontos.map((valor, i) =>
    i % 2 === 0 ? valor + deslocar(pontos[i + 1]) : valor
  ));
  const peca = (cor, x, y, largura, altura) =>
    bloco(cor, x + deslocar(y), y, largura, altura);

  corpo('sombra', 5,16, 4,10, 7,5, 13,2, 21,2, 25,5, 26,11, 24,15, 25,20, 20,24, 12,24, 7,22);
  corpo('ferro', 6,14, 10,13, 20,12, 24,14, 23,21, 19,23, 12,23, 8,20);
  corpo('azul', 5,10, 8,6, 14,3, 21,3, 24,6, 24,10, 20,13, 10,13);
  corpo('luz', 8,6, 14,3, 20,3, 21,4, 15,5, 10,8);
  corpo('sombra', 11,7, 23,6, 24,9, 20,12, 10,11);
  corpo('luz', 12,8, 22,7, 22,9, 19,10, 12,10);
  peca('brilho', 20, 8, 2, 1);

  // A placa de cobre protege um lado. No outro, cabos e conectores ficam à mostra.
  corpo('cobre', 5,14, 9,12, 13,14, 12,19, 10,22, 6,20);
  corpo('laranja', 5,14, 9,13, 11,14, 9,17, 6,18);
  peca('brilho', 6, 14, 3, 1);
  corpo('sombra', 14,14, 22,13, 23,16, 21,20, 13,21);
  peca('azul', 15, 15, 5, 1);
  peca('cobre', 14, 17, 5, 1);
  peca('laranja', 18, 17, 2, 2);
  peca('luz', 15, 19, 3, 1);
  corpo('azul', 12,21, 22,20, 21,23, 13,24);
  corpo('cobre', 21,16, 25,15, 29,17, 29,20, 27,22, 26,21, 27,18, 25,17, 21,18);

  // A faísca surge em dois quadros e tem um núcleo claro em escala pequena.
  if (quadro % 6 === 0 || quadro % 6 === 4) {
    bloco('laranja', 25, 22, 6, 1);
    bloco('laranja', 27, 20, 1, 5);
    bloco('brilho', 27, 22, 2, 1);
  }
}
