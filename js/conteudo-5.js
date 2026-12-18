/* Aulas 11 (Funções de interação), 12 (Alternativas e arquitetura), 13 (Desenvolvimento) e 14 (Distribuição).
   Texto escrito para o site a partir dos slides do professor; figuras redesenhadas. */
Object.assign(CONTEUDO, {

"10": [
/* 11.1 Análise dos requisitos dos usuários */
`<p>As funções técnicas dizem o que o produto faz. As funções de interação dizem como a pessoa se relaciona com ele: se é fácil de usar, se é confortável, se agrada. É aqui que entram a ergonomia e a estética.</p>
<p>O ponto de partida são as capacidades de quem vai usar, levantadas na aula <a href="#aula-06">07 Caracterização dos usuários</a>. Entre a pessoa e os mecanismos internos existe uma interface, feita de dispositivos de informação e de controle. Clique em cada parte.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 230" role="img" aria-label="Relação entre as capacidades do usuário, a interface e o produto">
    <g data-i="Capacidades sensoriais: visão, audição, tato, equilíbrio. Definem o que a pessoa consegue perceber do produto."><rect class="z" x="10" y="10" width="170" height="60" rx="2"/><text x="24" y="36">Sensoriais</text><text class="lb" x="24" y="54">perceber</text></g>
    <g data-i="Capacidades cognitivas: atenção, memória, compreensão de sequências. Definem o que a pessoa consegue entender e lembrar."><rect class="z" x="10" y="85" width="170" height="60" rx="2"/><text x="24" y="111">Cognitivas</text><text class="lb" x="24" y="129">entender</text></g>
    <g data-i="Capacidades motoras: força, alcance, amplitude e precisão dos movimentos. Definem o que a pessoa consegue acionar."><rect class="z" x="10" y="160" width="170" height="60" rx="2"/><text x="24" y="186">Motoras</text><text class="lb" x="24" y="204">agir</text></g>
    <path class="ln fl" d="M180,40 L240,115 M180,115 L240,115 M180,190 L240,115"/>
    <g data-i="Interface: o lugar onde pessoa e produto se encontram. É feita das funções adicionais de informação (mostradores, sinais, sons) e de controle (alavancas, botões, empunhaduras)."><rect class="z" x="240" y="30" width="170" height="170" rx="2"/><text x="325" y="62" text-anchor="middle">Interface</text><text class="lb" x="325" y="110" text-anchor="middle">informação</text><text class="lb" x="325" y="130" text-anchor="middle">controle</text></g>
    <path class="ln fl" d="M410,115 L460,115"/>
    <g data-i="Mecanismos internos: as funções estruturais e de transformação que a pessoa não precisa ver, mas que respondem ao que ela faz na interface."><rect class="z" x="460" y="30" width="170" height="80" rx="2"/><text x="545" y="66" text-anchor="middle">Mecanismos</text><text class="lb" x="545" y="84" text-anchor="middle">internos</text></g>
    <g data-i="Transformação: o resultado que a pessoa busca, como andar com equilíbrio, alcançar um objeto ou se comunicar."><rect class="z" x="460" y="125" width="170" height="75" rx="2"/><text x="545" y="168" text-anchor="middle">Transformação</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa parte.</p>
</div>
${LEG("Figura",39,"Funções técnicas e de interação: as PCD e os PA",155)}
<p>Os requisitos de interação nascem do cruzamento entre essas capacidades e as tarefas de uso. Eles respondem a três perguntas.</p>
<div class="ar-par">
  <div><span>A</span><h5>Facilidade de uso</h5><p>A pessoa entende o que fazer e consegue fazer sem erro e sem esforço desnecessário.</p></div>
  <div><span>B</span><h5>Bem-estar</h5><p>O uso não machuca, não cansa além do razoável e respeita o corpo de quem usa.</p></div>
</div>
<div class="ar-par">
  <div><span>C</span><h5>Beleza</h5><p>O produto agrada, comunica bem o que é e não estigmatiza quem o usa.</p></div>
  <div><span>D</span><h5>Ergonomia + estética</h5><p>As três perguntas se cruzam: um produto feio pode ser abandonado mesmo funcionando bem.</p></div>
</div>`,

/* 11.2 Ergonomia física */
`<p>A ergonomia física cuida do encaixe entre o corpo e o produto. Duas áreas fazem o trabalho pesado: a <b>antropometria</b>, que mede o corpo (alturas, alcances, larguras), e a <b>biomecânica</b>, que estuda forças, posturas e movimentos.</p>
<p>As medidas do corpo variam muito numa população. Por isso o projetista escolhe para quem dimensionar. Clique em cada região da curva.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 230" role="img" aria-label="Distribuição de uma medida do corpo e percentis">
    <line class="ax" x1="20" y1="190" x2="620" y2="190"/>
    <path class="c1" d="M20,188 C120,186 170,170 220,120 C260,70 290,30 320,30 C350,30 380,70 420,120 C470,170 520,186 620,188"/>
    <g data-i="Abaixo do 5º percentil: as pessoas menores. Projetar para o extremo baixo garante alcance: se a menor pessoa alcança o controle, todas alcançam."><rect class="zona" x="20" y="20" width="135" height="170"/><rect class="z" x="40" y="198" width="100" height="22" rx="2"/><text x="90" y="213" text-anchor="middle">P5</text></g>
    <g data-i="Entre o 5º e o 95º percentil: 90% da população. É a faixa usual para regulagens, como a altura de uma bengala ou de um assento."><rect class="zona" x="155" y="20" width="330" height="170"/><rect class="z" x="250" y="198" width="140" height="22" rx="2"/><text x="320" y="213" text-anchor="middle">P5 a P95</text></g>
    <g data-i="Acima do 95º percentil: as pessoas maiores. Projetar para o extremo alto garante folga: se a maior pessoa passa pela porta, todas passam."><rect class="zona" x="485" y="20" width="135" height="170"/><rect class="z" x="500" y="198" width="100" height="22" rx="2"/><text x="550" y="213" text-anchor="middle">P95</text></g>
    <line class="ax" x1="320" y1="30" x2="320" y2="190"/><text class="lb" x="326" y="24">média</text>
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa região.</p>
</div>
<p>Daí saem quatro princípios de projeto. Clique em cada um.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" data-f="32731345|Miff Ibra|Auditório vazio com fileiras de poltronas" data-i="Projeto para o tipo médio: usa a média quando não dá para ajustar e o erro não traz risco, como a altura de um balcão de atendimento. Ninguém fica perfeito, mas quase todos ficam razoáveis."><b>01</b>Tipo médio</button>
    <button type="button" data-f="30445560|Alfred Franz|Portas num corredor" class="on" data-i="Projeto para os extremos: escolhe o menor ou o maior conforme o que importa. Alcance pelo P5, folga e resistência pelo P95."><b>02</b>Extremos</button>
    <button type="button" data-f="14667496|Luke Miller|Bancos de couro de um carro" data-i="Projeto para faixas com ajustes: o produto se regula dentro de uma faixa, normalmente do P5 ao P95. É o caso das bengalas e muletas com altura regulável."><b>03</b>Faixas com ajustes</button>
    <button type="button" data-f="5069230|Anna Shvets|Atleta com prótese de corrida na posição de largada" data-i="Projeto para o indivíduo: medidas da própria pessoa, como numa órtese sob medida ou num assento moldado. Caro, mas às vezes a única saída em produtos assistivos."><b>04</b>Indivíduo</button>
  </div>
  ${ABAF}
</div>
<p>Em produtos assistivos, as tabelas da população geral nem sempre servem: amputações, deformidades e cadeiras de rodas mudam as medidas. Muitas vezes é preciso medir os próprios usuários.</p>`,

/* 11.3 Ergonomia cognitiva */
`<p>A ergonomia cognitiva cuida do encaixe entre a mente e o produto: como a pessoa percebe, processa a informação, raciocina e decide o que fazer. Quatro temas guiam a análise.</p>
<ul class="ar-chips ic"><li>${IC("chip")}Processamento da informação</li><li>${IC("passos")}Lógica da sequência de uso</li><li>${IC("bifurca")}Modos de raciocínio</li><li>${IC("sentidos")}Percepção sensorial</li></ul>
<h5>Mostradores</h5>
<p>Um mostrador transmite informação. Ele pode ser quantitativo, qualitativo ou de simples verificação. Clique em cada tipo.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" data-f="462394|Amir Ghoorchiani|Manômetro com escala numérica" class="on" data-i="Quantitativo: dá um valor exato, como o número de quilômetros ou a carga da bateria em porcentagem. Os erros mais comuns são de leitura da escala e de interpolação entre marcas."><b>01</b>Quantitativo</button>
    <button type="button" data-f="12509457|Abdulvahap Demir|Mostradores de combustível e de temperatura de um carro" data-i="Qualitativo: indica uma faixa ou uma tendência, como frio, normal e quente, ou bateria cheia, média e baixa. É lido mais rápido que o quantitativo."><b>02</b>Qualitativo</button>
    <button type="button" data-f="32529354|Fernando Narvaez|Painel de controle com botões e luzes" data-i="Verificação: diz só se está tudo certo ou não, como uma luz que acende quando a cadeira está freada. É o mais simples e o mais rápido de ler."><b>03</b>Verificação</button>
  </div>
  ${ABAF}
</div>
<p>Escala, ponteiro, letras e localização decidem se a leitura será correta. Marcas grossas demais escondem o valor, letras pequenas demais pedem esforço, e um mostrador fora do campo de visão simplesmente não é lido.</p>
<h5>Controles</h5>
${LADO(`<p>Um controle recebe a ação da pessoa. O mais importante é a <b>compatibilidade</b>: o movimento do controle deve combinar com o que a pessoa espera que aconteça.</p>`, FOTO("12040632","Mathias Reding","Duas torneiras, quente e fria, numa pia"), `Duas torneiras iguais: qual é a quente? O estereótipo e a marcação respondem antes do erro.`)}
<table class="ar-tabela">
  <thead><tr><th>Compatibilidade</th><th class="c-b">O que diz</th><th class="c-s">Exemplo</th></tr></thead>
  <tbody>
    <tr><th>De movimento</th><td>Girar no sentido horário aumenta, girar no anti-horário diminui</td><td>Volume de um rádio</td></tr>
    <tr><th>Espacial</th><td>O controle fica do mesmo lado daquilo que ele aciona</td><td>Botões dispostos como as bocas do fogão</td></tr>
    <tr><th>Mostrador e controle</th><td>O ponteiro anda para onde o controle gira, como um parafuso que avança</td><td>Botão giratório e escala linear</td></tr>
    <tr><th>Estereótipo popular</th><td>O que a maioria das pessoas de uma cultura espera sem pensar</td><td>Puxar para frente acelera a cadeira motorizada</td></tr>
  </tbody>
</table>
<p>Há ainda a <b>sensibilidade</b>: quanto o mostrador anda para cada movimento do controle. Muito sensível, a pessoa erra o alvo; pouco sensível, ela se cansa de girar. Para quem tem tremor ou pouca força, esse ajuste decide se o produto é usável.</p>`,

/* 11.4 Funções semânticas do produto */
`<p>O produto também fala. A forma, a cor e o material dizem para que ele serve, como usar e de onde ele vem. São as funções semânticas. Clique em cada uma.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Descrever: mostrar a finalidade e o modo de uso. Uma empunhadura com marca dos dedos já diz onde segurar."><b>01</b>Descrever</button>
    <button type="button" data-i="Exprimir: mostrar as propriedades do produto, como leveza, robustez ou precisão."><b>02</b>Exprimir</button>
    <button type="button" data-i="Exortar: convidar a uma reação, a um cuidado ou a uma manipulação. Uma ponta vermelha pede atenção; uma superfície macia convida ao toque."><b>03</b>Exortar</button>
    <button type="button" data-i="Identificar: mostrar a origem, o fabricante, a família ou a categoria do produto."><b>04</b>Identificar</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<h5>Percepção visual</h5>
<p>Os olhos não registram tudo: o cérebro agrupa e completa o que vê, seguindo leis conhecidas como Gestalt. Clique em cada exemplo.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 170" role="img" aria-label="Exemplos das leis da Gestalt">
    <g data-i="Proximidade: elementos próximos parecem formar um grupo. Aqui se veem três colunas, não nove quadrados soltos."><rect class="zona" x="0" y="0" width="150" height="170"/>
      <rect class="z" x="20" y="20" width="14" height="14"/><rect class="z" x="38" y="20" width="14" height="14"/><rect class="z" x="70" y="20" width="14" height="14"/><rect class="z" x="88" y="20" width="14" height="14"/><rect class="z" x="120" y="20" width="14" height="14"/>
      <rect class="z" x="20" y="45" width="14" height="14"/><rect class="z" x="38" y="45" width="14" height="14"/><rect class="z" x="70" y="45" width="14" height="14"/><rect class="z" x="88" y="45" width="14" height="14"/><rect class="z" x="120" y="45" width="14" height="14"/>
      <rect class="z" x="20" y="70" width="14" height="14"/><rect class="z" x="38" y="70" width="14" height="14"/><rect class="z" x="70" y="70" width="14" height="14"/><rect class="z" x="88" y="70" width="14" height="14"/><rect class="z" x="120" y="70" width="14" height="14"/>
      <text x="75" y="140" text-anchor="middle">Proximidade</text></g>
    <g data-i="Similaridade: elementos parecidos parecem formar um grupo. Aqui se veem linhas alternadas, mesmo com o espaçamento igual."><rect class="zona" x="160" y="0" width="150" height="170"/>
      <rect class="z" x="180" y="20" width="14" height="14"/><rect class="z" x="205" y="20" width="14" height="14"/><rect class="z" x="230" y="20" width="14" height="14"/><rect class="z" x="255" y="20" width="14" height="14"/>
      <rect x="180" y="45" width="14" height="14" fill="#999"/><rect x="205" y="45" width="14" height="14" fill="#999"/><rect x="230" y="45" width="14" height="14" fill="#999"/><rect x="255" y="45" width="14" height="14" fill="#999"/>
      <rect class="z" x="180" y="70" width="14" height="14"/><rect class="z" x="205" y="70" width="14" height="14"/><rect class="z" x="230" y="70" width="14" height="14"/><rect class="z" x="255" y="70" width="14" height="14"/>
      <text x="235" y="140" text-anchor="middle">Similaridade</text></g>
    <g data-i="Continuidade: o olho segue o caminho mais suave. Aqui se vê uma curva contínua, não pontos espalhados."><rect class="zona" x="320" y="0" width="150" height="170"/>
      <rect class="z" x="335" y="82" width="9" height="9"/><rect class="z" x="352" y="64" width="9" height="9"/><rect class="z" x="370" y="50" width="9" height="9"/><rect class="z" x="390" y="42" width="9" height="9"/><rect class="z" x="410" y="44" width="9" height="9"/><rect class="z" x="428" y="56" width="9" height="9"/><rect class="z" x="444" y="74" width="9" height="9"/><rect class="z" x="456" y="94" width="9" height="9"/>
      <text x="395" y="140" text-anchor="middle">Continuidade</text></g>
    <g data-i="Fechamento: o cérebro completa figuras incompletas. Aqui se vê um quadrado, embora os cantos estejam abertos."><rect class="zona" x="480" y="0" width="160" height="170"/>
      <path class="c1" d="M520,20 L550,20 M580,20 L610,20 M520,20 L520,45 M520,75 L520,100 M610,20 L610,45 M610,75 L610,100 M520,100 L550,100 M580,100 L610,100"/>
      <text x="565" y="140" text-anchor="middle">Fechamento</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique num exemplo.</p>
</div>
<h5>Simplicidade e complexidade</h5>
<p>Produtos simples demais entediam; complexos demais confundem. O agrado costuma subir com a complexidade até um ponto e depois cair, numa curva em U invertido (Berlyne). Clique em cada ponto da curva.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 220" role="img" aria-label="Curva do agrado em função da complexidade">
    <line class="ax" x1="40" y1="190" x2="620" y2="190"/><line class="ax" x1="40" y1="20" x2="40" y2="190"/>
    <text class="lb" x="620" y="210" text-anchor="end">Complexidade →</text><text class="lb" x="48" y="20">Agrado</text>
    <path class="c1" d="M50,175 C150,160 220,50 320,45 C420,50 490,160 610,178"/>
    <g data-i="Simples demais: pouca informação, o olho termina a leitura num instante e perde o interesse."><rect class="z" x="90" y="152" width="14" height="14"/><text x="97" y="140" text-anchor="middle">Monótono</text></g>
    <g data-i="Zona ótima: há o que descobrir, mas a ordem é clara. É onde a maioria das pessoas sente mais prazer."><rect class="z" x="313" y="38" width="14" height="14"/><text x="320" y="28" text-anchor="middle">Ótimo</text></g>
    <g data-i="Complexo demais: informação de sobra, o olho não encontra ordem e a pessoa se cansa ou se confunde."><rect class="z" x="540" y="155" width="14" height="14"/><text x="547" y="143" text-anchor="middle">Confuso</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique num ponto.</p>
</div>
<h5>Preferências naturais</h5>
<p>Algumas proporções agradam em quase todas as culturas: a simetria e a razão áurea (cerca de 0,618), que aparece também na sequência de Fibonacci (1, 1, 2, 3, 5, 8, 13…). Cada novo quadrado tem o lado igual à soma dos dois anteriores.</p>
<div class="ar-svg">
  <svg viewBox="0 0 640 200" role="img" aria-label="Retângulo áureo dividido em quadrados de Fibonacci">
    <rect class="z" x="20" y="10" width="292" height="180" rx="2"/>
    <path class="ln" d="M200,10 L200,190 M200,121 L312,121 M243,121 L243,190 M200,148 L243,148 M227,121 L227,148"/>
    <text class="lb" x="110" y="104" text-anchor="middle">13</text><text class="lb" x="256" y="70" text-anchor="middle">8</text><text class="lb" x="278" y="160" text-anchor="middle">5</text><text class="lb" x="221" y="174" text-anchor="middle">3</text><text class="lb" x="213" y="139" text-anchor="middle">2</text>
    <text x="340" y="60">1 : 0,618</text><text class="lb" x="340" y="84">a parte menor está para a maior</text><text class="lb" x="340" y="100">como a maior está para o todo</text>
  </svg>
</div>
<h5>Prazer e níveis de resposta</h5>
<p>O prazer que um produto dá tem várias fontes, e a reação a ele acontece em três níveis (Norman). Clique em cada nível.</p>
<ul class="ar-chips ic"><li>${IC("corpo")}Fisiológico: o corpo</li><li>${IC("conversa")}Sociológico: as relações</li><li>${IC("coracao")}Psicológico: as emoções</li><li>${IC("bandeira")}Ideológico: os valores</li></ul>
<div data-abas>
  <div class="ar-abas">
    <button type="button" data-f="749061|Min An|Montanha-russa contra o céu azul" class="on" data-i="Visceral: a primeira impressão, imediata, antes de qualquer uso. Forma, cor, textura, cheiro."><b>01</b>Visceral</button>
    <button type="button" data-f="8862215|Ron Lach|Mão fatiando um tomate com uma faca" data-i="Comportamental: o prazer e a eficácia do uso. O produto faz o que promete sem atrapalhar?"><b>02</b>Comportamental</button>
    <button type="button" data-f="16960921|Alina Rossoshanska|Visitante observa pinturas num museu" data-i="Reflexivo: o significado, a autoimagem, a memória. O que o produto diz sobre quem o usa. Em produtos assistivos, é aqui que mora o risco do estigma."><b>03</b>Reflexivo</button>
  </div>
  ${ABAF}
</div>`
],

"11": [
/* 12.1 Interseção entre diferentes funções */
`${LADO(`<p>Até aqui as funções foram modeladas em separado: técnicas de um lado, de interação do outro. Agora a equipe junta tudo para criar alternativas de produto, e as funções se cruzam. Algumas interseções aparecem em quase todo projeto. Clique em cada uma.</p>`, FOTO("159275","Pixabay","Engrenagens de um mecanismo","macro-focus-cogwheel-gear-159275.jpeg"), `Cada função só trabalha bem quando se encaixa nas outras.`)}
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Estrutura e estética: a estrutura que sustenta é também a forma que se vê. Um tubo pode ser escolhido pela resistência e acabar definindo a aparência do produto inteiro."><b>01</b>Estrutura e estética</button>
    <button type="button" data-i="Funções adicionais e dispositivos de controle: a empunhadura é ao mesmo tempo parte da estrutura, apoio do corpo e lugar dos comandos."><b>02</b>Adicionais e controle</button>
    <button type="button" data-i="Funções adicionais e dispositivos de informação: uma luz de aviso precisa de energia, de espaço na estrutura e de ser vista pela pessoa."><b>03</b>Adicionais e informação</button>
    <button type="button" data-i="Transformação e interação: o mecanismo que faz o produto funcionar precisa responder ao que a pessoa consegue fazer, com a força e o alcance que ela tem."><b>04</b>Transformação e interação</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Toda alternativa nasce da descoberta de funções e da modelagem funcional e interativa das aulas anteriores. Nada novo entra sem passar por elas.</p>`,

/* 12.2 Interação entre sistemas */
`<p>Um produto é um conjunto de sistemas que trocam espaço, energia, informação e material. A estrutura costuma ser transversal: ela atravessa todos os outros sistemas. Clique em cada sistema.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 240" role="img" aria-label="Quatro sistemas ligados por uma estrutura transversal">
    <g data-i="Estrutura transversal: atravessa e sustenta todos os sistemas. Mudar a estrutura afeta todo o resto, por isso ela é decidida com cuidado."><rect class="z" x="10" y="100" width="620" height="40" rx="2"/><text x="320" y="125" text-anchor="middle">Estrutura transversal</text></g>
    <g data-i="Sistema A: por exemplo, o apoio do corpo (empunhadura, assento). Troca forças com a estrutura e com o sistema B."><rect class="z" x="30" y="15" width="130" height="60" rx="2"/><text x="95" y="50" text-anchor="middle">Sa</text></g>
    <g data-i="Sistema B: por exemplo, o ajuste de altura. Depende do sistema A e da estrutura."><rect class="z" x="185" y="15" width="130" height="60" rx="2"/><text x="250" y="50" text-anchor="middle">Sb</text></g>
    <g data-i="Sistema C: por exemplo, o contato com o solo. Troca forças com a estrutura e interage com o D."><rect class="z" x="340" y="165" width="130" height="60" rx="2"/><text x="405" y="200" text-anchor="middle">Sc</text></g>
    <g data-i="Sistema D: por exemplo, um sinal luminoso. Usa energia e precisa ser visto, o que o liga à estrutura e ao C."><rect class="z" x="495" y="165" width="130" height="60" rx="2"/><text x="560" y="200" text-anchor="middle">Sd</text></g>
    <path class="ln" d="M95,75 L95,100 M250,75 L250,100 M405,140 L405,165 M560,140 L560,165"/>
    <path class="c1" d="M160,45 L185,45 M470,195 L495,195"/>
  </svg>
  <p class="ar-out" aria-live="polite">Clique num sistema.</p>
</div>
<p>Quanto mais sistemas, mais interfaces para combinar: o número de pares cresce mais rápido que o número de sistemas. Clique em cada caso.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 220" role="img" aria-label="Interfaces entre três e entre quatro sistemas">
    <g data-i="Três sistemas, três interfaces: a equipe consegue enxergar as consequências de cada decisão e negociar entre poucos responsáveis.">
      <rect class="zona" x="0" y="0" width="310" height="220"/>
      <path class="c1" d="M95,60 L215,60 M95,60 L155,160 M215,60 L155,160"/>
      <rect class="z op" x="65" y="40" width="60" height="40" rx="2"/><text x="95" y="65" text-anchor="middle">Sa</text>
      <rect class="z op" x="185" y="40" width="60" height="40" rx="2"/><text x="215" y="65" text-anchor="middle">Sb</text>
      <rect class="z op" x="125" y="140" width="60" height="40" rx="2"/><text x="155" y="165" text-anchor="middle">Sc</text>
      <text class="big" x="155" y="210" text-anchor="middle">3 interfaces</text></g>
    <g data-i="Quatro sistemas, seis interfaces: um sistema a mais dobra o número de pares. Cada mudança mexe em mais lugares, e as interfaces precisam estar bem definidas para que as equipes não se atropelem.">
      <rect class="zona" x="330" y="0" width="310" height="220"/>
      <path class="c1" d="M425,50 L545,50 M425,50 L425,150 M545,50 L545,150 M425,150 L545,150 M425,50 L545,150 M545,50 L425,150"/>
      <rect class="z op" x="395" y="30" width="60" height="40" rx="2"/><text x="425" y="55" text-anchor="middle">Sa</text>
      <rect class="z op" x="515" y="30" width="60" height="40" rx="2"/><text x="545" y="55" text-anchor="middle">Sb</text>
      <rect class="z op" x="395" y="130" width="60" height="40" rx="2"/><text x="425" y="155" text-anchor="middle">Sc</text>
      <rect class="z op" x="515" y="130" width="60" height="40" rx="2"/><text x="545" y="155" text-anchor="middle">Sd</text>
      <text class="big" x="485" y="210" text-anchor="middle">6 interfaces</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique num caso.</p>
</div>
${LEG("Figura",42,"Interação entre os diferentes sistemas do PA",161)}`,

/* 12.3 Criação de soluções alternativas */
`<p>Para cada função, a equipe busca <b>princípios de solução</b>: o efeito físico ou a ideia que resolve aquela função. Depois combina os princípios numa <b>matriz morfológica</b>: uma linha por função, uma coluna por princípio. Cada alternativa é um caminho que escolhe uma célula em cada linha.</p>
<!--caso:Matriz morfológica de um auxílio à marcha|Dispositivos de auxílio à marcha-->
<p>Monte uma alternativa de auxílio à marcha escolhendo uma célula em cada linha.</p>
<div>
<table class="ar-tabela ar-morf" data-morf>
  <thead><tr><th>Função</th><th class="c-b">Princípio 1</th><th class="c-m">Princípio 2</th><th class="c-s">Princípio 3</th></tr></thead>
  <tbody>
    <tr><th>Apoiar a mão</th><td>Punho reto</td><td>Punho anatômico</td><td>Apoio de antebraço</td></tr>
    <tr><th>Ajustar a altura</th><td>Pino e furos</td><td>Rosca</td><td>Trava por atrito</td></tr>
    <tr><th>Tocar o solo</th><td>Ponteira única</td><td>Base de 3 pontas</td><td>Base de 4 pontas</td></tr>
    <tr><th>Descansar</th><td>Sem assento</td><td>Assento dobrável</td><td>Banco acoplado</td></tr>
  </tbody>
</table>
<p class="ar-out" aria-live="polite"></p>
</div>
<!--/caso-->
<p>Uma matriz de 4 linhas e 3 colunas já gera 81 combinações. Nem todas fazem sentido, e é aí que entra o segundo princípio do modelo: em vez de escolher uma só cedo demais, a equipe leva um <b>conjunto</b> de alternativas e vai estreitando (veja a aula <a href="#aula-02">03 Concepção</a>).</p>
<p>Para chegar a um compromisso entre as soluções, a equipe segue cinco cuidados.</p>
<div class="ar-cadeia">
  <div><h6>1</h6><span>Criar alternativas que concorrem entre si</span></div>
  <div><h6>2</h6><span>Verificar a compatibilidade entre elas</span></div>
  <div><h6>3</h6><span>Ver o impacto nos processos seguintes</span></div>
  <div><h6>4</h6><span>Checar a transversalidade na plataforma</span></div>
  <div><h6>5</h6><span>Garantir que as decisões fiquem registradas</span></div>
</div>`,

/* 12.4 Módulos, interfaces e posicionamento relativo */
`${LADO(`<p>A <b>arquitetura</b> do produto é o modo como as funções são distribuídas em partes físicas. Numa arquitetura modular, cada módulo cumpre poucas funções e não as divide com os outros, e as interações entre módulos são bem definidas. O objetivo é oferecer a maior variedade de funções e otimizar o ciclo de vida.</p>`, FOTO("13047778","Erik Mclean","Carrinho de controle remoto com o chassi e a carroceria lado a lado"), `Chassi de um lado, carroceria do outro: dois módulos ligados por uma interface.`)}
<div class="ar-espectro so"><span>Integral</span><span>Modular</span></div>
<p>Há cinco tipos de modularidade. Clique em cada um.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 170" role="img" aria-label="Cinco tipos de modularidade">
    <g data-i="Permutar componentes: o mesmo produto-base recebe módulos diferentes. Uma bengala com punhos trocáveis."><rect class="zona" x="0" y="0" width="128" height="170"/><rect class="z" x="20" y="30" width="60" height="40" rx="2"/><rect class="z" x="84" y="22" width="24" height="16" rx="1.5"/><rect class="z" x="84" y="42" width="24" height="16" rx="1.5"/><rect class="z" x="84" y="62" width="24" height="16" rx="1.5"/><text x="64" y="120" text-anchor="middle">Permutar</text></g>
    <g data-i="Compartilhar componentes: produtos diferentes usam o mesmo módulo. Uma ponteira que serve em bengalas, muletas e andadores."><rect class="zona" x="128" y="0" width="128" height="170"/><rect class="z" x="140" y="20" width="40" height="30" rx="2"/><rect class="z" x="204" y="20" width="40" height="30" rx="2"/><rect class="z" x="172" y="64" width="40" height="20" rx="1.5"/><path class="ln" d="M160,50 L185,64 M224,50 L200,64"/><text x="192" y="120" text-anchor="middle">Compartilhar</text></g>
    <g data-i="Adaptar para a variedade: um módulo é cortado ou ajustado na medida de cada pessoa. Um tubo cortado no comprimento certo."><rect class="zona" x="256" y="0" width="128" height="170"/><rect class="z" x="272" y="45" width="96" height="16" rx="1.5"/><path class="c1" d="M340,35 L340,72"/><text x="320" y="120" text-anchor="middle">Adaptar</text></g>
    <g data-i="Barramento: uma base comum onde vários módulos se encaixam, em quantidade e posição livres. Um trilho no andador para prender cesta, bandeja ou porta-objetos."><rect class="zona" x="384" y="0" width="128" height="170"/><rect class="z" x="396" y="60" width="104" height="10" rx="1.5"/><rect class="z" x="402" y="38" width="18" height="20" rx="1.5"/><rect class="z" x="430" y="38" width="28" height="20" rx="1.5"/><rect class="z" x="470" y="38" width="22" height="20" rx="1.5"/><text x="448" y="120" text-anchor="middle">Barramento</text></g>
    <g data-i="Seccionamento: módulos com a mesma interface se ligam uns aos outros em qualquer arranjo, como blocos de montar."><rect class="zona" x="512" y="0" width="128" height="170"/><rect class="z" x="530" y="30" width="28" height="28" rx="1.5"/><rect class="z" x="558" y="30" width="28" height="28" rx="1.5"/><rect class="z" x="558" y="58" width="28" height="28" rx="1.5"/><rect class="z" x="586" y="58" width="28" height="28" rx="1.5"/><text x="576" y="120" text-anchor="middle">Seccionar</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique num tipo.</p>
</div>
<p>A definição da arquitetura tem três atividades, que se repetem até o arranjo fechar.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Definição dos módulos: agrupar elementos que trocam muita coisa entre si e pouco com o resto. A matriz de interações da aula 08 ajuda nesse agrupamento."><b>01</b>Módulos</button>
    <button type="button" data-i="Definição das interfaces: decidir como cada módulo se liga aos outros (encaixe, rosca, trilho, cabo) e padronizar essas ligações para que módulos diferentes possam ser trocados."><b>02</b>Interfaces</button>
    <button type="button" data-i="Posicionamento relativo: decidir onde cada módulo fica em relação aos outros e ao corpo da pessoa, respeitando alcances, equilíbrio e aparência."><b>03</b>Posicionamento</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`
],

"12": [
/* 13.1 Detalhamento dos sistemas do produto */
`${LADO(`<p>O desenvolvimento transforma a arquitetura escolhida num produto pronto para fabricar. Ele responde a quatro perguntas.</p>`, FOTO("7180748","Thirdman","Mãos medindo uma peça com paquímetro"), `No detalhamento, cada dimensão passa a ter valor e tolerância.`)}
<div class="ar-cadeia">
  <div><h6>1</h6><span>Quais os parâmetros-chave e os detalhes de cada componente?</span></div>
  <div><h6>2</h6><span>O que comprar e o que fabricar?</span></div>
  <div><h6>3</h6><span>Qual a configuração final, otimizada e com protótipos testados?</span></div>
  <div><h6>4</h6><span>Qual a prioridade da montagem?</span></div>
</div>
<p>O detalhamento começa pela análise dos conceitos alternativos de cada sistema.</p>
<!--caso:Conceitos alternativos por sistema|Dispositivos de auxílio à marcha-->
<p>No caso dos auxílios à marcha, a equipe estudou soluções para três sistemas, a partir das bengalas e muletas existentes:</p>
<ul class="ar-chips ic"><li>${IC("trelica")}Estrutura</li><li>${IC("assento")}Suporte do corpo</li><li>${IC("roda")}Contato com o solo</li></ul>
<!--/caso-->
<p>Depois vem a decisão de <b>comprar ou fabricar</b>. Ela depende de duas coisas: o quanto a empresa domina a tecnologia do componente e o quanto aquele componente é importante para o produto. Quanto mais importante, mais a tendência é fazê-lo em casa. Clique em cada quadrante.</p>
<div data-abas>
  <div class="ar-abas ar-quad">
    <button type="button" data-i="Importante, mas a empresa não domina: desenvolver junto com um fornecedor, ou investir para trazer a competência para dentro."><b>Muito importante · pouca competência</b>Parceria</button>
    <button type="button" class="on" data-i="Importante e a empresa domina: fabricar em casa. É aqui que o produto se diferencia dos concorrentes."><b>Muito importante · muita competência</b>Fabricar</button>
    <button type="button" data-i="Pouco importante e a empresa não domina: comprar pronto, de preferência um componente de catálogo."><b>Pouco importante · pouca competência</b>Comprar</button>
    <button type="button" data-i="Pouco importante, mas a empresa domina: reaproveitar um componente que ela já fabrica para outros produtos, se houver capacidade."><b>Pouco importante · muita competência</b>Reusar</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Só os componentes feitos em casa precisam ser projetados do zero. Os comprados e os reusados entram com os desenhos e as especificações que já existem.</p>`,

/* 13.2 Envolvimento dos fornecedores */
`${LADO(`<p>Quanto mais cedo os fornecedores entram no projeto, melhor. Eles conhecem materiais, processos e custos que a equipe não conhece, e podem oferecer alternativas em três níveis.</p>`, FOTO("6147023","Diva Plavalaguna","Equipe em reunião, vista de cima"), `Reuniões técnicas com os fornecedores evitam retrabalho mais adiante.`)}
<ul class="ar-chips ic"><li>${IC("porca")}Peças</li><li>${IC("encaixe")}Submontagens</li><li>${IC("blocos")}Módulos inteiros</li></ul>
<p>O grau de envolvimento varia. Clique em cada um.</p>
<div data-modo>
  <div class="ar-modos">
    <button type="button" data-m="cx" data-i="Caixa branca: a empresa projeta e o fornecedor só fabrica. Ele é consultado sobre detalhes de produção, quando é.">Caixa branca</button>
    <button type="button" class="on" data-m="cc" data-i="Caixa cinza: empresa e fornecedor projetam juntos. Há reuniões técnicas e decisões compartilhadas.">Caixa cinza</button>
    <button type="button" data-m="cp" data-i="Caixa preta: a empresa define o que o componente deve fazer e o fornecedor projeta o resto. Pede confiança e um fornecedor competente.">Caixa preta</button>
  </div>
  <div class="ar-barras">
    <div class="r">Empresa projeta<div class="t"><i data-cx="0,90" data-cc="0,55" data-cp="0,20"></i></div></div>
    <div class="r">Fornecedor projeta<div class="t"><i data-cx="90,10" data-cc="45,55" data-cp="20,80"></i></div></div>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Para escolher, a empresa olha para a sua rede de fornecedores.</p>
<table class="ar-tabela">
  <thead><tr><th>Critério</th><th class="c-b">O que perguntar</th></tr></thead>
  <tbody>
    <tr><th>Relacionamento</th><td>Já trabalhamos juntos? Há confiança para dividir informações do projeto?</td></tr>
    <tr><th>Capacidade</th><td>Ele tem tecnologia, prazo e volume para atender?</td></tr>
    <tr><th>Importância</th><td>O componente pesa no desempenho, no custo ou na diferenciação do produto?</td></tr>
  </tbody>
</table>
<p>Peças que o fornecedor já fabrica podem ser reusadas, desde que passem por testes de amostras. As reuniões técnicas com fornecedores entram no cronograma do projeto, não ficam para depois.</p>`,

/* 13.3 Otimização do produto: prototipagem */
`${LADO(`<p>Com os componentes definidos, a equipe integra as partes e otimiza o conjunto em ciclos. Clique em cada etapa.</p>`, FOTO("5023565","Jeswin Thomas","Mãos montando um circuito de teste"), `Um protótipo simples já responde perguntas que o desenho não responde.`)}
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 230" role="img" aria-label="Ciclo de otimização com protótipos">
    <g data-i="Integrar: juntar as peças, submontagens e módulos e verificar as interfaces entre eles."><rect class="z" x="250" y="10" width="140" height="44" rx="2"/><text x="320" y="37" text-anchor="middle">Integrar</text></g>
    <g data-i="Prototipar: construir protótipos funcionais. Uma versão avançada é usada pelos próprios usuários finais, no dia a dia deles."><rect class="z" x="480" y="93" width="150" height="44" rx="2"/><text x="555" y="120" text-anchor="middle">Prototipar</text></g>
    <g data-i="Testar e analisar: comparar o protótipo com as dimensões de valor, as normas técnicas e as restrições de fabricação."><rect class="z" x="250" y="176" width="140" height="44" rx="2"/><text x="320" y="203" text-anchor="middle">Testar</text></g>
    <g data-i="Refinar: corrigir o que os testes mostraram e voltar a integrar. O ciclo para quando o produto atende aos requisitos."><rect class="z" x="10" y="93" width="150" height="44" rx="2"/><text x="85" y="120" text-anchor="middle">Refinar</text></g>
    <path class="c1 fl" d="M390,32 C470,32 555,50 555,93 M555,137 C555,180 470,198 390,198 M250,198 C170,198 85,180 85,137 M85,93 C85,50 170,32 250,32"/>
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa etapa.</p>
</div>
<p>O protótipo é avaliado por três lentes ao mesmo tempo.</p>
<table class="ar-tabela ar-tabela-3">
  <thead><tr><th class="c-b">Dimensões de valor</th><th class="c-m">Normas</th><th class="c-s">Fabricação</th></tr></thead>
  <tbody>
    <tr><td>O usuário percebe o benefício que a equipe prometeu?</td><td>O produto atende às normas do seu tipo, como as de auxílios à marcha?</td><td>Dá para fabricar com o processo, o custo e o prazo previstos?</td></tr>
  </tbody>
</table>`,

/* 13.4 Documentação do produto */
`${LADO(`<p>O desenvolvimento termina com um dossiê: tudo o que as atividades de distribuição vão precisar. Filtre por destino.</p>`, FOTO("1370294","Element5 Digital","Arquivo de gavetas"), `O dossiê é a memória do produto: quem chega depois precisa encontrar tudo.`)}
<div data-filtro>
  <div class="ar-modos">
    <button type="button" class="on" data-f="">Tudo</button>
    <button type="button" data-f="fab">Fabricação e montagem</button>
    <button type="button" data-f="emb">Embalagem e logística</button>
    <button type="button" data-f="cert">Certificação e patentes</button>
    <button type="button" data-f="ven">Vendas e pós-venda</button>
  </div>
  <table class="ar-tabela">
    <thead><tr><th>Documento</th><th class="c-b">Para quem</th></tr></thead>
    <tbody>
      <tr data-t="fab"><th>Desenhos técnicos e lista de materiais</th><td>Produção e fornecedores</td></tr>
      <tr data-t="fab"><th>Sequência e instruções de montagem</th><td>Linha de montagem e fornecedores de submontagens</td></tr>
      <tr data-t="fab cert"><th>Relatórios de ensaio dos protótipos</th><td>Qualidade e órgãos certificadores</td></tr>
      <tr data-t="emb"><th>Projeto da embalagem</th><td>Embalagem e transporte</td></tr>
      <tr data-t="emb"><th>Regras de armazenagem e manuseio</th><td>Centros de distribuição</td></tr>
      <tr data-t="cert"><th>Pedido de patente ou registro</th><td>INPI e assessoria jurídica</td></tr>
      <tr data-t="cert"><th>Dossiê técnico para registro sanitário</th><td>Anvisa, quando o produto exigir</td></tr>
      <tr data-t="ven"><th>Manual do usuário</th><td>Usuários e famílias</td></tr>
      <tr data-t="ven"><th>Catálogo de módulos e opções</th><td>Vendedores e configuradores</td></tr>
      <tr data-t="ven"><th>Manual de manutenção e peças de reposição</th><td>Assistência técnica</td></tr>
    </tbody>
  </table>
</div>`
],

"13": [
/* 14.1 Fabricação e montagem */
`${LADO(`<p>A distribuição é a última etapa do modelo e começa antes de o produto ficar pronto. Ela responde a quatro perguntas.</p>`, FOTO("39351225","Galib Rahman Nadim","Operário numa linha de produção"), `A linha de produção já existe quando o produto chega: o projeto precisa caber nela.`)}
<div class="ar-cadeia">
  <div><h6>1</h6><span>Quais processos de fabricação e montagem?</span></div>
  <div><h6>2</h6><span>Onde o produto passa a ser diferente para cada pessoa?</span></div>
  <div><h6>3</h6><span>Como a embalagem e a distribuição se encaixam nisso?</span></div>
  <div><h6>4</h6><span>Que informação colher dos usuários?</span></div>
</div>
<p>A segunda pergunta é a chave. O ponto de diferenciação é o momento da cadeia em que o produto deixa de ser igual para todos. Quanto mais tarde, mais a produção ganha escala; quanto mais cedo, mais o produto pode ser personalizado. Compare.</p>
<div data-modo>
  <div class="ar-modos">
    <button type="button" data-m="pro" data-i="Diferenciação no projeto: cada produto é projetado para a pessoa. Máxima personalização, mínima escala.">No projeto</button>
    <button type="button" data-m="fab" data-i="Diferenciação na fabricação: as peças são cortadas ou moldadas na medida de cada um.">Na fabricação</button>
    <button type="button" class="on" data-m="mon" data-i="Diferenciação na montagem: os módulos são padronizados e a combinação muda para cada pedido. É o caminho mais comum da customização em massa.">Na montagem</button>
    <button type="button" data-m="ven" data-i="Diferenciação na venda: o produto sai igual da fábrica e é ajustado ou completado com acessórios no ponto de venda.">Na venda</button>
  </div>
  <div class="ar-barras">
    <div class="r">Igual para todos<div class="t"><i data-pro="0,5" data-fab="0,25" data-mon="0,55" data-ven="0,80"></i></div></div>
    <div class="r">Diferente para cada um<div class="t"><i data-pro="5,95" data-fab="25,75" data-mon="55,45" data-ven="80,20"></i></div></div>
  </div>
  <ul class="ar-chips ic eixo"><li>${IC("lapis")}Projeto</li><li>${IC("fabrica")}Fabricação</li><li>${IC("chave")}Montagem</li><li>${IC("pacote")}Embalagem</li><li>${IC("etiqueta")}Venda</li><li>${IC("pessoa")}Uso</li></ul>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Escolhido o ponto, a fábrica se prepara em quatro frentes. Clique em cada uma.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Operações e sequência: definir o que fazer e em que ordem, de acordo com o nível de personalização escolhido."><b>01</b>Operações</button>
    <button type="button" data-i="Atualização tecnológica: comprar ou adaptar máquinas e ferramentas, sabendo que isso tem prazo de entrega."><b>02</b>Tecnologia</button>
    <button type="button" data-i="Competências da equipe: treinar quem já está e contratar quem falta."><b>03</b>Pessoas</button>
    <button type="button" data-i="Reorganização do sistema: pessoas polivalentes, mudanças de arranjo físico e lotes-piloto antes da produção normal."><b>04</b>Reorganização</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`,

/* 14.2 Embalagem e logística */
`${LADO(`<p>A embalagem protege, informa e transporta. Em produtos personalizados, ela também pode ser o lugar onde a personalização acontece. Clique em cada decisão.</p>`, FOTO("4487383","Tiger Lily","Dois trabalhadores carregam uma caixa num armazém"), `Do armazém ao usuário, a embalagem é manuseada muitas vezes.`)}
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 140" role="img" aria-label="Decisões de embalagem e logística em sequência">
    <g data-i="Projeto da embalagem: proteger o produto, mostrar o que ele é, caber no transporte e ser fácil de abrir para quem tem pouca força ou pouca visão."><rect class="z" x="10" y="30" width="190" height="70" rx="2"/><text x="105" y="62" text-anchor="middle">Projeto da</text><text x="105" y="80" text-anchor="middle">embalagem</text></g>
    <g data-i="Processo e local de embalagem: embalar na fábrica ou no ponto de distribuição. Os pontos de distribuição podem montar kits sob medida ou vender já com a personalização feita."><rect class="z" x="225" y="30" width="190" height="70" rx="2"/><text x="320" y="62" text-anchor="middle">Onde e como</text><text x="320" y="80" text-anchor="middle">embalar</text></g>
    <g data-i="Canais e logística: por onde o produto chega à pessoa (loja, distribuidor, compra pública, envio direto) e os processos de transporte, estoque e devolução de cada canal."><rect class="z" x="440" y="30" width="190" height="70" rx="2"/><text x="535" y="62" text-anchor="middle">Canais e</text><text x="535" y="80" text-anchor="middle">logística</text></g>
    <path class="c1 fl" d="M200,65 L225,65 M415,65 L440,65"/>
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa decisão.</p>
</div>
<p>Para produtos assistivos, a compra pública pesa muito: o SUS e as secretarias compram em lotes, por licitação, e entregam pelos centros de reabilitação. Isso muda a embalagem (volume, identificação por usuário) e o prazo.</p>`,

/* 14.3 Abordagens de vendas */
`${LADO(`<p>Vender um produto assistivo é diferente de vender um eletrodoméstico. A pessoa precisa experimentar, ajustar e muitas vezes decidir com a família e com um profissional de saúde.</p>`, FOTO("5793651","Yan Krukau","Fisioterapeuta acompanha uma paciente numa clínica"), `Experimentar e ajustar com um profissional faz parte da venda.`)}
<h5>Canais</h5>
<table class="ar-tabela">
  <thead><tr><th></th><th class="c-b">Presencial</th><th class="c-s">Virtual</th></tr></thead>
  <tbody>
    <tr><th>Direto</th><td>Loja própria ou showroom do fabricante</td><td>Site do fabricante com configurador</td></tr>
    <tr><th>Indireto</th><td>Lojas de produtos ortopédicos e centros de reabilitação</td><td>Lojas virtuais e marketplaces</td></tr>
  </tbody>
</table>
<p>Num configurador, o próprio usuário ou a família monta o produto escolhendo módulos, medidas e cores.</p>
<h5>Serviços associados</h5>
<p>Os serviços acontecem em momentos diferentes. Filtre.</p>
<div data-filtro>
  <div class="ar-modos">
    <button type="button" class="on" data-f="">Todos</button>
    <button type="button" data-f="antes">Antes da compra</button>
    <button type="button" data-f="na">Na venda</button>
    <button type="button" data-f="depois">Depois da compra</button>
  </div>
  <ul class="ar-chips ic">
    <li data-t="antes">${IC("calendario")}Período de teste</li>
    <li data-t="antes">${IC("quadro")}Treinamento de uso</li>
    <li data-t="na">${IC("ajuste")}Ajuste no ato da venda</li>
    <li data-t="na">${IC("tomada")}Instalação</li>
    <li data-t="na depois">${IC("soma")}Inclusão de módulos de função</li>
    <li data-t="na depois">${IC("brilho")}Inclusão de módulos de estilo</li>
    <li data-t="depois">${IC("engrenagem")}Manutenção</li>
  </ul>
</div>
<h5>Quem vende</h5>
<p>Os vendedores precisam de formação própria: atendimento humanizado, capacidade de ler o perfil do usuário e de indicar a configuração certa. A publicidade também tem regras e cuidados, sem prometer cura nem reforçar estigmas.</p>`,

/* 14.4 Acompanhamento das vendas */
`${LADO(`<p>O projeto não acaba na venda. O que acontece depois alimenta os próximos produtos, fechando o ciclo do modelo. Clique em cada fonte de informação.</p>`, FOTO("8681899","Ron Lach","Atendente com fone de ouvido"), `O atendimento depois da venda é fonte de informação para o próximo projeto.`)}
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 250" role="img" aria-label="Ciclo de acompanhamento depois da venda">
    <g data-i="Canais de comunicação: atendimento, redes sociais e, sobretudo, os configuradores on-line, que registram as escolhas reais das pessoas."><rect class="z" x="20" y="20" width="180" height="56" rx="2"/><text x="110" y="53" text-anchor="middle">Comunicação</text></g>
    <g data-i="Manutenção: cada conserto mostra pontos fortes e fracos do produto e revela como as necessidades da pessoa mudaram com o tempo."><rect class="z" x="440" y="20" width="180" height="56" rx="2"/><text x="530" y="53" text-anchor="middle">Manutenção</text></g>
    <g data-i="Oficinas de cocriação e bricolagem: usuários adaptam seus produtos por conta própria. Reunir essas pessoas mostra soluções que a equipe nunca pensaria."><rect class="z" x="440" y="174" width="180" height="56" rx="2"/><text x="530" y="207" text-anchor="middle">Cocriação</text></g>
    <g data-i="Propostas para novos produtos: o que foi aprendido volta para a definição de funções e para o planejamento das próximas plataformas."><rect class="z" x="20" y="174" width="180" height="56" rx="2"/><text x="110" y="207" text-anchor="middle">Novos produtos</text></g>
    <rect class="nucleo" x="245" y="95" width="150" height="60" rx="2"/><text x="320" y="122" text-anchor="middle">Produto</text><text class="lb" x="320" y="140" text-anchor="middle">em uso</text>
    <path class="c1 fl" d="M200,48 L440,48 M530,76 L530,174 M440,202 L200,202 M110,174 L110,76"/>
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa fonte.</p>
</div>
<p>Volte ao modelo completo na aula <a href="#aula-04">05 Modelagem</a> para ver como a distribuição se liga de novo à descoberta de funções.</p>`
]

});

/* figuras do livro que entram no começo dos tópicos (js/livro.js) */
if (typeof LV_APLICA === "function") LV_APLICA();
