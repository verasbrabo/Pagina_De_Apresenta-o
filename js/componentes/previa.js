// Mostra o chefe ativo no monitor. As legendas só mudam ao selecionar outra fase.
function criarPrevia(painel) {
  const canvas = painel.querySelector('canvas');
  const nome = painel.querySelector('.preview-chefe');
  const secao = painel.querySelector('.preview-secao');
  const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
  let fase;
  let quadro = 0;
  let intervalo;

  function atualizarAnimacao() {
    clearInterval(intervalo);
    if (!fase) return;
    quadro = 0;
    desenharChefe(canvas, fase);
    if (!movimentoReduzido.matches) {
      intervalo = setInterval(() => desenharChefe(canvas, fase, ++quadro % 12), 200);
    }
  }

  movimentoReduzido.addEventListener('change', atualizarAnimacao);
  return function mostrarPrevia(proximaFase) {
    fase = proximaFase;
    nome.textContent = fase.chefe;
    secao.textContent = fase.secao;
    atualizarAnimacao();
  };
}
