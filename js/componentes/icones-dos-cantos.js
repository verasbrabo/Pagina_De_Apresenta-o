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
