/* Aulas 08 (Produtos concorrentes), 09 (Contexto de utilização) e 10 (Funções técnicas).
   Texto escrito para o site a partir dos slides do professor; figuras redesenhadas. */
Object.assign(CONTEUDO, {

"07": [
/* 08.1 Pesquisa de produtos concorrentes */
`${LADO(`<p>Analisar os produtos que já existem serve para encontrar as interseções entre o que o mercado oferece e as plataformas propostas pela equipe. O que os concorrentes ensinam, tanto no que acertam quanto no que erram, entra direto no projeto.</p>
<p>A pesquisa seleciona produtos e registra tudo o que for possível sobre eles: diagramas, patentes, manuais, fotos. Alguns produtos podem ser comprados e desmontados, a engenharia reversa.</p>`, FOTO("38029990","Dai Walk","Bengalas com punhos de várias cores e formas"), `O mesmo produto aparece no mercado com muitas variações de punho, material e ajuste.`)}
<table class="ar-tabela">
  <thead><tr><th>Onde procurar</th><th class="c-b">Fonte</th><th class="c-s">O que oferece</th></tr></thead>
  <tbody>
    <tr><th>Catálogos de produtos assistivos</th><td><a href="https://www.eastin.eu/" target="_blank" rel="noopener">EASTIN</a>, <a href="https://hmi-basen.dk/en/" target="_blank" rel="noopener">Hjælpemiddelbasen</a>, <a href="https://www.rehadat-hilfsmittel.de/" target="_blank" rel="noopener">REHADAT</a></td><td>Produtos organizados pela ISO 9999, com fabricante e descrição</td></tr>
    <tr><th>Bases de patentes</th><td><a href="https://busca.inpi.gov.br/pePI/" target="_blank" rel="noopener">INPI</a>, <a href="https://worldwide.espacenet.com/" target="_blank" rel="noopener">Espacenet</a>, <a href="https://patents.google.com/" target="_blank" rel="noopener">Google Patents</a></td><td>Desenhos, reivindicações e o que ainda está protegido</td></tr>
    <tr><th>Mercado</th><td>Lojas, fabricantes, manuais de uso</td><td>Preços, variações e o que o usuário realmente encontra</td></tr>
  </tbody>
</table>
<p>Uma patente é um título temporário de propriedade sobre uma invenção ou um modelo de utilidade, dado pelo Estado. Ela mostra soluções técnicas detalhadas e avisa o que não pode ser copiado. Veja a aula <a href="#aula-01b">02 Inovação</a> para prazos e requisitos.</p>
<!--caso:Como os produtos entraram na lista|Dispositivos de auxílio à marcha-->
<p>No estudo de caso, a pesquisa usou as bases de dados de produtos assistivos, que organizam os produtos pela ISO 9999.</p>
<p>Um produto só entrava na lista se trouxesse alguma novidade em relação aos já escolhidos. Assim a lista cresce em variedade de soluções, e não em número de produtos parecidos.</p>
<!--/caso-->`,

/* 08.2 Organização dos produtos selecionados */
`<p>Os produtos selecionados são organizados por critérios definidos pelo projeto, de modo que as semelhanças e as lacunas fiquem à vista.</p>
<!--caso:200 produtos organizados pela ISO 9999|Dispositivos de auxílio à marcha-->
<p>No estudo de caso, o critério foi a própria ISO 9999. Foram reunidos 200 dispositivos de auxílio à marcha e acessórios.</p>
<div class="ar-hbar">
  <div class="r"><span>Acessórios</span><i style="width:100%"></i><b>127</b></div>
  <div class="r"><span>Manipulados por 1 braço</span><i style="width:37%"></i><b>47</b></div>
  <div class="r sub"><span>Bengalas</span><i style="width:25%"></i><b>32</b></div>
  <div class="r sub"><span>Muletas</span><i style="width:12%"></i><b>15</b></div>
  <div class="r"><span>Manipulados por 2 braços</span><i style="width:20%"></i><b>26</b></div>
  <div class="r sub"><span>Cadeiras de marcha</span><i style="width:8%"></i><b>10</b></div>
  <div class="r sub"><span>Quadros de marcha</span><i style="width:5.5%"></i><b>7</b></div>
  <div class="r sub"><span>Andadores</span><i style="width:4.7%"></i><b>6</b></div>
  <div class="r sub"><span>Mesas de marcha</span><i style="width:2.4%"></i><b>3</b></div>
</div>
<p>O número de acessórios chama a atenção: os usuários completam o produto com o que ele não oferece. Cada tipo de acessório é uma pista de função que falta.</p>
<!--/caso-->`,

/* 08.3 Decomposição estrutural */
`${LADO(`<p>A decomposição estrutural revela como os produtos são construídos: arquiteturas, inovações e soluções. Ela tem três passos. Clique em cada um.</p>`, FOTO("924675","Shane Aldendorff","Câmera desmontada, com as peças arrumadas lado a lado"), `Desmontar e arrumar as peças lado a lado é o jeito mais direto de ver a arquitetura de um produto.`)}
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Decompor: dividir cada produto em sistemas, subsistemas, elementos e peças. Cada nível pode ser responsabilidade de uma equipe de projeto diferente."><b>01</b>Decompor</button>
    <button type="button" data-i="Documentar as interações: para cada par de elementos, registrar se a relação é espacial, de energia, de informação ou de material, e quão importante ela é, de +2 a −2."><b>02</b>Documentar interações</button>
    <button type="button" data-i="Reagrupar em módulos: juntar elementos de vários produtos segundo critérios da equipe, refinando famílias e plataformas."><b>03</b>Reagrupar em módulos</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Feita produto a produto, a decomposição mostra divisões que não coincidem. É a análise transversal, olhando todos os PA de uma plataforma ao mesmo tempo, que pode revelar uma estrutura comum, descrita por um conjunto de sistemas. Clique em cada parte.</p>
${FIG(34)}
<!--caso:Da bengala com assento à estrutura genérica|Dispositivos de auxílio à marcha-->
<p>Uma bengala com assento, decomposta e com as interações entre os elementos.</p>
<table class="ar-tabela ar-dsm">
  <thead><tr><th></th><th class="c-b">Punho</th><th class="c-b">Assento</th><th class="c-m">Estrutura</th><th class="c-m">Ajuste de altura</th><th class="c-s">Ponteira</th></tr></thead>
  <tbody>
    <tr><th>Punho</th><td class="d"></td><td class="v1">+1</td><td class="v2">+2</td><td>0</td><td>0</td></tr>
    <tr><th>Assento</th><td class="v1">+1</td><td class="d"></td><td class="v2">+2</td><td class="vm1">−1</td><td>0</td></tr>
    <tr><th>Estrutura</th><td class="v2">+2</td><td class="v2">+2</td><td class="d"></td><td class="v2">+2</td><td class="v2">+2</td></tr>
    <tr><th>Ajuste de altura</th><td>0</td><td class="vm1">−1</td><td class="v2">+2</td><td class="d"></td><td>0</td></tr>
    <tr><th>Ponteira</th><td>0</td><td>0</td><td class="v2">+2</td><td>0</td><td class="d"></td></tr>
  </tbody>
</table>
<ul class="ar-escala"><li class="v2">+2 necessária</li><li class="v1">+1 desejada</li><li>0 indiferente</li><li class="vm1">−1 indesejável</li><li class="vm2">−2 prejudicial</li></ul>
${LEG("Tabela",14,"Decomposição e análise de PA selecionados (PIMMLER, EPPINGER, 1994)",145)}
<p>Repetindo a decomposição para todos os produtos, a equipe chegou a uma estrutura genérica para a família. Destaque cada nível.</p>
<div class="ar-eap" data-modo>
  <div class="ar-modos">
    <button type="button" class="on" data-m="tudo" data-i="A estrutura genérica dos dispositivos de auxílio à marcha.">Tudo</button>
    <button type="button" data-m="ent" data-i="Os quatro grandes sistemas.">Sistemas</button>
    <button type="button" data-m="ati" data-i="Os elementos de cada sistema.">Elementos</button>
  </div>
  <ul><li><span>Dispositivo de auxílio à marcha</span><ul>
    <li class="l1"><span>1 · Corpo do produto</span><ul><li class="l3"><span>Estrutura</span></li><li class="l3"><span>Conexões da estrutura</span></li></ul></li>
    <li class="l1"><span>2 · Suporte ao usuário</span><ul><li class="l3"><span>Elemento de manipulação</span></li><li class="l3"><span>Suporte adicional</span></li><li class="l3"><span>Outros apoios</span></li></ul></li>
    <li class="l1"><span>3 · Contato com o solo</span><ul><li class="l3"><span>Elemento de contato</span></li><li class="l3"><span>Contato complementar</span></li></ul></li>
    <li class="l1"><span>4 · Elementos adicionais</span><ul><li class="l3"><span>Iluminação e segurança</span></li><li class="l3"><span>Carregar objetos</span></li><li class="l3"><span>Guardar o produto</span></li></ul></li>
  </ul></li></ul>
  <p class="ar-out" aria-live="polite"></p>
</div>
<!--/caso-->`,

/* 08.4 Análise dos produtos selecionados */
`<p>Com tudo organizado, a equipe analisa o conjunto dos produtos, não cada um isolado. Quatro critérios guiam a análise. Clique em cada um.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Fatores de aceitação e de abandono: que atributos dos produtos atuais favorecem o uso contínuo, e quais levam ao abandono? (Veja a aula 01.)"><b>01</b>Aceitação e abandono</button>
    <button type="button" data-i="Personalização: que tipos (estilo, conforto, função) e que níveis de personalização os produtos oferecem hoje?"><b>02</b>Personalização</button>
    <button type="button" data-i="Composição arquitetural: como os produtos estão divididos em módulos e que elementos se repetem entre eles."><b>03</b>Arquitetura</button>
    <button type="button" data-i="Complexidade: quantas peças, quantas interações e quantas operações de ajuste cada produto exige."><b>04</b>Complexidade</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<!--caso:A personalização que o mercado oferece|Dispositivos de auxílio à marcha-->
<p>No estudo de caso, uma das análises cruzou os produtos com os tipos de personalização disponíveis.</p>
<table class="ar-tabela">
  <thead><tr><th>Tipo de personalização</th><th class="c-b">O que a oferta mostrava</th></tr></thead>
  <tbody>
    <tr><th>Conforto</th><td>Quase toda a oferta, quase sempre pelo ajuste de altura</td></tr>
    <tr><th>Estilo</th><td>Raro</td></tr>
    <tr><th>Função</th><td>Raro</td></tr>
  </tbody>
</table>
<p>É onde a oferta é rara que surgem as oportunidades.</p>
<!--/caso-->
<p>As saídas da atividade são duas: melhorias possíveis para os produtos atuais e uma análise da arquitetura e da personalização que alimenta a etapa de definição.</p>`
],

"08": [
/* 09.1 Ambiente e modificações */
`${LADO(`<p>O contexto de utilização completa o que se sabe sobre os usuários: são as variáveis à volta que podem mudar o desempenho do produto. Ele tem uma parte tangível e outra intangível, cada uma com duas dimensões. Clique em cada uma.</p>`, FOTO("16561114","Tony Wu","Rua movimentada com uma pessoa em cadeira de rodas"), `Calçada, trânsito, clima e as pessoas em volta: tudo isso faz parte do uso.`)}
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 270" role="img" aria-label="Dimensões do contexto de utilização em volta da pessoa e do produto">
    <g data-i="Ambiente e modificações: o ambiente natural ou modificado pelo homem que influencia o uso do produto."><rect class="z" x="20" y="10" width="290" height="110" rx="2"/><text x="40" y="34">Ambiente e modificações</text><text class="lb tx1" x="40" y="52">contexto tangível</text></g>
    <g data-i="Produto e tecnologia: os outros produtos presentes no dia a dia da pessoa, do ônibus ao celular."><rect class="z" x="330" y="10" width="290" height="110" rx="2"/><text x="600" y="34" text-anchor="end">Produto e tecnologia</text><text class="lb tx1" x="600" y="52" text-anchor="end">contexto tangível</text></g>
    <g data-i="Serviços e políticas: o lugar da pessoa com deficiência nas políticas públicas feitas por ela e para ela."><rect class="z" x="20" y="140" width="290" height="110" rx="2"/><text class="lb tx2" x="40" y="218">contexto intangível</text><text x="40" y="236">Serviços e políticas</text></g>
    <g data-i="Relações e atitudes: quem está por perto, o apoio e o afeto que a pessoa recebe."><rect class="z" x="330" y="140" width="290" height="110" rx="2"/><text class="lb tx2" x="600" y="218" text-anchor="end">contexto intangível</text><text x="600" y="236" text-anchor="end">Relações e atitudes</text></g>
    <rect class="nucleo" x="200" y="85" width="240" height="100" rx="2"/>
    <text class="lb" x="320" y="114" text-anchor="middle">Atividades e participação</text>
    <path class="ln fl" d="M320,147 L262,147"/><path class="ln fl" d="M320,147 L378,147"/>
    <text x="238" y="152" text-anchor="middle">PCD</text><text class="tx1" x="398" y="152" text-anchor="middle">PA</text>
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa dimensão. No centro, a pessoa com deficiência (PCD) usa o produto assistivo (PA) para realizar atividades e participar.</p>
</div>
${LEG("Figura",35,"Contexto de utilização de um PA por uma PCD",147)}
<p><b>Ambiente e modificações</b> são os elementos naturais ou construídos que afetam o uso do produto:</p>
<ul class="ar-chips ic"><li>${IC("ampulheta")}Mudanças temporais</li><li>${IC("clima")}Clima e poluição</li><li>${IC("raio")}Eventos naturais</li><li>${IC("folha")}Flora e fauna</li><li>${IC("montanha")}Geografia física</li><li>${IC("brilho")}Luz</li><li>${IC("grupo")}População local</li><li>${IC("ondas")}Som e vibrações</li></ul>
${LEG("Tabela",15,"Fatores do contexto de uso de PA por uma PCD · coluna Ambiente e mudança",148)}
<!--caso:O ambiente de um projeto em João Pessoa|Exemplo local-->
${LADO(`<p>Como o ambiente entraria num projeto feito para João Pessoa? Cada elemento vira uma pergunta para o produto.</p>`, FOTO("8351532","thiago japyassu","Orla e cidade de João Pessoa vistas do alto"), `João Pessoa: sol forte, maresia e chuva pesada fazem parte do ambiente de uso.`)}
<table class="ar-tabela">
  <thead><tr><th>No ambiente</th><th class="c-b">O que perguntar ao produto</th></tr></thead>
  <tbody>
    <tr><th>Calor e umidade</th><td>As partes que tocam o corpo esquentam, escorregam com o suor?</td></tr>
    <tr><th>Chuva concentrada entre abril e julho</th><td>O produto mantém a aderência em piso molhado? Pode molhar?</td></tr>
    <tr><th>Maresia perto da orla</th><td>Os materiais e os acabamentos resistem à corrosão?</td></tr>
    <tr><th>Calçadas irregulares</th><td>O contato com o solo passa por buracos, desníveis e pisos soltos?</td></tr>
    <tr><th>Ladeiras entre a cidade alta e a cidade baixa</th><td>Quanto esforço a subida pede, e como o produto se comporta na descida?</td></tr>
  </tbody>
</table>
<!--/caso-->`,

/* 09.2 Produtos e tecnologia */
`${LADO(`<p><b>Produto e tecnologia</b> são os objetos, naturais ou fabricados, que a pessoa encontra no seu ambiente imediato e com os quais o produto assistivo vai conviver:</p>`, FOTO("7188737","Eren Li","Bengala longa e pés sobre piso tátil"), `O piso tátil é um produto do ambiente que conversa com outro produto, a bengala longa.`)}
<ul class="ar-chips ic"><li>${IC("planta")}Planejamento territorial</li><li>${IC("predio")}Edifícios públicos e privados</li><li>${IC("balao")}Comunicação</li><li>${IC("sacola")}Consumo pessoal</li><li>${IC("ingresso")}Cultura e lazer</li><li>${IC("maleta")}Emprego</li><li>${IC("livro")}Materiais de ensino</li><li>${IC("onibus")}Mobilidade e transporte</li><li>${IC("cofre")}Patrimônio</li></ul>
${LEG("Tabela",15,"Fatores do contexto de uso de PA por uma PCD · coluna Produto e tecnologia",148)}
<p>Perguntas para o projeto:</p>
<ol class="ar-rank">
  <li><span>01</span>O produto cabe no ônibus, no carro e no elevador que a pessoa usa?</li>
  <li><span>02</span>Funciona nas portas, rampas e banheiros dos lugares que ela frequenta?</li>
  <li><span>03</span>Conversa com o celular e com outros produtos que ela já tem?</li>
  <li><span>04</span>Onde fica guardado em casa, no trabalho e na escola?</li>
</ol>`,

/* 09.3 Relações e atitudes */
`${LADO(`<p><b>Relações e atitudes</b> dizem respeito às pessoas presentes na vida de quem usa o produto, e ao apoio e afeto que oferecem: família, amigos, colegas, cuidadores, profissionais de saúde, desconhecidos na rua.</p>`, FOTO("6284845","Gustavo Fring","Criança empurra uma mulher em cadeira de rodas num parque"), `Quem acompanha também usa o produto: empurra, dobra, guarda, ajusta.`)}
<ul class="ar-chips ic"><li>${IC("conversa")}Amigos</li><li>${IC("pata")}Animais domésticos</li><li>${IC("bandeira")}Autoridades</li><li>${IC("bifurca")}Subordinados</li><li>${IC("grupo")}Colegas e vizinhos</li><li>${IC("arvore")}Família alargada</li><li>${IC("casa")}Família imediata</li><li>${IC("globo")}Pessoas estrangeiras</li><li>${IC("cruz")}Profissionais de saúde</li><li>${IC("maos")}Cuidadores</li></ul>
${LEG("Tabela",15,"Fatores do contexto de uso de PA por uma PCD · coluna Relações e atitudes",148)}
<p>No projeto, vale olhar para quatro grupos. Clique em cada um.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Família e cuidadores: muitas vezes ajudam a montar, ajustar e transportar o produto. O projeto deve servir a eles também."><b>01</b>Família e cuidadores</button>
    <button type="button" data-i="Amigos e colegas: a opinião deles pesa na aceitação do produto, como se viu nas causas de abandono."><b>02</b>Amigos e colegas</button>
    <button type="button" data-i="Profissionais: prescrevem, treinam e acompanham o uso. Precisam entender o produto rapidamente."><b>03</b>Profissionais</button>
    <button type="button" data-i="Desconhecidos: olhares e atitudes na rua influenciam a imagem que a pessoa tem de si usando o produto."><b>04</b>Desconhecidos</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`,

/* 09.4 Serviços e políticas */
`<p><b>Serviços e políticas</b> mostram o lugar da pessoa com deficiência nas políticas públicas feitas por ela e para ela:</p>
<ul class="ar-chips ic"><li>${IC("casa")}Arquitetura e habitação</li><li>${IC("maos")}Associações e ajuda mútua</li><li>${IC("megafone")}Comunicação e mídia</li><li>${IC("barras")}Economia, educação e emprego</li><li>${IC("arvore")}Áreas ao ar livre</li><li>${IC("pino")}Assistência para a vida da cidade</li><li>${IC("cruz")}Saúde e serviços</li></ul>
${LEG("Tabela",15,"Fatores do contexto de uso de PA por uma PCD · coluna Serviços e política",148)}
<!--caso:Grenoble e os serviços de acessibilidade|Dispositivos de auxílio à marcha-->
${LADO(`<p>No estudo de caso, o contexto analisado foi o de Grenoble, na França, cidade onde o trabalho foi feito: o ambiente de uso dos dispositivos de auxílio à marcha e os serviços de acessibilidade mantidos pela prefeitura.</p>`, FOTO("5388514","Lauro Laureano","Grenoble: rio, ponte e montanhas ao fundo"), `Grenoble, nos Alpes franceses: cidade plana, cercada de montanhas e com inverno rigoroso.`)}
<!--/caso-->
<p>No Brasil, vale saber como o produto chega pelo SUS (concessão de órteses, próteses e meios auxiliares de locomoção), que associações atuam na cidade e que programas de crédito e de isenção existem para tecnologia assistiva.</p>
<p>As saídas da atividade são os aspectos tangíveis e intangíveis do contexto, que entram como requisitos na etapa de definição.</p>`
],

"09": [
/* 10.1 Análise dos requisitos do produto */
`<p>A etapa de definição determina os conceitos alternativos do produto a partir do que foi organizado na descoberta. Quatro perguntas guiam a etapa: qual é o conceito de base e seus atributos? Como será a arquitetura e suas variantes? Que componentes serão compartilhados? Como serão a forma e o desenho industrial?</p>
${LADO(`<p>A etapa começa pelas funções técnicas. Função é o que um elemento do produto faz, por ação do usuário ou de forma passiva. A análise dos requisitos junta tudo o que a descoberta produziu e entrega um modelo técnico do produto.</p>`, FOTO("12341611","Dirk Schuneman","Mecanismo de um relógio antigo"), `Num relógio, cada peça existe por causa de uma função: guardar energia, regular, transmitir, mostrar.`)}
<p>As funções técnicas se dividem em três tipos, encaixados uns nos outros. Clique em cada camada, com o exemplo dos dispositivos de auxílio à marcha.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 260" role="img" aria-label="Camadas das funções técnicas">
    <g data-i="Funções estruturais: o recipiente das outras funções, que dá estabilidade e solidez. Nos auxílios de marcha: a estrutura e o ajuste de altura."><rect class="z" x="10" y="10" width="620" height="240" rx="2"/><text x="30" y="36">Estruturais</text></g>
    <g data-i="Funções adicionais: dão suporte à transformação, na interação com o usuário e nas entradas de energia e informação. Nos auxílios de marcha: empunhadura adequada, aderência ao solo, controle do dispositivo e retorno de informação."><rect class="z" x="90" y="55" width="460" height="160" rx="2"/><text x="110" y="81">Adicionais</text></g>
    <g data-i="Funções de transformação: a razão de existir do produto. Nos auxílios de marcha: mudar ou manter a posição do corpo e andar com equilíbrio em lugares diferentes, por meio da base de apoio e da descarga de peso."><rect class="z" x="190" y="100" width="260" height="80" rx="2"/><text x="320" y="145" text-anchor="middle">Transformação</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa camada.</p>
</div>`,

/* 10.2 Funções de transformação */
`<p>As funções de transformação, ou centrais, são os motivos que levaram a equipe a projetar o produto. A transformação pode ser de dois tipos.</p>
<div class="ar-par">
  <div><span>A</span><h5>Da condição do usuário</h5><p>O produto muda a situação da pessoa: ela passa a andar, alcançar, enxergar, comunicar.</p></div>
  <div><span>B</span><h5>De energia ou informação</h5><p>O produto converte energia ou informação: um motor que empurra, um sensor que avisa.</p></div>
</div>
<!--caso:Funções de transformação|Dispositivos de auxílio à marcha-->
<p>No caso dos auxílios de marcha, a transformação é da condição do usuário:</p>
<table class="ar-tabela">
  <thead><tr><th>Função</th><th class="c-b">Como o produto entrega</th></tr></thead>
  <tbody>
    <tr><th>Mudar ou manter a posição do corpo</th><td>Apoio para levantar, sentar e ficar de pé</td></tr>
    <tr><th>Andar com equilíbrio em lugares diferentes</th><td>Base de apoio maior que a dos pés</td></tr>
    <tr><th>Reduzir a carga nas pernas</th><td>Descarga de peso pelos braços</td></tr>
  </tbody>
</table>
<!--/caso-->`,

/* 10.3 Funções adicionais */
`<p>As funções adicionais dão suporte à transformação. Elas aparecem na interação com o usuário e nas entradas de energia ou de informação. Clique em cada tipo.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Fonte de energia: bateria, mola, o próprio corpo do usuário."><b>01</b>Energia</button>
    <button type="button" data-i="Controle e ajuste: regular altura, velocidade, rigidez."><b>02</b>Controle e ajuste</button>
    <button type="button" data-i="Interface de comunicação: mostrar o estado do produto e receber comandos."><b>03</b>Comunicação</button>
    <button type="button" data-i="Elementos de manuseio: punhos, alças e apoios por onde o corpo toca o produto."><b>04</b>Manuseio</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<!--caso:Funções adicionais|Dispositivos de auxílio à marcha-->
<p>Nos auxílios de marcha, as funções adicionais são quatro:</p>
<ul class="ar-chips ic larga"><li>${IC("punho")}Empunhadura adequada</li><li>${IC("aderencia")}Aderência ao solo</li><li>${IC("ciclo")}Controle do dispositivo, com retorno de informação ao usuário</li><li>${IC("alcance")}Possibilidade de estender os braços com conforto</li></ul>
<!--/caso-->
<p>As funções adicionais ligam a parte técnica à pessoa. Do lado de dentro estão os mecanismos internos; do lado de fora, os dispositivos de informação e de controle, que precisam respeitar as capacidades sensoriais, cognitivas e motoras de quem usa. É a ponte para a próxima aula, sobre as funções de interação.</p>`,

/* 10.4 Funções estruturais */
`${LADO(`<p>As funções estruturais garantem a estabilidade e a solidez do produto. São o recipiente das funções de transformação e das adicionais, e também influenciam a interação, pela estética e pela ergonomia.</p>`, FOTO("592672","Matthias Zomer","Bicicleta antiga encostada num muro"), `O quadro da bicicleta é função estrutural: sustenta e posiciona todo o resto.`)}
<ul class="ar-chips ic"><li>${IC("chassi")}Chassi</li><li>${IC("caixa")}Caixa ou moldura</li><li>${IC("grade")}Qualquer arranjo que organize as outras funções</li></ul>
<!--caso:Funções estruturais|Dispositivos de auxílio à marcha-->
<p>Nos auxílios de marcha, as funções estruturais são a própria estrutura (haste ou quadro) e o ajuste de altura.</p>
<p>Como mostrou a matriz de plataformas da aula 06, é na estrutura que se decide o que pode ser compartilhado entre bengalas, muletas e andadores.</p>
<!--/caso-->
<p>Num produto hipotético, as três funções técnicas se arrumam assim diante da pessoa: os mecanismos internos são comandados pelos dispositivos de controle, e as suas reações chegam ao usuário pelos dispositivos de informação.</p>
${FIG(39)}
<p>Ao final da modelagem funcional, a equipe tem o modelo técnico completo: as três camadas de funções, com o que cada uma precisa entregar. É a base para as funções de interação e para gerar alternativas.</p>`
]
});
