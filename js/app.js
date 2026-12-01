// Liga o mapa de ícones ao monitor central quando a página termina de carregar.
const grade = document.querySelector('.stages');
const mostrarPrevia = criarPrevia(document.querySelector('.preview'));
iniciarSeletor(grade, conteudoDasFases, mostrarPrevia);
