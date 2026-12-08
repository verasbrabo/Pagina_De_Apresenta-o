import { desenharCaua } from './sprites/caua.js';
import { desenharGuardiao } from './sprites/guardiao.js';
import { desenharMecanico } from './sprites/mecanico.js';
import { desenharEscalador } from './sprites/escalador.js';
import { desenharCaranguejo } from './sprites/caranguejo.js';
import { desenharPrototipo } from './sprites/prototipo.js';
import { desenharArquivista } from './sprites/arquivista.js';
import { desenharMorcego } from './sprites/morcego.js';

// Sprites originais em uma grade de 32 × 32. Os nomes da paleta indicam o material.
const paletaDosChefes = {
  sombra: '#10182c', ferro: '#2e4560', azul: '#407dbc', luz: '#98dbf6',
  cobre: '#a75938', laranja: '#f49c54', brilho: '#ffdb9c', papel: '#c0d9da',
  cabelo: '#2b2429', cabeloLuz: '#4c3c40', barba: '#684641',
  peleSombra: '#a76850', pele: '#ce946b', peleLuz: '#e7b587',
};

// Liga cada arte da fase ao seu arquivo de sprite.
const spritesDosChefes = {
  caua: desenharCaua,
  guardiao: desenharGuardiao,
  mecanico: desenharMecanico,
  escalador: desenharEscalador,
  caranguejo: desenharCaranguejo,
  prototipo: desenharPrototipo,
  arquivista: desenharArquivista,
  morcego: desenharMorcego,
};

// O botão usa o retrato recortado. O monitor mostra o corpo inteiro e os efeitos.
export function desenharChefe(canvas, fase, quadro = 0, retrato = false) {
  const recortar = retrato && !fase.retratoAproximado;
  const tamanho = recortar ? 24 : 32;
  if (canvas.width !== tamanho || canvas.height !== tamanho) {
    canvas.width = canvas.height = tamanho;
  }
  const contexto = canvas.getContext('2d');
  if (!contexto) return;
  contexto.clearRect(0, 0, tamanho, tamanho);
  const deslocamento = recortar ? 4 : 0;
  spritesDosChefes[fase.arte]((cor, x, y, largura, altura) => {
    contexto.fillStyle = paletaDosChefes[cor];
    contexto.fillRect(x - deslocamento, y - deslocamento, largura, altura);
  }, quadro, retrato);
}
