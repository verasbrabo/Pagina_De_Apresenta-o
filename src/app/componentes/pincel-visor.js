// Alfabeto pixelado de 3 × 5. Cada linha representa três pixels acesos ou apagados.
const letrasDosVisores = {
  A: ['010', '101', '111', '101', '101'],
  C: ['111', '100', '100', '100', '111'],
  D: ['110', '101', '101', '101', '110'],
  G: ['111', '100', '101', '101', '111'],
  I: ['111', '010', '010', '010', '111'],
  L: ['100', '100', '100', '100', '111'],
  N: ['110', '110', '101', '011', '011'],
  R: ['110', '101', '110', '101', '101'],
  S: ['111', '100', '111', '001', '111'],
};

export function pincelDoVisor(contexto) {
  return (cor, x, y, largura, altura) => {
    contexto.fillStyle = cor;
    contexto.fillRect(x, y, largura, altura);
  };
}

export function escreverNoVisor(bloco, palavra, cor, topo, centro = 16) {
  const inicio = Math.floor(centro - (palavra.length * 4 - 1) / 2);
  [...palavra].forEach((letra, indice) => {
    letrasDosVisores[letra].forEach((linha, y) => {
      [...linha].forEach((pixel, x) => {
        if (pixel === '1') bloco(cor, inicio + indice * 4 + x, topo + y * 2, 1, 2);
      });
    });
  });
}
