// Cada canto tem uma silhueta própria. As funções desenham em uma grade de 24 × 24.
function retangulo(contexto, cor, x, y, largura, altura) {
  contexto.fillStyle = cor;
  contexto.fillRect(x, y, largura, altura);
}

function desenharSinal(contexto, quadro) {
  const bloco = (...args) => retangulo(contexto, ...args);
  bloco('#273e55', 1, 5, 22, 15);
  bloco('#90b5cd', 2, 4, 20, 2);
  bloco('#0a202e', 3, 7, 14, 10);
  bloco('#31566c', 3, 12, 14, 1);
  bloco('#ffc17d', 19, 8, 2, 2);
  bloco('#678ca1', 19, 12, 2, 4);
  const onda = [12, 12, 11, 8, 10, 14, 12];
  onda.forEach((_, coluna) => {
    const y = onda[(coluna + quadro) % onda.length];
    bloco('#8df9ee', 3 + coluna * 2, y, 2, 1);
  });
}

function desenharRadar(contexto, quadro) {
  // Uma borda octogonal envolve a varredura, desenhada em passos discretos.
  const bloco = (...args) => retangulo(contexto, ...args);
  bloco('#476b83', 5, 3, 14, 18);
  bloco('#476b83', 3, 5, 18, 14);
  bloco('#103445', 6, 5, 12, 14);
  bloco('#103445', 5, 6, 14, 12);
  bloco('#28566c', 6, 11, 12, 1);
  bloco('#28566c', 11, 6, 1, 12);
  const direcoes = [[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
  const [dx, dy] = direcoes[quadro % direcoes.length];
  for (let passo = 0; passo < 6; passo++) {
    bloco('#81ebdf', 11 + dx * passo, 11 + dy * passo, 1, 1);
  }
  bloco('#ffab65', 15, 8, 2, 2);
}

function desenharDiagnostico(contexto, quadro) {
  const bloco = (...args) => retangulo(contexto, ...args);
  bloco('#43657e', 4, 3, 16, 19);
  bloco('#a8c3d3', 5, 3, 14, 1);
  bloco('#0c2237', 6, 6, 12, 12);
  bloco('#ff9c54', 7, 19, 2, 1);
  bloco('#5e92ae', 14, 19, 3, 1);
  const alturas = [2, 4, 6, 7, 5, 3];
  for (let coluna = 0; coluna < 3; coluna++) {
    const altura = alturas[(quadro + coluna * 2) % alturas.length];
    bloco('#89deff', 7 + coluna * 4, 16 - altura, 2, altura);
  }
}

function desenharEnergia(contexto, quadro) {
  const bloco = (...args) => retangulo(contexto, ...args);
  bloco('#c1875e', 20, 10, 2, 4);
  bloco('#8b5139', 2, 7, 19, 11);
  bloco('#dc9a6b', 3, 7, 17, 1);
  bloco('#291d25', 4, 9, 15, 7);
  for (let segmento = 0; segmento < 4; segmento++) {
    const cor = segmento <= quadro % 4 ? '#ffae5e' : '#684234';
    bloco(cor, 5 + segmento * 3, 10, 2, 5);
  }
}

const paineisDosCantos = new Map([
  [0, desenharSinal], [3, desenharRadar], [8, desenharDiagnostico], [11, desenharEnergia],
]);

function criarPainelDoCanto(indice, linha, coluna) {
  const painel = document.createElement('div');
  painel.className = 'painel-canto';
  painel.style.gridArea = linha + ' / ' + coluna;
  painel.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 24;
  painel.append(canvas);
  const contexto = canvas.getContext('2d');

  return {
    painel,
    desenhar(quadro) {
      contexto.clearRect(0, 0, 24, 24);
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
