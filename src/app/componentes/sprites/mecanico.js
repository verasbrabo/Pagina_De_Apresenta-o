import { poligonoEmPixels } from '../poligono.js';

// Mecânico Tríplice. Cada braço tem uma ferramenta e uma luz de atividade.
export function desenharMecanico(bloco, quadro) {
  const face = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);
  const ativo = Math.floor(quadro / 4) % 3;
  const emMovimento = quadro % 4 > 0 && quadro % 4 < 3;
  const garra = ativo === 0 && emMovimento ? 2 : 0;
  const chave = ativo === 1 && emMovimento ? 1 : 0;
  const solda = ativo === 2 && emMovimento ? 2 : 0;

  // Garra à esquerda, com duas mandíbulas que se afastam.
  face('sombra', 13,18, 6,18, 3,14, 3,9, 7,9, 8,13, 13,14);
  face('ferro', 11,16, 7,16, 4,13, 4,9, 6,9, 7,14, 11,14);
  face('cobre', 1,8, 3,5, 7,5, 9,8, 8,12, 3,12);
  face('laranja', 1,8, 3,6, 7,6, 8,8, 7,10, 2,10);
  face('luz', 1,7, 0,4, 1,2, 3,2-garra, 3,4, 2,5, 3,7);
  face('luz', 7,7, 8,5, 7,4, 7,2-garra, 9,2, 10,4, 9,7);
  bloco(ativo === 0 ? 'brilho' : 'cobre', 4, 8, 2, 1);

  // Chave de boca levantada à direita. A abertura em U recorta a cabeça.
  face('sombra', 20,15, 23,12, 23,7-chave, 27,5-chave, 29,8-chave, 27,13, 24,17);
  face('azul', 21,14, 24,12, 25,7-chave, 27,7-chave, 26,12, 23,16);
  face('ferro', 24,7-chave, 22,5-chave, 22,2-chave, 24,1-chave, 24,4-chave, 26,5-chave, 28,4-chave, 28,1-chave, 30,2-chave, 30,6-chave, 27,9-chave);
  face('luz', 23,5-chave, 23,2-chave, 24,2-chave, 24,4-chave, 26,5-chave, 28,4-chave, 29,3-chave, 29,5-chave, 27,7-chave, 25,7-chave);
  bloco(ativo === 1 ? 'brilho' : 'cobre', 25, 10, 2, 1);

  // Ferro de solda no braço inferior. A ponta desliza e emite uma luz breve.
  face('sombra', 19,22, 24,20, 28,22, 29,26, 26,31, 22,30, 24,26, 20,26);
  face('ferro', 21,23, 24,22, 27,23, 27,26, 25,28, 24,27, 25,25, 21,25);
  face('cobre', 25,23, 29,24, 29,27, 26,29, 23,28, 25,26);
  bloco('laranja', 26, 24, 2, 2);
  bloco(ativo === 2 ? 'brilho' : 'luz', 28, 27 + solda, 3, 1);
  if (solda) bloco('laranja', 31, 29, 1, 1);

  // Blindagem compacta, visor duplo e base de bancada.
  face('sombra', 8,32, 7,24, 9,20, 8,13, 10,7, 15,5, 20,7, 23,12, 23,18, 21,21, 23,25, 23,32);
  face('ferro', 9,24, 11,19, 19,19, 21,24, 20,29, 10,29);
  face('azul', 9,13, 11,8, 15,6, 19,8, 22,12, 20,16, 12,17);
  face('luz', 10,11, 12,8, 15,7, 18,8, 14,9, 12,11);
  face('sombra', 10,12, 20,11, 22,14, 19,18, 12,18);
  bloco('luz', 12, 13, 3, 2);
  bloco('luz', 17, 13, 3, 2);
  face('cobre', 11,19, 15,18, 20,19, 19,23, 13,24);
  bloco('laranja', 13, 20, 5, 1);
  bloco('sombra', 11, 25, 9, 2);
  bloco('azul', 9, 28, 13, 3);
  bloco('ferro', 7, 30, 17, 2);
}
