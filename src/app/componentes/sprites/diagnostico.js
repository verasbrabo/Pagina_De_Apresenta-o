import { escreverNoVisor, pincelDoVisor } from '../pincel-visor.js';

// Módulo vertical de diagnóstico com três medidores independentes.
export function desenharDiagnostico(contexto, quadro) {
  const bloco = pincelDoVisor(contexto);
  bloco('#19263a', 7, 2, 22, 29);
  bloco('#6885a4', 5, 0, 22, 30);
  bloco('#b6cde2', 6, 0, 20, 1);
  bloco('#152941', 7, 3, 18, 24);
  bloco('#405b76', 8, 23, 16, 1);
  escreverNoVisor(bloco, 'DIAG', '#cfdefc', 4);
  const alturas = [3, 4, 7, 5, 6, 2];
  for (let i = 0; i < 3; i++) {
    const altura = alturas[(quadro + i * 2) % alturas.length];
    bloco('#2d4561', 9 + i * 5, 15, 3, 8);
    bloco('#92beff', 9 + i * 5, 23 - altura, 3, altura);
  }
  bloco('#ffb56f', 11, 27, 2, 1);
}
