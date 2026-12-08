export interface Fase {
  secao: string;
  chefe: string;
  arte: string;
  retratoAproximado?: boolean;
  imagemDoRetrato?: string;
}

// A chave indica o quadrado no perímetro. Os quatro cantos ficam com os visores decorativos.
export const conteudoDasFases = new Map<number, Fase>([
  [1, {secao: 'Sobre mim', chefe: 'Cauã', arte: 'caua', retratoAproximado: true, imagemDoRetrato: 'sprites/caua.png'}],
  [2, {secao: 'Projeto em destaque', chefe: 'Guardião de Cobre', arte: 'guardiao', retratoAproximado: true}],
  [4, {secao: 'Habilidades', chefe: 'Mecânico Tríplice', arte: 'mecanico', retratoAproximado: true}],
  [5, {secao: 'Projetos', chefe: 'Caranguejo de Oficina', arte: 'caranguejo', retratoAproximado: true}],
  [6, {secao: 'Trajetória', chefe: 'Escalador de Trilhos', arte: 'escalador', retratoAproximado: true}],
  [7, {secao: 'Laboratório', chefe: 'Protótipo de Uma Roda', arte: 'prototipo', retratoAproximado: true}],
  [9, {secao: 'Currículo', chefe: 'Arquivista Matricial', arte: 'arquivista', retratoAproximado: true}],
  [10, {secao: 'Contato', chefe: 'Morcego de Rádio', arte: 'morcego', retratoAproximado: true}],
]);
