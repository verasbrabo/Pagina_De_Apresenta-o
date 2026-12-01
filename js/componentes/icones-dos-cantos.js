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

function pincelDoVisor(contexto) {
  return (cor, x, y, largura, altura) => {
    contexto.fillStyle = cor;
    contexto.fillRect(x, y, largura, altura);
  };
}

function escreverNoVisor(bloco, palavra, cor, topo, centro = 16) {
  const inicio = Math.floor(centro - (palavra.length * 4 - 1) / 2);
  [...palavra].forEach((letra, indice) => {
    letrasDosVisores[letra].forEach((linha, y) => {
      [...linha].forEach((pixel, x) => {
        if (pixel === '1') bloco(cor, inicio + indice * 4 + x, topo + y * 2, 1, 2);
      });
    });
  });
}

// Osciloscópio largo com uma grade e uma onda que percorre a tela.
function desenharSinal(contexto, quadro) {
  const bloco = pincelDoVisor(contexto);
  bloco('#142638', 1, 6, 30, 22);
  bloco('#6c94a5', 0, 5, 30, 21);
  bloco('#b2d5d7', 1, 5, 28, 1);
  bloco('#0a2230', 2, 7, 26, 17);
  bloco('#26515b', 2, 20, 26, 1);
  escreverNoVisor(bloco, 'SINAL', '#a4ffe3', 8, 15);
  const onda = [20, 20, 21, 19, 18, 20, 22, 21];
  onda.forEach((_, i) => bloco('#6be1c3', 3 + i * 3, onda[(i + quadro) % onda.length], 3, 1));
  bloco('#ffac65', 24, 25, 3, 1);
}

// Radar octogonal com retícula, alvo e uma linha que gira em oito passos.
function desenharRadar(contexto, quadro) {
  const bloco = pincelDoVisor(contexto);
  bloco('#7799b4', 8, 1, 16, 2);
  bloco('#526d8d', 5, 3, 22, 20);
  bloco('#526d8d', 3, 6, 26, 14);
  bloco('#102e49', 7, 4, 18, 18);
  bloco('#102e49', 5, 7, 22, 12);
  bloco('#31566b', 6, 12, 20, 1);
  bloco('#31566b', 15, 5, 1, 15);
  const direcoes = [[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
  const [dx, dy] = direcoes[quadro % direcoes.length];
  for (let passo = 0; passo < 7; passo++) {
    bloco('#7adfff', 15 + dx * passo, 12 + dy * passo, 1, 1);
  }
  bloco('#ffad6a', 19, 7, 2, 2);
  bloco('#0b1c32', 4, 20, 24, 12);
  bloco('#4e708e', 5, 30, 22, 1);
  escreverNoVisor(bloco, 'RADAR', '#a7e8ff', 20);
}

// Módulo vertical de diagnóstico com três medidores independentes.
function desenharDiagnostico(contexto, quadro) {
  const bloco = pincelDoVisor(contexto);
  bloco('#19263a', 7, 2, 22, 29);
  bloco('#6885a4', 5, 0, 22, 30);
  bloco('#b6cde2', 6, 0, 20, 1);
  bloco('#152941', 7, 3, 18, 24);
  bloco('#405b76', 8, 23, 16, 1);
  escreverNoVisor(bloco, 'DIAG', '#cfdefc', 4);
  const alturas = [3, 4, 7, 5, 6, 2];
  for (let i = 0; i < 3; i++) {
    const altura = alturas[(quadro + i * 2) % alturas.length];
    bloco('#2d4561', 9 + i * 5, 15, 3, 8);
    bloco('#92beff', 9 + i * 5, 23 - altura, 3, altura);
  }
  bloco('#ffb56f', 11, 27, 2, 1);
}

// Bateria de cobre horizontal com terminal lateral e células de carga sequenciais.
function desenharCarga(contexto, quadro) {
  const bloco = pincelDoVisor(contexto);
  bloco('#d49b73', 28, 12, 4, 8);
  bloco('#633c32', 29, 18, 3, 2);
  bloco('#8a4b34', 0, 6, 29, 21);
  bloco('#e2a37b', 1, 6, 27, 2);
  bloco('#4d2f2b', 1, 24, 27, 2);
  bloco('#301f25', 3, 9, 23, 14);
  escreverNoVisor(bloco, 'CARGA', '#ffd0a0', 10, 15);
  for (let i = 0; i < 4; i++) {
    const acesa = i <= Math.floor(quadro / 2) % 4;
    bloco(acesa ? '#ffa450' : '#714439', 5 + i * 5, 20, 4, 2);
  }
}

// As posições correspondem aos quatro cantos do perímetro no seletor.
const paineisDosCantos = new Map([
  [0, desenharSinal], [3, desenharRadar], [8, desenharDiagnostico], [11, desenharCarga],
]);

function criarPainelDoCanto(indice, linha, coluna) {
  const painel = document.createElement('div');
  painel.className = 'painel-canto';
  painel.style.gridArea = linha + ' / ' + coluna;
  painel.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  painel.append(canvas);
  const contexto = canvas.getContext('2d');

  return {
    painel,
    desenhar(quadro) {
      contexto.clearRect(0, 0, canvas.width, canvas.height);
      paineisDosCantos.get(indice)(contexto, quadro);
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
