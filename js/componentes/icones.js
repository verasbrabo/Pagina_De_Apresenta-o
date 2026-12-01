// Cada desenho usa quadrados de uma paleta de quatro cores, ampliados sem suavização.
const sprites = [
  [[6,2,4,12,1],[4,5,8,6,1],[5,5,6,6,2],[7,3,2,8,3],[5,7,2,3,0]],
  [[6,3,4,9,2],[7,2,2,2,3],[4,8,2,4,1],[10,8,2,4,1],[7,5,2,2,0],[7,12,2,3,3]],
  [[4,4,8,8,2],[6,2,4,12,2],[2,6,12,4,2],[6,6,4,4,0],[7,7,2,2,3]],
  [[4,3,8,10,1],[3,5,10,6,2],[4,5,6,3,3],[2,10,12,1,3],[10,8,4,2,3]],
  [[2,3,4,4,1],[10,9,4,4,1],[4,5,8,6,2],[6,7,4,2,0],[10,4,2,2,3],[12,2,2,2,3]],
  [[8,2,4,3,3],[6,5,5,3,3],[4,8,7,2,3],[7,10,3,2,3],[6,12,2,2,2]],
  [[3,3,10,8,1],[4,4,8,7,2],[5,11,6,2,1],[7,13,2,1,2],[7,5,2,6,3],[5,7,6,2,3]],
  [[5,3,6,10,2],[6,2,4,12,2],[6,5,4,6,0],[7,6,2,4,3],[5,11,6,2,1]],
  [[3,3,10,10,1],[5,5,6,6,2],[6,6,4,4,0],[7,7,2,2,3],[6,1,1,3,2],[9,1,1,3,2],[6,12,1,3,2],[9,12,1,3,2]],
  [[3,3,6,6,3],[4,4,3,3,0],[7,7,6,2,2],[11,8,2,4,2],[8,8,2,3,1]],
  [[4,2,8,2,3],[4,12,8,2,3],[5,4,6,2,2],[6,6,4,2,1],[7,8,2,2,2],[5,10,6,2,2]],
  [[7,2,2,11,3],[4,5,8,5,2],[2,7,12,2,3],[5,9,6,3,3],[7,6,2,3,0]],
];
const paleta = ['#142241', '#357ab7', '#89deff', '#ff9c54'];

function desenharIcone(canvas, indice) {
  const painel = paineisDosCantos.get(indice);
  const tamanho = painel ? 24 : 16;
  if (canvas.width !== tamanho) {
    canvas.width = tamanho;
    canvas.height = tamanho;
  }
  const contexto = canvas.getContext('2d');
  contexto.clearRect(0, 0, canvas.width, canvas.height);
  if (painel) {
    desenharPainelDoCanto(contexto, painel);
    return;
  }
  for (const [x, y, largura, altura, cor] of sprites[indice]) {
    contexto.fillStyle = paleta[cor];
    contexto.fillRect(x, y, largura, altura);
  }
}
