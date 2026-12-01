// Distribui os botões no perímetro da grade 4 × 4 e conecta as entradas do usuário.
const posicoesDoPerimetro = [
  [1, 1], [1, 2], [1, 3], [1, 4],
  [2, 1], [2, 4], [3, 1], [3, 4],
  [4, 1], [4, 2], [4, 3], [4, 4],
];

function iniciarSeletor(grade, conteudo, mostrarPrevia) {
  const paineisDecorativos = [];
  const fases = posicoesDoPerimetro.flatMap(([linha, coluna], indice) => {
    if (paineisDosCantos.has(indice)) {
      const painel = criarPainelDoCanto(indice, linha, coluna);
      paineisDecorativos.push(painel);
      grade.append(painel.painel);
      return [];
    }
    const fase = conteudo.get(indice);
    const botao = document.createElement('button');
    const canvas = document.createElement('canvas');
    botao.type = 'button';
    botao.className = fase.retratoAproximado ? 'stage stage--retrato' : 'stage';
    botao.style.gridArea = linha + ' / ' + coluna;
    botao.style.setProperty('--slot', indice);
    botao.setAttribute('aria-label', fase.secao + ' · ' + fase.chefe);
    canvas.setAttribute('aria-hidden', 'true');
    desenharChefe(canvas, fase, 0, true);
    botao.append(canvas);
    grade.append(botao);
    return [{botao, fase, linha, coluna}];
  });
  animarPaineisDosCantos(paineisDecorativos);

  function selecionar(indice) {
    const escolha = fases[indice];
    if (escolha.botao.hasAttribute('data-current')) return;
    fases.forEach(({botao}, posicao) => {
      const ativo = posicao === indice;
      botao.toggleAttribute('data-current', ativo);
      botao.setAttribute('aria-pressed', String(ativo));
    });
    mostrarPrevia(escolha.fase);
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
