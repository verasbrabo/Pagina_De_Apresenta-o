// Os quatro cantos são painéis de equipamento em pixel art na grade de 24 × 24.
const paineisDosCantos = new Map([
  [0, [
    [5,11,2,2],[7,9,2,2],[9,6,2,3],[11,8,2,2],[13,11,2,2],[15,9,2,2],[17,7,2,2],
    [5,17,7,2],[15,17,2,2],[19,17,2,2],
  ]],
  [3, [
    [9,6,6,1],[7,7,2,2],[15,7,2,2],[6,9,1,3],[17,9,1,3],[8,12,2,1],
    [11,11,2,2],[13,9,2,2],[15,8,2,1],[16,17,5,2],
  ]],
  [8, [
    [5,10,3,3],[9,8,3,5],[13,6,3,7],[17,9,2,4],[5,17,2,2],[9,17,2,2],[18,17,3,2],
  ]],
  [11, [
    [11,5,4,2],[9,7,5,2],[8,9,8,1],[12,10,3,2],[11,12,2,2],
    [5,17,3,2],[10,17,3,2],[15,17,3,2],[20,17,1,2],
  ]],
]);

function desenharPainelDoCanto(contexto, pixels) {
  // Frente metálica com monitor superior e uma faixa de comandos inferior.
  const moldura = [
    [1,3,22,19,'#101c30'],[2,2,19,19,'#5b7992'],[3,3,19,18,'#263f59'],
    [4,3,15,1,'#b4cad9'],[3,5,1,12,'#85a3b9'],[20,5,1,10,'#41627b'],
    [4,5,16,10,'#081c2f'],[4,14,16,1,'#345875'],[4,16,9,4,'#162639'],
    [14,16,7,4,'#162639'],[5,20,15,1,'#101c30'],[21,4,1,1,'#ff9c54'],
  ];
  for (const [x, y, largura, altura, cor] of moldura) {
    contexto.fillStyle = cor;
    contexto.fillRect(x, y, largura, altura);
  }
  for (const [x, y, largura, altura] of pixels) {
    contexto.fillStyle = y >= 16 ? '#ff9c54' : '#89deff';
    contexto.fillRect(x, y, largura, altura);
  }
}
