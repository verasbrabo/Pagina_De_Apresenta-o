// Atualiza o monitor central com o ícone ampliado e seu nome provisório.
function criarPrevia(painel) {
  const canvas = painel.querySelector('canvas');
  const legenda = painel.querySelector('figcaption');

  return function mostrarPrevia(indice, nome) {
    desenharIcone(canvas, indice);
    legenda.textContent = nome;
  };
}
