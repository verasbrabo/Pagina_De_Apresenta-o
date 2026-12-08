// Preenche polígonos linha a linha para manter as diagonais no estilo pixel art.
export function poligonoEmPixels(bloco, cor, pontos) {
  const vertices = [];
  for (let i = 0; i < pontos.length; i += 2) {
    vertices.push([pontos[i], pontos[i + 1]]);
  }
  const alturas = vertices.map(([, y]) => y);
  for (let y = Math.min(...alturas); y < Math.max(...alturas); y++) {
    const cortes = [];
    const linha = y + .5;
    vertices.forEach(([x1, y1], i) => {
      const [x2, y2] = vertices[(i + 1) % vertices.length];
      if ((y1 > linha) !== (y2 > linha)) {
        cortes.push(x1 + (linha - y1) * (x2 - x1) / (y2 - y1));
      }
    });
    cortes.sort((a, b) => a - b);
    for (let i = 0; i < cortes.length; i += 2) {
      const inicio = Math.ceil(cortes[i] - .5);
      const fim = Math.ceil(cortes[i + 1] - .5);
      if (fim > inicio) bloco(cor, inicio, y, fim - inicio, 1);
    }
  }
}
