// Desenho e animação do chefe escalador.
function desenharEscalador(bloco, quadro) {
  // Besouro de trilho. O casco sobe e as três paradas se iluminam.
  bloco('ferro', 5, 2, 2, 28); bloco('ferro', 26, 2, 2, 28);
  [6, 15, 24].forEach((y, i) => bloco(quadro % 3 === i ? 'brilho' : 'cobre', 4, y, 4, 2));
  const y = 8 - (quadro % 3) * 2;
  bloco('sombra', 9, y + 4, 14, 16); bloco('cobre', 10, y + 2, 12, 16);
  bloco('laranja', 12, y + 1, 8, 4); bloco('sombra', 15, y + 6, 2, 11);
  bloco('ferro', 7, y + 7, 5, 3); bloco('ferro', 21, y + 7, 5, 3);
  bloco('ferro', 8, y + 13, 4, 3); bloco('ferro', 21, y + 13, 4, 3);
  bloco('luz', 13, y + 3, 2, 2); bloco('luz', 17, y + 3, 2, 2);
}
