// Desenho e animação do chefe prototipo.
function desenharPrototipo(bloco, quadro) {
  // Monociclo com carcaça aberta, cabo solto e uma faísca intermitente.
  bloco('sombra', 12, 22, 10, 9); bloco('azul', 14, 23, 6, 7); bloco('sombra', 16, 24, 2, 5);
  bloco('ferro', 10, 10, 14, 14); bloco('sombra', 13, 12, 10, 9);
  bloco('cobre', 8, 12, 5, 10); bloco('laranja', 13, 15, 7, 2);
  bloco('azul', 9, 5, 15, 7); bloco('luz', 11, 7, 10, 3);
  bloco('cobre', 21, 17, 5, 2); bloco('cobre', 25, 18, 2, 6);
  if (quadro % 2 === 0) {
    bloco('brilho', 24, 24, 5, 1); bloco('laranja', 26, 22, 1, 5);
  }
}
