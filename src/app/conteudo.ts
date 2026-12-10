export interface Fase {
  secao: string;
  rota: string;
  chefe: string;
  arte: string;
  retratoAproximado?: boolean;
  imagemDoRetrato?: string;
}

// A chave indica o quadrado no perímetro. Os quatro cantos ficam com os visores decorativos.
export const conteudoDasFases = new Map<number, Fase>([
  [1, {secao: 'Sobre mim', chefe: 'Cauã', rota: 'sobre-mim', arte: 'caua', retratoAproximado: true, imagemDoRetrato: 'sprites/caua.png'}],
  [2, {secao: 'Projeto em destaque', chefe: 'Guardião de Cobre', rota: 'destaque', arte: 'guardiao', retratoAproximado: true}],
  [4, {secao: 'Habilidades', chefe: 'Mecânico Tríplice', rota: 'habilidades', arte: 'mecanico', retratoAproximado: true}],
  [5, {secao: 'Projetos', chefe: 'Caranguejo de Oficina', rota: 'projetos', arte: 'caranguejo', retratoAproximado: true}],
  [6, {secao: 'Trajetória', chefe: 'Escalador de Trilhos', rota: 'trajetoria', arte: 'escalador', retratoAproximado: true}],
  [7, {secao: 'Laboratório', chefe: 'Protótipo de Uma Roda', rota: 'laboratorio', arte: 'prototipo', retratoAproximado: true}],
  [9, {secao: 'Currículo', chefe: 'Arquivista Matricial', rota: 'curriculo', arte: 'arquivista', retratoAproximado: true}],
  [10, {secao: 'Contato', chefe: 'Morcego de Rádio', rota: 'contato', arte: 'morcego', retratoAproximado: true}],
]);
