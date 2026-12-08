import { escreverNoVisor, pincelDoVisor } from '../pincel-visor.js';

// Radar octogonal com retícula, alvo e uma linha que gira em oito passos.
export function desenharRadar(contexto, quadro) {
  const bloco = pincelDoVisor(contexto);
  bloco('#7799b4', 8, 1, 16, 2);
  bloco('#526d8d', 5, 3, 22, 20);
  bloco('#526d8d', 3, 6, 26, 14);
  bloco('#102e49', 7, 4, 18, 18);
  bloco('#102e49', 5, 7, 22, 12);
  bloco('#31566b', 6, 12, 20, 1);
  bloco('#31566b', 15, 5, 1, 15);
  const direcoes = [[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
  const [dx, dy] = direcoes[quadro % direcoes.length];
  for (let passo = 0; passo < 7; passo++) {
    bloco('#7adfff', 15 + dx * passo, 12 + dy * passo, 1, 1);
  }
  bloco('#ffad6a', 19, 7, 2, 2);
  bloco('#0b1c32', 4, 20, 24, 12);
  bloco('#4e708e', 5, 30, 22, 1);
  escreverNoVisor(bloco, 'RADAR', '#a7e8ff', 20);
}
