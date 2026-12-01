// Sprites originais em uma grade de 32 × 32. Os nomes da paleta indicam o material.
const paletaDosChefes = {
  sombra: '#10182c', ferro: '#2e4560', azul: '#407dbc', luz: '#98dbf6',
  cobre: '#a75938', laranja: '#f49c54', brilho: '#ffdb9c', papel: '#c0d9da',
};

const spritesDosChefes = {
  piloto(bloco, quadro) {
    // Capacete inclinado em três quartos, com viseira e o C na proteção lateral.
    const face = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);
    face('sombra', 0,32, 0,24, 5,20, 3,14, 4,8, 9,2, 19,0, 26,2, 31,9, 30,16, 32,20, 29,26, 32,30, 32,32);
    face('ferro', 0,25, 8,20, 21,21, 30,26, 32,32, 0,32);
    face('azul', 0,28, 6,25, 12,25, 18,32, 0,32);
    face('luz', 2,28, 6,25, 10,25, 12,27, 4,29);
    face('azul', 5,10, 9,5, 16,2, 24,3, 28,6, 30,10, 26,13, 21,11, 15,7, 11,8, 9,14, 7,19);
    face('luz', 8,8, 15,3, 23,3, 27,5, 17,5, 13,7, 10,12, 6,14);
    face('ferro', 13,9, 19,10, 24,14, 29,12, 30,17, 28,19, 31,21, 28,25, 20,26, 13,22);
    face('cobre', 9,11, 14,9, 17,11, 17,21, 14,24, 9,22, 7,17);
    face('laranja', 9,12, 14,10, 15,13, 15,21, 12,22, 9,20);
    bloco('sombra', 10,14, 4,1); bloco('sombra', 10,15, 1,4); bloco('sombra', 10,19, 4,1);
    face('sombra', 16,11, 23,14, 29,12, 28,17, 24,20, 19,18, 17,16);
    if (quadro !== 3) {
      face('luz', 18,13, 23,15, 28,13, 27,16, 24,18, 20,17);
      bloco('brilho', 24,15, 3,1);
    }
    face('azul', 16,22, 22,23, 29,21, 28,24, 23,26, 18,25);
    bloco('laranja', 23,28, 5,2);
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
    // Articulações e pinças espelhadas deixam a silhueta legível de frente.
    const face = (cor, ...pontos) => poligonoEmPixels(bloco, cor, pontos);
    const abertura = [0, 0, 1, 2, 2, 1][quadro % 6];

    for (const direita of [false, true]) {
      const lado = (cor, ...pontos) => face(cor, ...pontos.map((valor, i) =>
        direita && i % 2 === 0 ? 32 - valor : valor
      ));

      // Pernas em dois planos, com placas douradas protegendo os segmentos externos.
      lado('sombra', 12,22, 7,21, 4,22, 1,26, 0,31, 2,31, 4,27, 7,26, 10,27, 13,25);
      lado('ferro', 11,22, 6,22, 3,24, 2,28, 4,26, 7,24, 10,25);
      lado('sombra', 10,24, 6,25, 5,29, 5,32, 7,32, 7,29, 9,27, 12,27);
      lado('laranja', 12,22, 8,22, 7,24, 9,25, 12,24);
      lado('brilho', 5,23, 3,24, 2,27, 4,26);
      lado('cobre', 7,26, 6,29, 7,30, 8,28);

      // O braço escuro sobe até o punho blindado da pinça.
      lado('sombra', 12,20, 8,16, 6,11, 2,10, 1,14, 4,19, 9,23, 12,23);
      lado('ferro', 10,20, 5,17, 3,13, 5,12, 7,16, 11,19);
      lado('azul', 4,14, 5,13, 7,16, 6,17);
      lado('cobre', 3,12, 5,11, 7,13, 5,15, 3,14);

      // A mandíbula superior abre para cima. Os dentes ficam voltados para a fenda.
      lado('sombra', 4,8, 7,4-abertura, 11,2-abertura, 15,3-abertura, 13,6-abertura, 9,8, 7,11);
      lado('ferro', 7,6, 11,3-abertura, 14,3-abertura, 12,5-abertura, 9,7);
      lado('brilho', 9,5-abertura, 11,4-abertura, 12,4-abertura, 11,6-abertura);
      lado('sombra', 3,10, 6,7, 10,8, 14,6, 13,10, 9,12, 6,14);
      lado('ferro', 8,9, 12,7, 13,7, 12,9, 9,11);
      lado('cobre', 1,11, 3,7, 6,5, 9,8, 8,12, 5,14, 2,13);
      lado('laranja', 2,10, 4,7, 6,6, 8,8, 6,11, 3,12);
      lado('brilho', 3,9, 5,7, 6,7, 5,9, 3,10);
    }

    // Carapaça facetada e dois olhos elevados sobre o visor escuro.
    face('sombra', 8,19, 10,14, 14,12, 19,12, 22,14, 24,19, 22,25, 18,29, 13,28, 9,25);
    face('ferro', 10,22, 13,21, 19,21, 22,22, 20,26, 17,28, 14,27, 11,25);
    face('cobre', 9,19, 11,15, 14,13, 19,13, 22,16, 23,19, 21,23, 18,23, 16,21, 13,24, 10,23);
    face('laranja', 10,18, 12,15, 15,14, 19,14, 21,16, 20,19, 17,20, 13,19, 11,21);
    face('brilho', 12,16, 15,14, 19,14, 20,15, 18,16, 15,16, 13,18);
    face('sombra', 12,18, 15,19, 18,19, 21,17, 20,20, 17,21, 14,21);
    bloco('luz', 14,19, 2,1);
    bloco('luz', 18,19, 2,1);
    bloco('ferro', 13,11, 1,3);
    bloco('ferro', 19,11, 1,3);
    bloco('sombra', 12,9, 3,3);
    bloco('sombra', 18,9, 3,3);
    bloco('brilho', 13,10, 1,1);
    bloco('brilho', 19,10, 1,1);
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

// Preenche polígonos linha a linha para manter as diagonais no estilo pixel art.
function poligonoEmPixels(bloco, cor, pontos) {
  const vertices = [];
  for (let i = 0; i < pontos.length; i += 2) {
    vertices.push([pontos[i], pontos[i + 1]]);
  }
  const alturas = vertices.map(([, y]) => y);
  for (let y = Math.min(...alturas); y < Math.max(...alturas); y++) {
    const cortes = [];
    const linha = y + .5;
    vertices.forEach(([x1, y1], i) => {
      const [x2, y2] = vertices[(i + 1) % vertices.length];
      if ((y1 > linha) !== (y2 > linha)) {
        cortes.push(x1 + (linha - y1) * (x2 - x1) / (y2 - y1));
      }
    });
    cortes.sort((a, b) => a - b);
    for (let i = 0; i < cortes.length; i += 2) {
      const inicio = Math.ceil(cortes[i] - .5);
      const fim = Math.ceil(cortes[i + 1] - .5);
      if (fim > inicio) bloco(cor, inicio, y, fim - inicio, 1);
    }
  }
}

// O botão usa o retrato recortado. O monitor mostra o corpo inteiro e os efeitos.
function desenharChefe(canvas, fase, quadro = 0, retrato = false) {
  const recortar = retrato && !fase.retratoAproximado;
  const tamanho = recortar ? 24 : 32;
  if (canvas.width !== tamanho || canvas.height !== tamanho) {
    canvas.width = canvas.height = tamanho;
  }
  const contexto = canvas.getContext('2d');
  contexto.clearRect(0, 0, tamanho, tamanho);
  const deslocamento = recortar ? 4 : 0;
  spritesDosChefes[fase.arte]((cor, x, y, largura, altura) => {
    contexto.fillStyle = paletaDosChefes[cor];
    contexto.fillRect(x - deslocamento, y - deslocamento, largura, altura);
  }, quadro);
}
