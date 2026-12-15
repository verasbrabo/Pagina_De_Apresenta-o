// Conteúdo pessoal compartilhado pelas seções e pelos links externos.
export const perfil = {
  nome: 'Cauã Veras Pereira',
  email: 'cauaveras93@gmail.com',
  github: 'https://github.com/verasbrabo',
  linkedin: 'https://www.linkedin.com/in/cauaveras-perfil/',
  curriculo: 'portfolio/caua-veras-pereira.pdf',
  sobre: [
    'Estudo Análise e Desenvolvimento de Sistemas na Fatec São Caetano do Sul. Gosto de acompanhar o caminho que um pedido faz, do toque na tela até o registro no banco de dados.',
    'No Apollo, meu TCC em equipe, esse caminho termina na areia da praia. Usamos Flutter e Java para conectar quem faz o pedido ao quiosque e ajudar o entregador a encontrar o cliente.',
    'Busco um estágio em desenvolvimento de software, com interesse em back-end e aplicativos móveis.',
  ],
};

export const habilidades = [
  { area: 'Back-end', itens: ['Java', 'Spring Boot', 'JPA / Hibernate', 'APIs REST'] },
  { area: 'Mobile', itens: ['Flutter', 'Dart', 'Riverpod', 'Firebase Messaging'] },
  { area: 'Dados', itens: ['MySQL', 'PostgreSQL', 'SQL Server', 'SQLite'] },
  { area: 'Web e automação', itens: ['Angular', 'TypeScript', 'Python', 'VBScript'] },
];

export const trajetoria = [
  { periodo: '2024', titulo: 'Ingresso na Fatec São Caetano do Sul',
    texto: 'Comecei a graduação em Análise e Desenvolvimento de Sistemas. Nos projetos acadêmicos, trabalhei com pedidos de produtos, controle de comandas e registro de despesas.' },
  { periodo: 'Set 2025', titulo: 'Java e orientação a objetos',
    texto: 'Concluí o curso Java Completo da Udemy, com mais de 50 horas de estudo. Pratiquei a modelagem de classes e a organização do código em projetos Java.' },
  { periodo: 'TCC', titulo: 'Apollo · Atendimento Beira-Mar',
    texto: 'Em equipe, desenvolvi um sistema de atendimento para quiosques. O trabalho reuniu dois aplicativos móveis, uma API em Java e o desafio de localizar pessoas na praia.' },
  { periodo: '2027', titulo: 'Previsão de conclusão',
    texto: 'Graduação em Análise e Desenvolvimento de Sistemas pela Fatec São Caetano do Sul.' },
];

export const experimentos = [
  { titulo: 'Transações em Java', repositorio: 'Estudando-DAOs',
    texto: 'Como desfazer uma alteração se a operação seguinte falhar? Experimentei controlar transações com commit e rollback em JDBC.' },
  { titulo: 'Questionário em Flutter', repositorio: 'Perguntas-Respostas',
    texto: 'Cada resposta muda a pontuação. Usei esse fluxo para praticar a atualização da interface, a tela de resultado e o reinício da partida.' },
  { titulo: 'Lógica em Python', repositorio: 'Beecrownd',
    texto: 'Reuni soluções de exercícios de lógica para praticar a leitura de entradas e a construção de algoritmos em Python.' },
];
