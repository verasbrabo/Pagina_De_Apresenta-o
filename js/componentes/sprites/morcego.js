// Desenho e animação do chefe morcego.
function desenharMorcego(bloco, quadro) {
  // Asas de antena, corpo estreito e pulsos de rádio acima das pontas.
  bloco('ferro', 2, 11, 9, 5); bloco('azul', 4, 14, 10, 5);
  bloco('ferro', 21, 11, 9, 5); bloco('azul', 18, 14, 10, 5);
  bloco('sombra', 8, 18, 5, 5); bloco('sombra', 19, 18, 5, 5);
  bloco('sombra', 11, 10, 10, 16); bloco('cobre', 13, 9, 6, 12);
  bloco('luz', 12, 13, 8, 2); bloco('laranja', 15, 19, 2, 5);
  bloco('cobre', 4, 7, 2, 6); bloco('cobre', 26, 7, 2, 6);
  const pulso = quadro % 3;
  bloco('laranja', 3 - pulso, 5 - pulso, 4 + pulso, 1);
  bloco('laranja', 25, 5 - pulso, 4 + pulso, 1);
}
