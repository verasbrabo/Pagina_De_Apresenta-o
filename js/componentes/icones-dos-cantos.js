// Os cantos exibem palavras decorativas. A cor distingue os quatro visores.
const paineisDosCantos = new Map([
  [0, {palavra: 'SINAL', cor: '#83f0d2'}],
  [3, {palavra: 'RADAR', cor: '#89deff'}],
  [8, {palavra: 'DIAG', cor: '#a2cfff'}],
  [11, {palavra: 'CARGA', cor: '#ffc181'}],
]);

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

function desenharVisor(contexto, {palavra, cor}, quadro) {
  function bloco(tinta, x, y, largura, altura) {
    contexto.fillStyle = tinta;
    contexto.fillRect(x, y, largura, altura);
  }
  // Duas faixas de luz na moldura deixam o visor com aparência de peça encaixada.
  bloco('#122338', 1, 3, 30, 18);
  bloco('#5b778e', 2, 3, 28, 17);
  bloco('#aac3d5', 3, 3, 25, 1);
  bloco('#233952', 3, 5, 26, 14);
  bloco('#081927', 4, 6, 24, 11);
  const inicio = Math.floor((32 - (palavra.length * 4 - 1)) / 2);
  [...palavra].forEach((letra, indice) => {
    letrasDosVisores[letra].forEach((linha, y) => {
      [...linha].forEach((pixel, x) => {
        if (pixel === '1') bloco(cor, inicio + indice * 4 + x, 7 + y * 2, 1, 2);
      });
    });
  });
  // As luzes indicadoras correm abaixo do texto, que fica sempre aceso.
  bloco('#2f465b', 9, 18, 14, 2);
  for (let luz = 0; luz < 3; luz++) {
    bloco(luz === Math.floor(quadro / 2) % 3 ? '#ff9c54' : '#765445', 11 + luz * 4, 18, 2, 1);
  }
}

function criarPainelDoCanto(indice, linha, coluna) {
  const painel = document.createElement('div');
  painel.className = 'painel-canto';
  painel.style.gridArea = linha + ' / ' + coluna;
  painel.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 24;
  painel.append(canvas);
  const contexto = canvas.getContext('2d');

  return {
    painel,
    desenhar(quadro) {
      contexto.clearRect(0, 0, canvas.width, canvas.height);
      desenharVisor(contexto, paineisDosCantos.get(indice), quadro);
    },
  };
}

function animarPaineisDosCantos(paineis) {
  // Um único temporizador move os quatro painéis. A preferência pode mudar com a página aberta.
  const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
  let intervalo;
  let quadro = 0;

  function desenhar() {
    paineis.forEach(painel => painel.desenhar(quadro));
  }

  function atualizar() {
    clearInterval(intervalo);
    quadro = 0;
    desenhar();
    if (!movimentoReduzido.matches) {
      intervalo = setInterval(() => {
        quadro++;
        desenhar();
      }, 180);
    }
  }

  movimentoReduzido.addEventListener('change', atualizar);
  atualizar();
}
