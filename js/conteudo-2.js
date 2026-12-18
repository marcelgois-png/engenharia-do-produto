/* Aulas 02 (Inovação), 03 (Concepção de produtos) e 04 (Gerenciamento de projetos).
   Texto escrito para o site a partir dos slides do professor; figuras redesenhadas. */
Object.assign(CONTEUDO, {

"01b": [
/* 02.1 Conceitos de inovação */
`${LADO(`<p>Inventar não basta. Uma inovação começa quando alguém percebe um mercado novo ou uma nova oportunidade para uma invenção baseada em tecnologia, e só se completa quando essa invenção passa pelo desenvolvimento, pela produção e pelo marketing até ter sucesso comercial. É um processo que se repete: cada volta ensina algo para a próxima.</p>
<p>Por isso, a solução de um problema científico ou um protótipo de laboratório ainda não muda a economia. Ela precisa virar produto, ser fabricada, vendida, distribuída, mantida e, depois, adaptada e atualizada.</p>`, FOTO("1136465","Johannes Plenio","Lâmpada incandescente sobre fundo escuro"), `Uma ideia só vira inovação quando chega ao mercado e passa a ser usada.`)}
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 250" role="img" aria-label="Ciclo de vida do produto: vendas e lucros ao longo do tempo">
    <g data-i="Concepção: só há investimento. O lucro é negativo e ainda não existem vendas."><rect class="zona" x="0" y="0" width="110" height="230"/><text class="lb" x="55" y="244" text-anchor="middle">Concepção</text></g>
    <g data-i="Introdução: as vendas começam devagar. O produto ainda paga o que custou para ser criado, e o foco é o desempenho."><rect class="zona" x="110" y="0" width="120" height="230"/><text class="lb" x="170" y="244" text-anchor="middle">Introdução</text></g>
    <g data-i="Crescimento: as vendas sobem rápido e o lucro aparece. Surgem variações do produto para públicos diferentes."><rect class="zona" x="230" y="0" width="140" height="230"/><text class="lb" x="300" y="244" text-anchor="middle">Crescimento</text></g>
    <g data-i="Maturidade: as vendas se estabilizam. A disputa passa a ser por padronização e custo."><rect class="zona" x="370" y="0" width="130" height="230"/><text class="lb" x="435" y="244" text-anchor="middle">Maturidade</text></g>
    <g data-i="Declínio: vendas e lucros caem. É a hora de renovar o produto ou abrir espaço para a próxima inovação."><rect class="zona" x="500" y="0" width="140" height="230"/><text class="lb" x="570" y="244" text-anchor="middle">Declínio</text></g>
    <path class="ln dv" d="M110,0 L110,230 M230,0 L230,230 M370,0 L370,230 M500,0 L500,230"/>
    <line class="ax" x1="0" y1="160" x2="640" y2="160"/>
    <path class="c1" d="M110,159 C170,156 205,120 260,90 S360,28 440,30 S565,70 635,118"/>
    <path class="c2" d="M0,160 L50,170 C85,190 115,200 145,194 C195,184 235,150 285,118 S385,72 445,78 S565,125 635,165"/>
    <text class="tx1" x="300" y="70">Vendas</text><text class="tx2" x="330" y="132">Lucros</text>
    <text class="lb" x="6" y="152">0</text>
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa fase do ciclo de vida.</p>
</div>
<p>O grau de novidade de uma inovação chama-se <b>inovatividade</b>. Produtos muito inovadores ficam numa ponta de uma escala contínua; produtos pouco inovadores, na outra. Duas perguntas ajudam a situar um produto nessa escala: novo para quem, e o que exatamente é novo?</p>
<div data-abas>
  <div class="ar-abas ar-espectro">
    <button type="button" data-i="Baixa inovatividade: melhorias sobre o que já existe, para quem já usa. O risco é pequeno e o ganho também."><b>Baixa</b>Melhoria do conhecido</button>
    <button type="button" class="on" data-i="Inovatividade moderada: algo é novo para a empresa ou para o cliente, mas não para os dois ao mesmo tempo."><b>Moderada</b>Novo para alguns</button>
    <button type="button" data-i="Alta inovatividade: novo para a empresa, para o mercado e para quem usa. Exige aprender tecnologia e convencer o público."><b>Alta</b>Novo para todos</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Poucos autores tratam a inovação como algo de um fator só. As escalas costumam misturar novidade para a empresa, para o mercado e para o cliente, incerteza e custo da tecnologia, experiência da empresa no negócio, benefícios para o cliente e mudanças no comportamento de quem usa.</p>`,

/* 02.2 Tipologias de inovação */
`<p>Há muitas formas de classificar inovações. Um levantamento encontrou 15 construtos e 51 escalas diferentes, com fronteiras confusas entre as categorias. Classificar continua útil, desde que se saiba o que cada classe quer dizer.</p>
<h5>Duas categorias</h5>
<ul class="ar-pares">
  <li>Contínua <i>/</i> descontínua</li><li>Incremental <i>/</i> radical</li><li>Evolutiva <i>/</i> revolucionária</li><li>Sustentadora <i>/</i> disruptiva</li>
  <li>Incremental <i>/</i> realmente nova</li><li>Rotina <i>/</i> radical</li><li>Original <i>/</i> reformulada</li><li>Inovação <i>/</i> renovação</li>
  <li>Variação <i>/</i> reorientação</li><li>Verdadeira <i>/</i> adoção</li><li>Instrumental <i>/</i> definitiva</li><li>Incremental <i>/</i> avanço</li>
</ul>
<h5>Três, quatro ou mais categorias</h5>
<table class="ar-tabela">
  <thead><tr><th>Número</th><th class="c-b">Exemplo de classes</th></tr></thead>
  <tbody>
    <tr><th>Três</th><td>Incremental, nova geração, radicalmente nova</td></tr>
    <tr><th>Quatro</th><td>Incremental, modular, arquitetônica, radical</td></tr>
    <tr><th>Cinco</th><td>Sistemática, maior, menor, incremental, não registrada</td></tr>
    <tr><th>Oito</th><td>Reformulação, novas peças, relançamento, melhorias, novos produtos, novo usuário, novo mercado, novos clientes</td></tr>
  </tbody>
</table>
<p>Para comparar tipologias, vale separar duas perspectivas. A <b>macro</b> olha para fora da empresa: novos paradigmas que mudam a ciência, a tecnologia ou a estrutura de um setor inteiro. A <b>micro</b> olha para dentro: mercados, recursos, habilidades e estratégias que a empresa já tem. Cruzando as duas com marketing e tecnologia, chega-se a uma tipologia que une as visões. Clique em cada tipo.</p>
<div data-abas data-mat>
  <div class="ar-mat" aria-hidden="true">
    <b></b><b class="h">Macro</b><b class="h">Micro</b>
    <b>Marketing</b><span data-c="0"></span><span data-c="1"></span>
    <b>Tecnologia</b><span data-c="2"></span><span data-c="3"></span>
  </div>
  <div class="ar-abas">
    <button type="button" class="on" data-c="0 1 2 3" data-i="Radical: muda tudo ao mesmo tempo. Há descontinuidade de marketing e de tecnologia, no nível macro e no micro."><b>01</b>Radical</button>
    <button type="button" data-c="0 1 3" data-i="Realmente nova: descontinuidade no nível macro em marketing ou em tecnologia (não nos dois), com qualquer combinação no nível micro. Muitos autores confundem radical e realmente nova; olhar as curvas S de tecnologia e de mercado ajuda a separar."><b>02</b>Realmente nova</button>
    <button type="button" data-c="1 3" data-i="Incremental: novos recursos, benefícios ou melhorias sobre uma tecnologia que já existe, num mercado que já existe. Só o nível micro muda."><b>03</b>Incremental</button>
    <button type="button" data-c="1" data-i="Imitativa: a empresa adota algo que o mercado já conhece. É novo para ela, não para o mundo."><b>04</b>Imitativa</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Uma inovação de descontinuidade tecnológica costuma prometer desempenho de 5 a 10 vezes maior, custos 30% a 50% menores ou recursos que ninguém oferecia.</p>
${TRIO([FOTO("38704002","Đậu Photograph","Teclas de uma máquina de escrever"), `Da máquina de escrever ao computador`, `O texto deixa o papel e passa a ser editado na tela.`], [FOTO("34160686","Petra Ryan","Telefone de disco"), `Do telefone fixo ao celular`, `A linha presa à parede dá lugar ao aparelho que vai no bolso.`], [FOTO("110844","Mike Bird","Carro elétrico sendo carregado"), `Do motor a combustão ao elétrico`, `Muda a fonte de energia e, com ela, a cadeia de fornecedores.`])}`,

/* 02.3 Processo de inovação */
`<p>De onde vem uma inovação? Ela pode ser <b>puxada pelo mercado</b>, quando nasce de ouvir os usuários, ou <b>empurrada</b> por uma nova tecnologia ou por um novo significado proposto pelo design. Cruzando o quanto muda a função com o quanto muda o significado do produto, aparecem quatro caminhos.</p>
${TRIO([FOTO("5699475","Alex Green","Pessoa anotando numa prancheta durante uma conversa"), `Puxada pelo mercado`, `Nasce de ouvir e observar quem usa.`], [FOTO("8442366","Pavel Danilyuk","Pesquisadores trabalhando num laboratório"), `Empurrada pela tecnologia`, `Nasce de uma descoberta que procura aplicação.`], [FOTO("9617369","Ron Lach","Projetista desenhando numa prancheta sob a luz de uma luminária"), `Empurrada pelo design`, `Nasce de um novo significado proposto para o produto.`])}
<div data-abas>
      <div class="ar-abas ar-quad">
      <button type="button" data-i="Muda o significado, não a técnica: o design propõe uma nova razão para usar o produto. Empurrada pelo design."><b>Significado novo · função conhecida</b>Geração de novos significados</button>
      <button type="button" data-i="Muda a técnica e o significado juntos: a nova tecnologia abre um uso que ninguém imaginava. São as inovações mais raras."><b>Significado novo · função nova</b>Ruptura de tecnologia e sentido</button>
      <button type="button" class="on" data-i="Pequenos ajustes no que já funciona, guiados pelo que os usuários pedem. Puxada pelo mercado e centrada no usuário."><b>Significado conhecido · função conhecida</b>Melhoria incremental</button>
      <button type="button" data-i="A técnica dá um salto e o uso continua o mesmo. Empurrada pela tecnologia."><b>Significado conhecido · função nova</b>Melhoria radical</button>
    </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Quando a sociedade muda, os produtos acompanham: a adaptação às evoluções socioculturais fica entre a melhoria incremental e a criação de novos significados.</p>
<p>Ao longo do tempo, a ênfase também muda de forma previsível: primeiro o desempenho, depois a variedade, por fim a padronização e o custo. A evolução de uma inovação quase nunca termina.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="No começo, o que vende é fazer a tarefa melhor. As empresas disputam desempenho."><b>01</b>Desempenho</button>
    <button type="button" data-i="Com o produto aceito, aparecem versões para gostos e usos diferentes."><b>02</b>Variedade</button>
    <button type="button" data-i="No fim, um desenho dominante se impõe e a disputa passa a ser por custo."><b>03</b>Padronização e custo</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`,

/* 02.4 Patentes */
`${LADO(`<p>Uma inovação pode ser copiada. A propriedade industrial dá ao titular o direito de impedir que outros fabriquem ou vendam a criação sem autorização, por um tempo limitado e só no país onde foi concedida. No Brasil, o pedido é feito ao INPI, segundo a Lei da Propriedade Industrial (Lei 9.279/1996).</p>`, FOTO("6615086","Tima Miroshnichenko","Compasso sobre um desenho técnico"), `O pedido de patente descreve a solução com texto e desenhos técnicos.`)}
<table class="ar-tabela">
  <thead><tr><th></th><th class="c-b">Patente de invenção</th><th class="c-m">Modelo de utilidade</th><th class="c-s">Desenho industrial</th></tr></thead>
  <tbody>
    <tr><th>Protege</th><td>Uma solução técnica nova para um problema</td><td>Uma melhoria funcional no uso ou na fabricação de um objeto</td><td>A forma ornamental de um objeto, suas linhas e cores</td></tr>
    <tr><th>Exige</th><td>Novidade, atividade inventiva e aplicação industrial</td><td>Novidade, ato inventivo e aplicação industrial</td><td>Novidade e originalidade</td></tr>
    <tr><th>Tipo</th><td>Patente</td><td>Patente</td><td>Registro</td></tr>
    <tr><th>Duração</th><td>20 anos do depósito</td><td>15 anos do depósito</td><td>10 anos, prorrogáveis até 25</td></tr>
  </tbody>
</table>
<p>O caminho de um pedido de patente tem cinco passos. Clique em cada um.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Antes de tudo, procurar se a ideia já existe, nas bases do INPI e em bases internacionais. Isso também mostra o que os concorrentes andam fazendo."><b>01</b>Busca de anterioridade</button>
    <button type="button" data-i="O pedido descreve a invenção com clareza suficiente para alguém da área reproduzi-la, e define nas reivindicações o que se quer proteger."><b>02</b>Redação e depósito</button>
    <button type="button" data-i="O pedido fica em sigilo por 18 meses a partir do depósito. Depois é publicado e qualquer pessoa pode consultá-lo."><b>03</b>Sigilo e publicação</button>
    <button type="button" data-i="O depositante pede o exame técnico, em até 36 meses do depósito. O examinador confere novidade, atividade inventiva e aplicação industrial."><b>04</b>Exame</button>
    <button type="button" data-i="Aprovada, a patente é concedida. A partir daí é preciso pagar anuidades para mantê-la em vigor."><b>05</b>Concessão</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Publicar um artigo ou mostrar o protótipo numa feira antes do depósito pode destruir a novidade. No projeto da disciplina, as equipes fazem a busca de anterioridade na <a href="https://busca.inpi.gov.br/pePI/" target="_blank" rel="noopener">base do INPI</a> como parte da análise de produtos concorrentes.</p>`
],

"02": [
/* 03.1 Definições e abordagens */
`${LADO(`<p>Projetar um produto é transformar uma oportunidade de mercado e um conjunto de hipóteses sobre a tecnologia em algo que se pode comprar (Krishnan e Ulrich, 2001). Cada área enxerga essa transformação de um jeito. Clique em cada uma.</p>`, FOTO("5324973","Anna Shvets","Equipe reunida em volta de desenhos de projeto"), `Várias áreas da empresa trabalham sobre o mesmo projeto.`)}
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Para o marketing, o produto é um conjunto de atributos que atende um mercado, a um preço, com lucro."><b>01</b>Marketing</button>
    <button type="button" data-i="Para a organização, o produto é o resultado de um processo da empresa, alinhado à sua estratégia."><b>02</b>Organização</button>
    <button type="button" data-i="Para a engenharia, o produto é um conjunto complexo de componentes, fruto do engenho de quem projeta."><b>03</b>Engenharia</button>
    <button type="button" data-i="Para as operações, o produto é uma sequência de etapas que vai da concepção à entrega."><b>04</b>Operações</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>A forma de organizar a concepção também mudou com o tempo. Escolha uma abordagem e veja como as atividades se sobrepõem.</p>
<div data-modo>
  <div class="ar-modos">
    <button type="button" class="on" data-m="seq" data-i="Engenharia sequencial: cada área termina a sua parte e passa adiante. Predomina a hierarquia, o P&D fica isolado e é difícil medir o desempenho.">Sequencial</button>
    <button type="button" data-m="sim" data-i="Engenharia simultânea: as atividades andam em paralelo, com mais troca entre as áreas e atenção aos impactos do projeto em fornecedores, produção e usuários.">Simultânea</button>
    <button type="button" data-m="int" data-i="Desenvolvimento integrado: equipes multifuncionais, estratégia, P&D e projeto alinhados, e recursos acompanhados por indicadores. O tempo total cai ainda mais.">Integrado</button>
  </div>
  <div class="ar-barras">
    <div class="r">Criação dos desenhos<div class="t"><i data-seq="0,25" data-sim="0,30" data-int="0,28"></i></div></div>
    <div class="r">Otimização dos desenhos<div class="t"><i data-seq="25,25" data-sim="14,30" data-int="8,28"></i></div></div>
    <div class="r">Criação dos processos<div class="t"><i data-seq="50,25" data-sim="24,30" data-int="5,30"></i></div></div>
    <div class="r">Otimização dos processos<div class="t"><i data-seq="75,25" data-sim="38,30" data-int="18,30"></i></div></div>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Há ainda a filosofia de decisão. Na abordagem <b>por ponto</b> (point-based), escolhe-se cedo uma ideia promissora e ela é aperfeiçoada, o que tende a um ótimo local. No <b>funil</b>, várias opções andam juntas e são eliminadas aos poucos. Na abordagem <b>por conjuntos</b> (set-based), as opções evoluem em paralelo e convergem, buscando um ótimo global.</p>
<div class="ar-svg">
  <svg viewBox="0 -30 640 180" role="img" aria-label="Três filosofias de decisão">
    <g><line class="ln fl" x1="20" y1="75" x2="190" y2="75"/><rect class="z" x="186" y="69" width="12" height="12"/><text x="105" y="-10" text-anchor="middle">Por ponto</text></g>
    <g><path class="ln fl" d="M230,20 L400,75 M230,45 L330,60 M230,75 L400,75 M230,105 L320,95 M230,130 L360,90"/><rect class="z" x="396" y="69" width="12" height="12"/><text x="315" y="-10" text-anchor="middle">Funil</text></g>
    <g><path class="c1 fl" d="M440,20 C520,20 560,70 620,75 M440,45 C520,45 560,72 620,75 M440,75 L620,75 M440,105 C520,105 560,78 620,75 M440,130 C520,130 560,80 620,75"/><rect class="z" x="614" y="69" width="12" height="12"/><text x="530" y="-10" text-anchor="middle">Por conjuntos</text></g>
  </svg>
</div>
${LEG("Figura",10,"Abordagens point-based vs. set-based",78)}`,

/* 03.2 A concepção e a fabricação */
`<p>A maioria dos produtos novos entra num sistema de produção que já existe. Por isso a concepção depende de como a fábrica trabalha, e a relação entre volume e variedade explica boa parte das escolhas. Clique em cada sistema.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 280" role="img" aria-label="Sistemas de produção por volume e variedade">
    <line class="ax" x1="60" y1="20" x2="60" y2="240"/><line class="ax" x1="60" y1="240" x2="630" y2="240"/>
    <text class="lb" x="630" y="262" text-anchor="end">Volume →</text><text class="lb" x="50" y="20" text-anchor="end" transform="rotate(-90 50 20)">← Variedade</text>
    <g data-i="Produção artesanal: cada cliente pode virar um projeto novo, mesmo para produtos complexos. Muita variedade, pouco volume."><rect class="z" x="80" y="40" width="150" height="40" rx="2"/><text x="155" y="64" text-anchor="middle">Artesanal</text></g>
    <g data-i="Produção em massa: economia de escala e preços baixos, sem atender às particularidades de quem usa. Muito volume, pouca variedade."><rect class="z" x="450" y="190" width="160" height="40" rx="2"/><text x="530" y="214" text-anchor="middle">Em massa</text></g>
    <g data-i="Produção enxuta: o projeto do produto se ajusta para oferecer a variedade que o consumidor espera, sem perder eficiência."><rect class="z" x="270" y="120" width="160" height="40" rx="2"/><text x="350" y="144" text-anchor="middle">Enxuta (lean)</text></g>
    <g data-i="Customização em massa: produtos radicalmente modulares, feitos em sistemas de produção reconfiguráveis. Muito volume e muita variedade."><rect class="z" x="430" y="40" width="190" height="40" rx="2"/><text x="525" y="64" text-anchor="middle">Customização em massa</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique num sistema de produção.</p>
</div>
${LEG("Figura",13,"Evolução dos paradigmas de fabricação (KOREN, 2010)",85)}
${TRIO([FOTO("32357250","HONG SON","Marceneiro cortando madeira numa oficina"), `Artesanal`, `Uma peça por vez, feita sob medida.`], [FOTO("13974251","Frans van Heerden","Linha de esteiras numa fábrica"), `Em massa`, `Grandes volumes do mesmo produto.`], [FOTO("19588204","Jakub Zerdzicki","Impressora 3D em funcionamento"), `Customização em massa`, `Variedade com custo próximo ao da produção em série.`])}
<p>Três desses paradigmas, lado a lado.</p>
<table class="ar-tabela">
  <thead><tr><th>Variáveis</th><th class="c-b">Produção em massa</th><th class="c-m">Produção enxuta</th><th class="c-s">Customização em massa</th></tr></thead>
  <tbody>
    <tr><th>Foco</th><td>Eficiência, pela estabilidade e pelo controle</td><td>Redução de perdas e desperdícios e melhoria dos serviços</td><td>Variedade e customização, pela flexibilidade e pela rapidez de resposta</td></tr>
    <tr><th>Objetivo</th><td>Desenvolver, produzir, vender e fornecer bens e serviços a preços baixos e em alto volume</td><td>Eliminar perdas, criar fluxo de valor e buscar a perfeição pela melhoria contínua</td><td>Fornecer uma variedade de produtos que respondem às necessidades específicas do cliente</td></tr>
    <tr><th>Atributos principais</th><td>Demanda estável e ampla, mercados homogêneos, tempos de concepção longos e produtos de ciclo de vida longo</td><td>Evitar custos elevados, equipes qualificadas e polivalentes, máquinas adaptadas para conjugar volume e variedade</td><td>Demanda fragmentada, nichos de mercado heterogêneos, tempos de concepção longos e produtos de ciclo de vida curto</td></tr>
    <tr><th>Mercado</th><td>Demanda maior do que a oferta</td><td>Demanda maior do que a oferta</td><td>Demanda menor do que a oferta</td></tr>
    <tr><th>Condições</th><td>Mercados homogêneos</td><td>Mercados homogêneos</td><td>Mercados heterogêneos</td></tr>
    <tr><th>Produtos</th><td>Pequena variedade e ciclo de vida longo</td><td>Variedade média e ciclo de vida longo</td><td>Alta variedade e ciclo de vida curto</td></tr>
    <tr><th>Estratégia comercial</th><td>Ignorar os mercados de nicho (economias de escala)</td><td>Economias de escala</td><td>Venda focada em mercados de nicho (economias de gama)</td></tr>
  </tbody>
</table>
${LEG("Tabela",10,"Paradigmas da produção industrial (MOURTZIS, DOUKAS, 2014)",89)}
<p>Para produtos assistivos a tensão é forte: cada pessoa tem necessidades próprias, mas o produto precisa de escala para ter preço acessível. Módulos e plataformas são a saída mais comum, assunto das próximas aulas.</p>`,

/* 03.3 Características do processo de concepção */
`<p>Cinco características tornam a concepção diferente de outras atividades da empresa. Clique em cada uma.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Incerteza e risco: alguém pode lançar algo parecido antes, a equipe pode apostar na ideia errada e decisões importantes são tomadas muito cedo."><b>01</b>Incerteza e risco</button>
    <button type="button" data-i="Impacto do início no fim: entre 80% e 90% do custo do produto já fica comprometido durante a concepção, embora pouco dinheiro tenha sido gasto até ali."><b>02</b>Impacto do início no fim</button>
    <button type="button" data-i="Ciclo fechado: projetar, construir, testar e otimizar se repetem. Não é rotina, e por isso é mais difícil enxergar desperdícios."><b>03</b>Ciclo fechado</button>
    <button type="button" data-i="Complexidade: muitas fontes de informação (mercado, legislação, competências da empresa), interesses em conflito (marketing, produção, clientes, diretoria) e informações de natureza diferente."><b>04</b>Complexidade</button>
    <button type="button" data-i="Visão de longo prazo: a concepção prepara todo o ciclo de vida, da introdução ao declínio, e o retorno só vem anos depois."><b>05</b>Visão de longo prazo</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>O segundo ponto merece um gráfico. Durante o projeto gasta-se pouco, mas quase todo o custo futuro já fica decidido. Na produção, sobra uma margem pequena para reduzir custos. Clique nas curvas e nas faixas.</p>
${FIG(12)}`,

/* 03.4 Os produtos e as deficiências */
`<p>Pessoa com deficiência é quem tem uma ou mais deficiências, limitações de atividade ou restrições de participação, ou uma combinação delas (ISO 9999). A Classificação Internacional de Funcionalidade, Incapacidade e Saúde (CIF), da OMS, separa as <b>funções</b> do corpo, que são fisiológicas e psicológicas, das <b>estruturas</b>, que são as partes anatômicas. Deficiência é um problema numa função ou numa estrutura.</p>
<div class="ar-nums">
  <div><strong>1,3 bilhão</strong><span>de pessoas vivem com alguma deficiência importante, cerca de 1 em cada 6 no mundo (OMS, 2023).</span></div>
  <div><strong>+</strong><span>A deficiência é mais comum entre mulheres, pessoas idosas e pessoas pobres.</span></div>
</div>
${LADO(`<p>Na CIF, a deficiência não está só no corpo: ela surge da interação entre a condição de saúde, o que a pessoa consegue fazer e o ambiente. Clique em cada componente.</p>`, FOTO("8415506","SHVETS production","Mulher empurra um homem em cadeira de rodas diante de uma escadaria"), `A escadaria, e não a cadeira de rodas, é o que impede a entrada.`)}
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 250" role="img" aria-label="Componentes da CIF e suas interações">
    <path class="ln" d="M320,47 L320,93 M320,47 L110,93 M320,47 L530,93 M195,113 L235,113 M405,113 L445,113 M110,133 L200,187 M320,133 L200,187 M320,133 L440,187 M530,133 L440,187"/>
    <g data-i="Problema de saúde: doença, lesão ou distúrbio. É o ponto de partida, mas não define sozinha a deficiência."><rect class="z" x="225" y="7" width="190" height="40" rx="2"/><text x="320" y="31" text-anchor="middle">Problema de saúde</text></g>
    <g data-i="Funções orgânicas e estruturas anatômicas: o que acontece no organismo. Uma perda ou um desvio importante aqui é uma deficiência."><rect class="z" x="25" y="93" width="170" height="40" rx="2"/><text x="110" y="110" text-anchor="middle">Funções orgânicas e</text><text x="110" y="125" text-anchor="middle">estruturas anatômicas</text></g>
    <g data-i="Atividades: as tarefas que a pessoa executa. Quando ela tem dificuldade, fala-se em limitação de atividade."><rect class="z" x="235" y="93" width="170" height="40" rx="2"/><text x="320" y="117" text-anchor="middle">Atividades</text></g>
    <g data-i="Participação: o envolvimento na vida social, no trabalho, na escola. Quando é impedido, fala-se em restrição de participação."><rect class="z" x="445" y="93" width="170" height="40" rx="2"/><text x="530" y="117" text-anchor="middle">Participação</text></g>
    <g data-i="Fatores ambientais: o mundo físico, social e de atitudes. É aqui que o produto assistivo atua, como facilitador."><rect class="z" x="110" y="187" width="180" height="40" rx="2"/><text x="200" y="211" text-anchor="middle">Fatores ambientais</text></g>
    <g data-i="Fatores pessoais: idade, gênero, hábitos, história de vida. Influenciam como cada pessoa lida com a deficiência e aceita um produto."><rect class="z" x="350" y="187" width="180" height="40" rx="2"/><text x="440" y="211" text-anchor="middle">Fatores pessoais</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique num componente.</p>
</div>
${LEG("Figura",1,"Componentes da CIF",21)}
<p>Os modelos conceituais mudam onde se procura a solução: no indivíduo, que deve ser curado ou reabilitado, ou na sociedade, que deve remover barreiras.</p>
<table class="ar-tabela ar-tabela-3">
  <thead><tr><th class="c-b">Modelo</th><th class="c-m">Tratamento</th><th class="c-s">Prevenção</th></tr></thead>
  <tbody>
    <tr><td>Individual · biomédico</td><td>Cura por meios técnicos</td><td>Triagem para eliminar a origem do problema</td></tr>
    <tr><td>Individual · funcional</td><td>Reabilitação em serviços especializados</td><td>Tratamento precoce, para evitar que a situação evolua</td></tr>
    <tr><td>Social · acessibilidade</td><td>Adaptações, acessibilidade e serviços de apoio</td><td>Eliminação de barreiras econômicas, físicas e sociais</td></tr>
    <tr><td>Social · direitos humanos</td><td>Regras políticas e sociais comuns a todos</td><td>Reconhecimento dos direitos fundamentais</td></tr>
  </tbody>
</table>
${LEG("Tabela",2,"Os modelos conceituais das deficiências (DELCEY, 2002; RAVAUD, 1999)",16)}
<p>No projeto, isso se traduz em duas famílias de abordagens, conforme o público. Escolha uma ponta da escala.</p>
<div data-abas>
  <div class="ar-abas ar-espectro">
    <button type="button" class="on" data-i="Abordagens universalistas (design para todos, design inclusivo): um mesmo produto serve a quem não tem deficiência e a quem tem deficiências leves."><b>Universal</b>Design para todos · inclusivo</button>
    <button type="button" data-i="Abordagens especializadas (projeto adaptativo, design para a deficiência): o produto é feito ou ajustado para pessoas com deficiências graves."><b>Especializado</b>Adaptativo · para a deficiência</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`
],

"03": [
/* 04.1 Um projeto e sua equipe de execução */
`<p>Projeto é um esforço temporário para criar um produto, serviço ou resultado único. Tem começo e fim definidos e termina quando os objetivos são atingidos, ou quando se percebe que não serão, ou que já não fazem sentido (PMI, PMBOK).</p>
<!--caso:Um festival de música em João Pessoa|Projeto em equipe-->
${LADO(`<p>Para treinar, a turma planeja junta um projeto fora da engenharia: um festival de música de três dias, com vários estilos, que valorize a produção cultural local e se espalhe por vários pontos de João Pessoa.</p>
<p>O festival acompanha a aula inteira. Guarde três perguntas para responder ao longo deste tópico:</p>`, FOTO("5193532","Maor Attias","Palco iluminado e público num show à noite"))}
<ol class="ar-rank">
  <li><span>01</span>De que demanda nasce o festival: mercado, oportunidade, cliente, tecnologia ou lei?</li>
  <li><span>02</span>Quem são as partes interessadas, a favor e contra?</li>
  <li><span>03</span>Que estrutura de equipe faz sentido para organizar o evento?</li>
</ol>
<!--/caso-->
<p>Projetos nascem de demandas. Clique em cada origem.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Demanda de mercado: carros elétricos para clientes preocupados com o ambiente."><b>01</b>Mercado</button>
    <button type="button" data-i="Oportunidade: criar um campus aproveitando uma política de expansão das universidades."><b>02</b>Oportunidade</button>
    <button type="button" data-i="Solicitação de cliente: o projeto de uma casa, de um prédio ou da expansão de uma rede elétrica."><b>03</b>Cliente</button>
    <button type="button" data-i="Avanço tecnológico: um produto mais rápido, leve e moderno que o dos concorrentes."><b>04</b>Tecnologia</button>
    <button type="button" data-i="Requisito legal: uma nova lei obriga as empresas a reaproveitar peças usadas dos seus produtos."><b>05</b>Lei</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Partes interessadas são pessoas ou organizações envolvidas no projeto, ou afetadas, para o bem ou para o mal, pelo seu andamento ou pelo seu fim.</p>
<div class="ar-ninho">
  <div data-n="Partes interessadas">
    <p class="lado"><span>Patrocinador</span><span>Clientes e usuários</span><span>Fornecedores</span><span>Gerentes funcionais</span><span>Gestão de operações</span><span>Escritório de projetos</span><span>Gerentes de programa e de portfólio</span></p>
    <div data-n="Equipe do projeto">
      <p class="lado"><span>Membros da equipe</span></p>
      <div data-n="Equipe de gerenciamento">
        <div class="nucleo" data-n="Gerente do projeto"></div>
      </div>
    </div>
  </div>
</div>
${LADO(`<p>A equipe pode ser organizada de vários jeitos, numa escala que vai da estrutura funcional pura à estrutura por projetos. Clique em cada ponto.</p>`, FOTO("7095043","cottonbro studio","Orquestra de cordas tocando"), `Numa orquestra, cada naipe tem sua função e todos seguem o mesmo plano.`)}
<div data-abas>
  <div class="ar-abas ar-espectro">
    <button type="button" data-i="Funcional: cada pessoa responde ao chefe do seu departamento. O projeto é tarefa a mais e o gerente de projeto tem pouca autoridade."><b>01</b>Funcional</button>
    <button type="button" data-i="Matricial fraca: o projeto tem um coordenador, mas quem decide ainda é o gerente funcional."><b>02</b>Matricial fraca</button>
    <button type="button" class="on" data-i="Matricial balanceada: gerente funcional e gerente de projeto dividem a autoridade. É a forma das equipes da disciplina."><b>03</b>Balanceada</button>
    <button type="button" data-i="Matricial forte: o gerente de projeto tem autoridade e equipe quase dedicada."><b>04</b>Matricial forte</button>
    <button type="button" data-i="Por projetos: a equipe é toda dedicada e responde ao gerente do projeto até o fim."><b>05</b>Por projetos</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`,

/* 04.2 Etapas do processo de gerenciamento */
`<p>Gerenciar um projeto é aplicar conhecimento, habilidades, ferramentas e técnicas às suas atividades para atender aos requisitos. O trabalho se organiza em cinco grupos de processos.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Iniciação: processos que autorizam o começo do projeto."><b>01</b>Iniciação</button>
    <button type="button" data-i="Planejamento: definir escopo, objetivos e o caminho para chegar lá."><b>02</b>Planejamento</button>
    <button type="button" data-i="Execução: fazer o trabalho definido no plano de gerenciamento."><b>03</b>Execução</button>
    <button type="button" data-i="Monitoramento e controle: acompanhar, revisar e corrigir o andamento e o desempenho. Acontece durante todo o projeto."><b>04</b>Monitoramento e controle</button>
    <button type="button" data-i="Encerramento: finalizar as atividades de todos os grupos e fechar o projeto."><b>05</b>Encerramento</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Esses grupos não são fases que acontecem uma vez: eles se sobrepõem, e o monitoramento acompanha os outros do começo ao fim.</p>
<div class="ar-barras">
  <div class="r">Iniciação<div class="t"><i style="left:0;width:12%"></i></div></div>
  <div class="r">Planejamento<div class="t"><i style="left:8%;width:40%"></i></div></div>
  <div class="r">Execução<div class="t"><i style="left:25%;width:65%"></i></div></div>
  <div class="r">Monitoramento<div class="t"><i style="left:0;width:100%"></i></div></div>
</div>`,

/* 04.3 Iniciação e planejamento */
`<p>Na <b>iniciação</b>, a equipe escreve o termo de abertura do projeto. A aprovação vem de fora da equipe, junto com o financiamento e a indicação do gerente.</p>
<p>O <b>planejamento</b> começa pela Estrutura Analítica do Projeto (EAP, ou WBS em inglês): a divisão das entregas e do trabalho em partes menores, mais fáceis de gerenciar. Ela desce em três níveis: entregas, que são resultados que podem ser avaliados; pacotes de trabalho, que são conjuntos de atividades; e atividades, escritas com verbo e substantivo.</p>
<!--caso:A EAP do festival|Projeto em equipe-->
<p>A EAP do festival de música, do projeto até as atividades. Destaque cada nível.</p>
<div class="ar-eap" data-modo>
  <div class="ar-modos">
    <button type="button" class="on" data-m="tudo" data-i="A EAP completa, do projeto até as atividades.">Tudo</button>
    <button type="button" data-m="ent" data-i="Entregas: resultados tangíveis, mensuráveis e que podem ser avaliados.">Entregas</button>
    <button type="button" data-m="pac" data-i="Pacotes de trabalho: conjuntos de atividades que a equipe executa.">Pacotes</button>
    <button type="button" data-m="ati" data-i="Atividades: ações escritas com verbo e substantivo.">Atividades</button>
  </div>
  <ul><li><span>Festival de música</span>
    <ul>
      <li class="l1"><span>Programação</span><ul>
        <li class="l2"><span>Curadoria</span><ul><li class="l3"><span>Levantar artistas locais</span></li><li class="l3"><span>Distribuir estilos pelos dias</span></li></ul></li>
        <li class="l2"><span>Contratos</span><ul><li class="l3"><span>Negociar cachês</span></li><li class="l3"><span>Assinar contratos</span></li></ul></li></ul></li>
      <li class="l1"><span>Espaços</span><ul>
        <li class="l2"><span>Palcos nos bairros</span><ul><li class="l3"><span>Escolher os pontos da cidade</span></li><li class="l3"><span>Obter as licenças</span></li></ul></li>
        <li class="l2"><span>Estrutura</span><ul><li class="l3"><span>Alugar som e luz</span></li><li class="l3"><span>Montar os palcos</span></li></ul></li></ul></li>
      <li class="l1"><span>Público</span><ul>
        <li class="l2"><span>Divulgação</span><ul><li class="l3"><span>Criar a identidade visual</span></li><li class="l3"><span>Publicar a programação</span></li></ul></li>
        <li class="l2"><span>Acessibilidade</span><ul><li class="l3"><span>Contratar intérpretes de Libras</span></li><li class="l3"><span>Reservar áreas acessíveis</span></li></ul></li></ul></li>
    </ul></li></ul>
  <p class="ar-out" aria-live="polite"></p>
</div>
<!--/caso-->
<p>Duas situações a evitar: muitos pacotes de trabalho debaixo do mesmo item, e muitas entregas dentro de um mesmo produto. Os dois sinais indicam que falta um nível intermediário.</p>
${LADO(`<p>Com as atividades definidas, monta-se o <b>cronograma</b>. Os prazos dependem dos recursos e da sequência entre atividades: no caso mais comum, uma só começa quando a anterior termina (término-início); em outros, basta que a anterior tenha começado (início-início). O método do caminho crítico (CPM) calcula o prazo total e mostra quais atividades não podem atrasar. Passe por cada atividade e depois mostre o caminho crítico.</p>`, FOTO("7366","Startup Stock Photos","Pessoa desenhando um fluxo num quadro branco","startup-photos.jpg"), `A sequência das atividades costuma nascer num quadro, antes de ir para o software.`)}
<div data-altbox>
  <div class="ar-svg" data-svg>
    <svg viewBox="0 -8 640 236" role="img" aria-label="Rede de atividades do exemplo de cronograma">
      <defs><marker id="cpmSeta" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="seta" d="M0,0 L8,4 L0,8 z"/></marker></defs>
      <g class="ln" marker-end="url(#cpmSeta)">
        <line class="ka" x1="68" y1="60" x2="122" y2="60"/><line x1="178" y1="60" x2="232" y2="20"/><line class="ka" x1="178" y1="60" x2="232" y2="110"/>
        <line x1="288" y1="20" x2="342" y2="20"/><line x1="398" y1="20" x2="452" y2="80"/><line class="ka" x1="288" y1="110" x2="452" y2="80"/>
        <line x1="288" y1="110" x2="452" y2="170"/><line x1="68" y1="190" x2="172" y2="190"/><line x1="228" y1="190" x2="452" y2="170"/>
        <line class="ka" x1="508" y1="80" x2="562" y2="110"/><line x1="508" y1="170" x2="562" y2="110"/>
      </g>
      <g class="k" data-i="A · 2 dias. Começa no dia 0 e termina no dia 2. Folga zero: está no caminho crítico."><rect class="z" x="12" y="43" width="56" height="34" rx="2"/><text x="40" y="64" text-anchor="middle">A · 2</text></g>
      <g data-i="B · 8 dias. Pode começar no dia 0 ou até no dia 5 sem atrasar o projeto: folga de 5 dias."><rect class="z" x="12" y="173" width="56" height="34" rx="2"/><text x="40" y="194" text-anchor="middle">B · 8</text></g>
      <g class="k" data-i="C · 3 dias. Depende de A. Do dia 2 ao dia 5, sem folga: caminho crítico."><rect class="z" x="122" y="43" width="56" height="34" rx="2"/><text x="150" y="64" text-anchor="middle">C · 3</text></g>
      <g data-i="D · 2 dias. Depende de C. Pode ocupar do dia 5 ao 7, mas aceita até 4 dias de folga."><rect class="z" x="232" y="3" width="56" height="34" rx="2"/><text x="260" y="24" text-anchor="middle">D · 2</text></g>
      <g class="k" data-i="E · 10 dias. Depende de C. Do dia 5 ao dia 15, sem folga: é a atividade mais longa do caminho crítico."><rect class="z" x="232" y="93" width="56" height="34" rx="2"/><text x="260" y="114" text-anchor="middle">E · 10</text></g>
      <g data-i="F · 4 dias. Depende de B. Do dia 8 ao 12 no mais cedo; tem 5 dias de folga."><rect class="z" x="172" y="173" width="56" height="34" rx="2"/><text x="200" y="194" text-anchor="middle">F · 4</text></g>
      <g data-i="G · 4 dias. Depende de D. Do dia 7 ao 11; folga de 4 dias."><rect class="z" x="342" y="3" width="56" height="34" rx="2"/><text x="370" y="24" text-anchor="middle">G · 4</text></g>
      <g class="k" data-i="I · 3 dias. Depende de E e de G. Do dia 15 ao 18, sem folga: caminho crítico."><rect class="z" x="452" y="63" width="56" height="34" rx="2"/><text x="480" y="84" text-anchor="middle">I · 3</text></g>
      <g data-i="H · 1 dia. Depende de E e de F. Do dia 15 ao 16; folga de 2 dias."><rect class="z" x="452" y="153" width="56" height="34" rx="2"/><text x="480" y="174" text-anchor="middle">H · 1</text></g>
      <g class="k" data-i="J · 2 dias. Depende de I e de H. Do dia 18 ao dia 20, fim do projeto. Sem folga."><rect class="z" x="562" y="93" width="56" height="34" rx="2"/><text x="590" y="114" text-anchor="middle">J · 2</text></g>
    </svg>
    <p class="ar-out" aria-live="polite">Clique numa atividade para ver datas e folga.</p>
  </div>
  <button type="button" class="ar-btn" data-alt data-on="Mostrar o caminho crítico" data-off="Esconder o caminho crítico">Mostrar o caminho crítico</button>
  <div class="ar-gantt">
    <div class="r">A<div class="t"><i class="k" style="left:0;width:10%"></i></div></div>
    <div class="r">B<div class="t"><i style="left:0;width:40%"></i><u style="left:40%;width:25%"></u></div></div>
    <div class="r">C<div class="t"><i class="k" style="left:10%;width:15%"></i></div></div>
    <div class="r">D<div class="t"><i style="left:25%;width:10%"></i><u style="left:35%;width:20%"></u></div></div>
    <div class="r">E<div class="t"><i class="k" style="left:25%;width:50%"></i></div></div>
    <div class="r">F<div class="t"><i style="left:40%;width:20%"></i><u style="left:60%;width:25%"></u></div></div>
    <div class="r">G<div class="t"><i style="left:35%;width:20%"></i><u style="left:55%;width:20%"></u></div></div>
    <div class="r">H<div class="t"><i style="left:75%;width:5%"></i><u style="left:80%;width:10%"></u></div></div>
    <div class="r">I<div class="t"><i class="k" style="left:75%;width:15%"></i></div></div>
    <div class="r">J<div class="t"><i class="k" style="left:90%;width:10%"></i></div></div>
    <div class="esc"><span></span><div><span>0</span><span>5</span><span>10</span><span>15</span><span>20 dias</span></div></div>
  </div>
</div>
<p>O caminho crítico é A, C, E, I e J: 20 dias. Qualquer atraso numa dessas atividades atrasa o projeto inteiro. As linhas tracejadas no gráfico de Gantt mostram a folga das demais.</p>`,

/* 04.4 Execução, monitoramento e controle */
`<p>A <b>execução</b> é fazer o trabalho previsto no plano para atingir os objetivos. Na disciplina, o trabalho segue o modelo de concepção de produtos assistivos, com quatro etapas e três princípios que atravessam todas elas.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 200" role="img" aria-label="Modelo de concepção: entradas, quatro etapas e saídas">
    <text class="lb" x="10" y="70">Entradas</text><text class="lb" x="630" y="70" text-anchor="end">Saídas</text>
    <path class="ln fl" d="M10,80 L70,80 M570,80 L630,80"/>
    <g data-i="Descoberta: entender quem vai usar, o contexto, as funções esperadas e os produtos que já existem."><rect class="z" x="70" y="55" width="120" height="50" rx="2"/><text x="130" y="84" text-anchor="middle">Descoberta</text></g>
    <g data-i="Definição: transformar o que foi descoberto em funções técnicas e de interação, gerar alternativas e escolher a arquitetura."><rect class="z" x="195" y="55" width="120" height="50" rx="2"/><text x="255" y="84" text-anchor="middle">Definição</text></g>
    <g data-i="Desenvolvimento: detalhar os sistemas, envolver fornecedores, prototipar e documentar o produto."><rect class="z" x="320" y="55" width="125" height="50" rx="2"/><text x="382" y="84" text-anchor="middle">Desenvolvimento</text></g>
    <g data-i="Distribuição: fabricar, embalar, levar até quem usa e acompanhar o produto depois da venda."><rect class="z" x="450" y="55" width="120" height="50" rx="2"/><text x="510" y="84" text-anchor="middle">Distribuição</text></g>
    <g data-i="Processo centrado no valor para o usuário: cada decisão é avaliada pelo que acrescenta à vida de quem vai usar."><rect class="z" x="70" y="120" width="500" height="20" rx="2"/><text class="lb" x="320" y="134" text-anchor="middle">Processo centrado no valor para o usuário</text></g>
    <g data-i="Exploração simultânea de alternativas: várias soluções avançam juntas e só são descartadas com informação suficiente."><rect class="z" x="70" y="145" width="500" height="20" rx="2"/><text class="lb" x="320" y="159" text-anchor="middle">Exploração simultânea de alternativas</text></g>
    <g data-i="Padronização de produto e processo: módulos, plataformas e processos padronizados dão escala e reduzem custo."><rect class="z" x="70" y="170" width="500" height="20" rx="2"/><text class="lb" x="320" y="184" text-anchor="middle">Padronização de produto e processo</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa etapa ou num princípio. O modelo é detalhado na próxima aula.</p>
</div>
${LEG("Figura",18,"Visão geral do modelo de concepção de PA",107)}
<p>O <b>monitoramento</b> acompanha o projeto enquanto ele acontece. Quatro frentes pedem atenção. Clique em cada uma.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Gestão de equipes: projetos diferentes disputam as mesmas pessoas e horários."><b>01</b>Equipes</button>
    <button type="button" data-i="Prazos do cronograma: manter atualizado o software ou a planilha de acompanhamento."><b>02</b>Prazos</button>
    <button type="button" data-i="Mudanças de projeto: toda mudança passa pelo controle de qualidade do projeto antes de ser aceita."><b>03</b>Mudanças</button>
    <button type="button" data-i="Orçamentos: despesas da equipe e evolução do custo previsto do produto."><b>04</b>Orçamentos</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`
]
});
