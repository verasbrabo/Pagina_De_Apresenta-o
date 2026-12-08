import { escreverNoVisor, pincelDoVisor } from '../pincel-visor.js';

// Osciloscópio largo com uma grade e uma onda que percorre a tela.
export function desenharSinal(contexto, quadro) {
  const bloco = pincelDoVisor(contexto);
  bloco('#142638', 1, 6, 30, 22);
  bloco('#6c94a5', 0, 5, 30, 21);
  bloco('#b2d5d7', 1, 5, 28, 1);
  bloco('#0a2230', 2, 7, 26, 17);
  bloco('#26515b', 2, 20, 26, 1);
  escreverNoVisor(bloco, 'SINAL', '#a4ffe3', 8, 15);
  const onda = [20, 20, 21, 19, 18, 20, 22, 21];
  onda.forEach((_, i) => bloco('#6be1c3', 3 + i * 3, onda[(i + quadro) % onda.length], 3, 1));
  bloco('#ffac65', 24, 25, 3, 1);
}
