// Desenho e animação do chefe arquivista.
function desenharArquivista(bloco, quadro) {
  // Esteiras e impressora matricial com papel perfurado saindo pela frente.
  bloco('sombra', 4, 24, 24, 6); bloco('ferro', 5, 25, 22, 3);
  [7, 11, 19, 23].forEach(x => bloco('azul', x, 25, 2, 2));
  bloco('ferro', 6, 8, 20, 16); bloco('azul', 8, 6, 16, 6);
  bloco('luz', 10, 7, 12, 2); bloco('laranja', 21, 13, 3, 2);
  bloco('sombra', 8, 16, 16, 4); bloco('papel', 10, 18, 12, 8 + quadro % 3);
  [20, 23, 26].forEach(y => {
    if (y < 26 + quadro % 3) {
      bloco('ferro', 10, y, 1, 1); bloco('ferro', 21, y, 1, 1);
      bloco('azul', 13, y, 6, 1);
    }
  });
}
