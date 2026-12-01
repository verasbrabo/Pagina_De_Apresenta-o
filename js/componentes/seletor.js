// Distribui os botões no perímetro da grade 4 × 4 e conecta as entradas do usuário.
const posicoesDoPerimetro = [
  [1, 1], [1, 2], [1, 3], [1, 4],
  [2, 1], [2, 4], [3, 1], [3, 4],
  [4, 1], [4, 2], [4, 3], [4, 4],
];

function iniciarSeletor(grade, nomes, mostrarPrevia) {
  const botoes = nomes.map((nome, indice) => {
    const [linha, coluna] = posicoesDoPerimetro[indice];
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
    return botao;
  });

  function selecionar(indice) {
    if (botoes[indice].hasAttribute('data-current')) return;
    botoes.forEach((botao, posicao) => {
      const ativo = posicao === indice;
      botao.toggleAttribute('data-current', ativo);
      botao.setAttribute('aria-pressed', String(ativo));
    });
    mostrarPrevia(indice, nomes[indice]);
  }

  botoes.forEach((botao, indice) => {
    botao.addEventListener('click', () => selecionar(indice));
    botao.addEventListener('focus', () => selecionar(indice));
    botao.addEventListener('pointerenter', evento => {
      if (evento.pointerType === 'mouse') selecionar(indice);
    });

    botao.addEventListener('keydown', evento => {
      const direcoes = {ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1]};
      const direcao = direcoes[evento.key];
      if (!direcao || evento.altKey || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
      evento.preventDefault();
      const [linha, coluna] = posicoesDoPerimetro[indice];
      const [deltaLinha, deltaColuna] = direcao;
      // Procura o próximo botão na mesma linha ou coluna, pulando o monitor.
      for (let passo = 1; passo < 4; passo++) {
        const destino = posicoesDoPerimetro.findIndex(([l, c]) =>
          l === linha + deltaLinha * passo && c === coluna + deltaColuna * passo);
        if (destino >= 0) {
          botoes[destino].focus();
          break;
        }
      }
    });
  });

  selecionar(0);
}
