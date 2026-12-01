// Distribui os botões no perímetro da grade 4 × 4 e conecta as entradas do usuário.
const posicoesDoPerimetro = [
  [1, 1], [1, 2], [1, 3], [1, 4],
  [2, 1], [2, 4], [3, 1], [3, 4],
  [4, 1], [4, 2], [4, 3], [4, 4],
];

function iniciarSeletor(grade, nomes, mostrarPrevia) {
  const paineisDecorativos = [];
  const fases = nomes.flatMap((nome, indice) => {
    const [linha, coluna] = posicoesDoPerimetro[indice];
    if (paineisDosCantos.has(indice)) {
      const painel = criarPainelDoCanto(indice, linha, coluna);
      paineisDecorativos.push(painel);
      grade.append(painel.painel);
      return [];
    }
    const botao = document.createElement('button');
    const canvas = document.createElement('canvas');
    botao.type = 'button';
    botao.className = 'stage';
    botao.style.gridArea = linha + ' / ' + coluna;
    botao.style.setProperty('--slot', indice);
    botao.setAttribute('aria-label', nome);
    canvas.width = canvas.height = 16;
    canvas.setAttribute('aria-hidden', 'true');
    desenharIcone(canvas, indice);
    botao.append(canvas);
    grade.append(botao);
    return [{botao, nome, indice, linha, coluna}];
  });
  animarPaineisDosCantos(paineisDecorativos);

  function selecionar(indice) {
    const fase = fases[indice];
    if (fase.botao.hasAttribute('data-current')) return;
    fases.forEach(({botao}, posicao) => {
      const ativo = posicao === indice;
      botao.toggleAttribute('data-current', ativo);
      botao.setAttribute('aria-pressed', String(ativo));
    });
    mostrarPrevia(fase.indice, fase.nome);
  }

  fases.forEach(({botao, linha, coluna}, indice) => {
    botao.addEventListener('click', () => selecionar(indice));
    botao.addEventListener('focus', () => selecionar(indice));
    botao.addEventListener('pointerenter', evento => {
      if (evento.pointerType === 'mouse') selecionar(indice);
    });

    botao.addEventListener('keydown', evento => {
      const direcoes = {ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1]};
      if (!Object.hasOwn(direcoes, evento.key)) return;
      const direcao = direcoes[evento.key];
      if (evento.altKey || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
      evento.preventDefault();
      const [deltaLinha, deltaColuna] = direcao;
      // Procura o próximo botão na mesma linha ou coluna, pulando o monitor.
      for (let passo = 1; passo < 4; passo++) {
        const destino = fases.findIndex(fase =>
          fase.linha === linha + deltaLinha * passo && fase.coluna === coluna + deltaColuna * passo);
        if (destino >= 0) {
          fases[destino].botao.focus();
          break;
        }
      }
    });
  });

  selecionar(0);
}
