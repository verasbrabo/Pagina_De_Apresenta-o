// Sprites originais em uma grade de 32 × 32. Os nomes da paleta indicam o material.
const paletaDosChefes = {
  sombra: '#10182c', ferro: '#2e4560', azul: '#407dbc', luz: '#98dbf6',
  cobre: '#a75938', laranja: '#f49c54', brilho: '#ffdb9c', papel: '#c0d9da',
};

// Liga cada arte da fase ao seu arquivo de sprite.
const spritesDosChefes = {
  piloto: desenharPiloto,
  guardiao: desenharGuardiao,
  mecanico: desenharMecanico,
  escalador: desenharEscalador,
  caranguejo: desenharCaranguejo,
  prototipo: desenharPrototipo,
  arquivista: desenharArquivista,
  morcego: desenharMorcego,
};

// Preenche polígonos linha a linha para manter as diagonais no estilo pixel art.
function poligonoEmPixels(bloco, cor, pontos) {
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

// O botão usa o retrato recortado. O monitor mostra o corpo inteiro e os efeitos.
function desenharChefe(canvas, fase, quadro = 0, retrato = false) {
  const recortar = retrato && !fase.retratoAproximado;
  const tamanho = recortar ? 24 : 32;
  if (canvas.width !== tamanho || canvas.height !== tamanho) {
    canvas.width = canvas.height = tamanho;
  }
  const contexto = canvas.getContext('2d');
  contexto.clearRect(0, 0, tamanho, tamanho);
  const deslocamento = recortar ? 4 : 0;
  spritesDosChefes[fase.arte]((cor, x, y, largura, altura) => {
    contexto.fillStyle = paletaDosChefes[cor];
    contexto.fillRect(x - deslocamento, y - deslocamento, largura, altura);
  }, quadro);
}
