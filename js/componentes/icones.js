// Sprites originais em uma grade de 32 × 32. Os nomes da paleta indicam o material.
const paletaDosChefes = {
  sombra: '#10182c', ferro: '#2e4560', azul: '#407dbc', luz: '#98dbf6',
  cobre: '#a75938', laranja: '#f49c54', brilho: '#ffdb9c', papel: '#c0d9da',
};

const spritesDosChefes = {
  piloto(bloco, quadro) {
    // Capacete pessoal com a letra C e visor que pisca.
    bloco('sombra', 3, 23, 26, 8); bloco('ferro', 5, 23, 22, 6);
    bloco('sombra', 5, 8, 22, 16); bloco('azul', 7, 5, 18, 18);
    bloco('ferro', 10, 3, 13, 3); bloco('luz', 10, 5, 13, 2);
    bloco('sombra', 12, 10, 15, 8); bloco('luz', 14, 11, 12, quadro === 3 ? 2 : 5);
    bloco('cobre', 6, 10, 6, 10); bloco('laranja', 7, 11, 4, 8);
    bloco('sombra', 8, 13, 3, 1); bloco('sombra', 8, 14, 1, 3); bloco('sombra', 8, 17, 3, 1);
    bloco('azul', 19, 18, 7, 4); bloco('luz', 22, 19, 3, 1); bloco('laranja', 14, 25, 5, 2);
  },

  guardiao(bloco, quadro) {
    // Corpo maciço com quatro luzes e um seletor em miniatura no peito.
    bloco('sombra', 2, 9, 28, 20); bloco('cobre', 3, 9, 7, 16); bloco('cobre', 22, 9, 7, 16);
    bloco('laranja', 3, 9, 7, 2); bloco('laranja', 22, 9, 7, 2);
    bloco('ferro', 9, 10, 14, 17); bloco('cobre', 11, 4, 10, 7);
    bloco('brilho', 13, 6, 6, 2); bloco('laranja', 10, 13, 12, 11);
    bloco('sombra', 11, 14, 10, 9); bloco('azul', 14, 16, 4, 5);
    [[12,15],[18,15],[12,20],[18,20]].forEach(([x,y], i) => bloco(i === quadro ? 'brilho' : 'cobre', x, y, 2, 2));
    bloco('ferro', 8, 27, 6, 3); bloco('ferro', 18, 27, 6, 3);
  },

  mecanico(bloco, quadro) {
    // Três braços de oficina com terminais diferentes e luz no braço ativo.
    bloco('sombra', 10, 12, 12, 17); bloco('azul', 11, 11, 10, 14);
    bloco('laranja', 12, 8, 8, 4); bloco('luz', 13, 9, 6, 2);
    bloco('ferro', 5, 13, 7, 4); bloco('ferro', 4, 7, 3, 9);
    bloco('ferro', 20, 13, 6, 4); bloco('ferro', 24, 16, 3, 10);
    bloco('ferro', 15, 4, 3, 5); bloco('ferro', 17, 3, 7, 3);
    const pontas = [[2, 4, 5, 4], [23, 2, 5, 5], [23, 25, 6, 4]];
    pontas.forEach(([x,y,w,h], i) => bloco(quadro % 3 === i ? 'brilho' : 'cobre', x, y, w, h));
    bloco('sombra', 3, 4, 2, 2); bloco('sombra', 26, 26, 3, 1);
    bloco('laranja', 13, 17, 6, 3); bloco('ferro', 8, 27, 16, 3);
  },

  escalador(bloco, quadro) {
    // Besouro de trilho. O casco sobe e as três paradas se iluminam.
    bloco('ferro', 5, 2, 2, 28); bloco('ferro', 26, 2, 2, 28);
    [6, 15, 24].forEach((y, i) => bloco(quadro % 3 === i ? 'brilho' : 'cobre', 4, y, 4, 2));
    const y = 8 - (quadro % 3) * 2;
    bloco('sombra', 9, y + 4, 14, 16); bloco('cobre', 10, y + 2, 12, 16);
    bloco('laranja', 12, y + 1, 8, 4); bloco('sombra', 15, y + 6, 2, 11);
    bloco('ferro', 7, y + 7, 5, 3); bloco('ferro', 21, y + 7, 5, 3);
    bloco('ferro', 8, y + 13, 4, 3); bloco('ferro', 21, y + 13, 4, 3);
    bloco('luz', 13, y + 3, 2, 2); bloco('luz', 17, y + 3, 2, 2);
  },

  caranguejo(bloco, quadro) {
    // Robô baixo e largo, com pinças e um cartucho que sai do compartimento.
    bloco('sombra', 5, 17, 22, 11); bloco('ferro', 8, 13, 16, 11);
    bloco('azul', 10, 10, 12, 5); bloco('sombra', 12, 11, 8, 5);
    bloco('laranja', 15, 6 - quadro % 3, 5, 8); bloco('brilho', 16, 7 - quadro % 3, 3, 1);
    bloco('luz', 11, 17, 10, 2); bloco('cobre', 1, 14, 7, 9); bloco('cobre', 24, 13, 7, 10);
    bloco('laranja', 1, 13, 3, 4); bloco('laranja', 28, 12, 3, 5);
    bloco('sombra', 1, 17, 3, 2); bloco('sombra', 28, 17, 3, 2);
    bloco('ferro', 5, 25, 5, 4); bloco('ferro', 22, 25, 5, 4);
  },

  prototipo(bloco, quadro) {
    // Monociclo com carcaça aberta, cabo solto e uma faísca intermitente.
    bloco('sombra', 12, 22, 10, 9); bloco('azul', 14, 23, 6, 7); bloco('sombra', 16, 24, 2, 5);
    bloco('ferro', 10, 10, 14, 14); bloco('sombra', 13, 12, 10, 9);
    bloco('cobre', 8, 12, 5, 10); bloco('laranja', 13, 15, 7, 2);
    bloco('azul', 9, 5, 15, 7); bloco('luz', 11, 7, 10, 3);
    bloco('cobre', 21, 17, 5, 2); bloco('cobre', 25, 18, 2, 6);
    if (quadro % 2 === 0) {
      bloco('brilho', 24, 24, 5, 1); bloco('laranja', 26, 22, 1, 5);
    }
  },

  arquivista(bloco, quadro) {
    // Esteiras e impressora matricial com papel perfurado saindo pela frente.
    bloco('sombra', 4, 24, 24, 6); bloco('ferro', 5, 25, 22, 3);
    [7, 11, 19, 23].forEach(x => bloco('azul', x, 25, 2, 2));
    bloco('ferro', 6, 8, 20, 16); bloco('azul', 8, 6, 16, 6);
    bloco('luz', 10, 7, 12, 2); bloco('laranja', 21, 13, 3, 2);
    bloco('sombra', 8, 16, 16, 4); bloco('papel', 10, 18, 12, 8 + quadro % 3);
    [20, 23, 26].forEach(y => {
      if (y < 26 + quadro % 3) {
        bloco('ferro', 10, y, 1, 1); bloco('ferro', 21, y, 1, 1);
        bloco('azul', 13, y, 6, 1);
      }
    });
  },

  morcego(bloco, quadro) {
    // Asas de antena, corpo estreito e pulsos de rádio acima das pontas.
    bloco('ferro', 2, 11, 9, 5); bloco('azul', 4, 14, 10, 5);
    bloco('ferro', 21, 11, 9, 5); bloco('azul', 18, 14, 10, 5);
    bloco('sombra', 8, 18, 5, 5); bloco('sombra', 19, 18, 5, 5);
    bloco('sombra', 11, 10, 10, 16); bloco('cobre', 13, 9, 6, 12);
    bloco('luz', 12, 13, 8, 2); bloco('laranja', 15, 19, 2, 5);
    bloco('cobre', 4, 7, 2, 6); bloco('cobre', 26, 7, 2, 6);
    const pulso = quadro % 3;
    bloco('laranja', 3 - pulso, 5 - pulso, 4 + pulso, 1);
    bloco('laranja', 25, 5 - pulso, 4 + pulso, 1);
  },
};

// O botão usa o retrato recortado. O monitor mostra o corpo inteiro e os efeitos.
function desenharChefe(canvas, fase, quadro = 0, retrato = false) {
  const tamanho = retrato ? 24 : 32;
  if (canvas.width !== tamanho || canvas.height !== tamanho) {
    canvas.width = canvas.height = tamanho;
  }
  const contexto = canvas.getContext('2d');
  contexto.clearRect(0, 0, tamanho, tamanho);
  const deslocamento = retrato ? 4 : 0;
  spritesDosChefes[fase.arte]((cor, x, y, largura, altura) => {
    contexto.fillStyle = paletaDosChefes[cor];
    contexto.fillRect(x - deslocamento, y - deslocamento, largura, altura);
  }, quadro);
}
