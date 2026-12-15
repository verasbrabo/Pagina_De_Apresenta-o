### Apollo · Atendimento Beira-Mar

Na praia, o endereço de entrega pode ser “o guarda-sol azul perto do mar”. Como encontrar a pessoa certa entre dezenas de guarda-sóis parecidos?

Esse foi o ponto de partida do **Apollo**, nosso trabalho de conclusão de curso na Fatec São Caetano do Sul. Desenvolvi o projeto com **Raphael Takeuchi e Leonardo Briolli Bueno**, sob orientação do professor **Flávio Viotti**. Criamos dois aplicativos que compartilham uma API para conectar o banhista, o quiosque e a equipe de entrega.

#### Do cardápio até a areia

1. **Escolha do quiosque.** O cliente vê os estabelecimentos próximos, consulta o cardápio, escolhe acompanhamentos e monta o carrinho. Antes de aceitar o pedido, a API confere o horário de funcionamento e o raio de atendimento.
2. **Confirmação e preparo.** O quiosque recebe uma notificação e decide se pode atender. Se aceitar, a equipe atualiza o andamento e o cliente acompanha o preparo pelo celular.
3. **Saída para entrega.** Um funcionário assume o pedido. Cada entregador pode conduzir uma entrega ativa por vez. O aplicativo do quiosque começa a enviar a localização, e o cliente acompanha o trajeto no mapa.
4. **Encontro e avaliação.** O cliente informa um código de quatro caracteres. Depois da validação, a equipe conclui a entrega e o cliente pode avaliar o atendimento com uma nota de 1 a 5 e um comentário.

#### Como encontrar o cliente nos metros finais

O **GPS** mostra o percurso do entregador. O celular que iniciou a entrega envia coordenadas para a API, que descarta pontos de outros aparelhos e deslocamentos incompatíveis com o trajeto. A API transmite as novas posições ao aplicativo do cliente por **Server-Sent Events (SSE)**. Assim, o mapa recebe atualizações sem precisar consultar o servidor a cada instante.

Perto do destino, a pergunta muda de “onde está o entregador?” para “qual destas pessoas fez o pedido?”. O aplicativo do cliente anuncia um identificador por **Bluetooth Low Energy (BLE)**. O aparelho do entregador mede a intensidade do sinal recebido, o RSSI, e estima a proximidade em cinco faixas, de fora de alcance até no local.

Cada mudança de faixa gera uma notificação. Como o sinal indica proximidade e pode oscilar, a confirmação final depende do **código de entrega**. Essa separação foi uma das decisões mais importantes do projeto. O mapa ajuda a acompanhar o trajeto, o Bluetooth orienta o encontro e o código confirma o recebimento.

#### O que acontece quando o plano muda

- **Cancelamento.** O cliente pode cancelar assim que faz o pedido ou depois do aceite. Durante o preparo ou a entrega, o cancelamento fica disponível após 30 minutos contados desde o início do preparo.
- **Desconto.** Cada cliente pode usar um cupom uma vez. Se o quiosque recusar o pedido ou houver cancelamento, o sistema devolve o benefício.
- **Pagamento na entrega.** O cliente escolhe Pix, dinheiro, crédito ou débito. Para dinheiro, a API verifica o valor informado e calcula o troco. Para cartão, a equipe sabe que precisa levar a maquininha. O pagamento passa de pendente para pago na finalização.
- **Balcão.** A equipe também pode registrar pedidos internos com leitura de uma etiqueta por QR Code. Como o cliente já está no quiosque, o funcionário pode finalizar o atendimento diretamente.

#### Por dentro dos aplicativos e da API

Os dois aplicativos usam **Flutter e Dart**. A interface é organizada por funcionalidade, com Riverpod para o estado e go_router para a navegação. Os repositórios e serviços concentram a comunicação com a API. No cliente, o mapa apresenta a entrega. No quiosque, a equipe gerencia o cardápio, as categorias, os funcionários, os cupons e o histórico de vendas.

Na API em **Java 17 e Spring Boot**, os controladores recebem as requisições REST, os serviços aplicam as regras do negócio e os repositórios usam Spring Data JPA para gravar os dados no **MySQL**. Um pedido relaciona o cliente, o quiosque, os itens, o pagamento e os pontos de rastreamento da entrega.

O Spring Security usa tokens JWT para identificar as sessões. Cliente e equipe têm acessos separados. O gerente herda as permissões dos funcionários, e o proprietário também tem as permissões do gerente. O **Firebase Cloud Messaging** avisa sobre novos pedidos e mudanças na proximidade da entrega.

#### Testes e próximos passos

O projeto inclui testes para o carrinho, cupons e permissões no aplicativo do cliente, para GPS e Bluetooth no aplicativo do quiosque e para as regras de pagamento e rastreamento na API.

Uma próxima etapa que proponho é comparar as faixas de proximidade em celulares diferentes, com pessoas e obstáculos entre os aparelhos. Também vale simular quedas de conexão durante a entrega e verificar se o mapa volta a exibir a posição correta quando a rede retorna.

<!-- Para incluir capturas, salve os arquivos nesta pasta e use a sintaxe ![Descrição da tela](arquivo.png). -->
