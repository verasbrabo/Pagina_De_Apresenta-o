// Desenho e animação do chefe mecanico.
function desenharMecanico(bloco, quadro) {
  // Três braços de oficina com terminais diferentes e luz no braço ativo.
  bloco('sombra', 10, 12, 12, 17); bloco('azul', 11, 11, 10, 14);
  bloco('laranja', 12, 8, 8, 4); bloco('luz', 13, 9, 6, 2);
  bloco('ferro', 5, 13, 7, 4); bloco('ferro', 4, 7, 3, 9);
  bloco('ferro', 20, 13, 6, 4); bloco('ferro', 24, 16, 3, 10);
  bloco('ferro', 15, 4, 3, 5); bloco('ferro', 17, 3, 7, 3);
  const pontas = [[2, 4, 5, 4], [23, 2, 5, 5], [23, 25, 6, 4]];
  pontas.forEach(([x,y,w,h], i) => bloco(quadro % 3 === i ? 'brilho' : 'cobre', x, y, w, h));
  bloco('sombra', 3, 4, 2, 2); bloco('sombra', 26, 26, 3, 1);
  bloco('laranja', 13, 17, 6, 3); bloco('ferro', 8, 27, 16, 3);
}
