# Engenharia do Produto

Site da disciplina Engenharia do Produto (Departamento de Engenharia de Produção, Centro de Tecnologia, UFPB), do professor Marcel de Gois Pinto.

- `index.html`, `css/site.css`, `js/site.js`: estrutura, estilo e comportamento.
- `js/dados.js`: todo o conteúdo (aulas, textos das seções, frases do topo, contatos). Para atualizar o site, edite só este arquivo.
- `img/<aula>/NN.jpg`: slides de cada aula.

Site estático, sem dependências. Publicado pelo GitHub Pages a partir da branch `main`.

## Controle das aulas pelo celular

Dentro de uma aula, o botão **Controle** (nos ajustes de leitura, ao lado de Escuro e Claro) mostra um QR code. O celular que abrir esse endereço passa a comandar a aula: avançar, voltar, rolar, ir a um tópico, trocar de aula, abrir casos práticos, percorrer os itens das figuras, zoom, tema e paleta.

- `js/controle.js`: lado do computador (botão, painel, execução dos comandos).
- `controle.html`, `css/controle.css`, `js/controle-cel.js`: tela do celular.
- `js/remoto.js`: a ligação entre os dois aparelhos.
- `js/vendor/qrcode.js`: gerador de QR code (qrcode-generator 2.0.4, de Kazuhiko Arase, licença MIT).

Não há servidor próprio. Os dois aparelhos se encontram em retransmissores MQTT públicos e gratuitos (EMQX, HiveMQ, Eclipse e Mosquitto), por WebSocket seguro, e os dois precisam de internet. Tudo o que passa por lá vai cifrado (AES-GCM de 256 bits). A chave do QR code só serve para o pareamento; a chave da sessão de cada aparelho nasce de uma troca ECDH, de modo que quem apenas fotografou o QR code não consegue ler nem enviar comandos. O primeiro aparelho pareia direto; os seguintes (até três, celular ou tablet) mostram um número e esperam o professor clicar em **Aceitar** no computador. **Novo código** desfaz os pareamentos.
