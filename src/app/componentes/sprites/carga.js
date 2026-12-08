import { escreverNoVisor, pincelDoVisor } from '../pincel-visor.js';

// Bateria de cobre horizontal com terminal lateral e células de carga sequenciais.
export function desenharCarga(contexto, quadro) {
  const bloco = pincelDoVisor(contexto);
  bloco('#d49b73', 28, 12, 4, 8);
  bloco('#633c32', 29, 18, 3, 2);
  bloco('#8a4b34', 0, 6, 29, 21);
  bloco('#e2a37b', 1, 6, 27, 2);
  bloco('#4d2f2b', 1, 24, 27, 2);
  bloco('#301f25', 3, 9, 23, 14);
  escreverNoVisor(bloco, 'CARGA', '#ffd0a0', 10, 15);
  for (let i = 0; i < 4; i++) {
    const acesa = i <= Math.floor(quadro / 2) % 4;
    bloco(acesa ? '#ffa450' : '#714439', 5 + i * 5, 20, 4, 2);
  }
}
