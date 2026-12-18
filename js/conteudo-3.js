/* Aulas 05 (Modelagem do processo de concepção), 06 (Definição de funções) e 07 (Caracterização dos usuários).
   Texto escrito para o site a partir dos slides do professor; figuras redesenhadas. */
Object.assign(CONTEUDO, {

"04": [
/* 05.1 Composição de modelos de referência */
`<p>A concepção é difícil de enxergar na prática: acontece na cabeça das pessoas e circula como informação. Um modelo de referência dá a todos uma visão comum do processo, para que a equipe trabalhe sobre as mesmas bases e organize suas atividades.</p>
<p>Os modelos de concepção podem ser classificados por três critérios. Clique em cada um.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Maneira de estruturar: o modelo pode dar um apoio abstrato, que descreve o raciocínio de quem projeta, ou procedimental, que diz o que fazer e em que ordem."><b>01</b>Maneira de estruturar</button>
    <button type="button" data-i="Abordagem: o modelo pode ser orientado ao problema (entender bem antes de propor) ou orientado à solução (propor cedo e corrigir pelo caminho)."><b>02</b>Abordagem</button>
    <button type="button" data-i="Divisão temporal: o modelo pode ser dividido em etapas, longas e que não se repetem, ou em atividades, curtas e que se repetem."><b>03</b>Divisão temporal</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Um modelo procedimental combina três ritmos: etapas longas, que não se repetem; atividades curtas, que se repetem dentro de cada etapa; e decisões, que dependem da abordagem escolhida.</p>
<div class="ar-svg">
  <svg viewBox="0 0 640 170" role="img" aria-label="Estrutura de um modelo procedimental">
    <text class="lb" x="0" y="74">Entradas</text><text class="lb" x="640" y="74" text-anchor="end">Saídas</text>
    <path class="ln fl" d="M0,84 L70,84 M570,84 L640,84"/>
    <rect class="z" x="70" y="40" width="150" height="88" rx="2"/><rect class="z" x="245" y="40" width="150" height="88" rx="2"/><rect class="z" x="420" y="40" width="150" height="88" rx="2"/>
    <text x="145" y="30" text-anchor="middle">Etapa 1</text><text x="320" y="30" text-anchor="middle">Etapa 2</text><text x="495" y="30" text-anchor="middle">Etapa n</text>
    <path class="c1" d="M100,100 C100,60 190,60 190,84 C190,108 120,108 120,84 C120,70 170,70 170,84"/>
    <path class="c1" d="M275,100 C275,60 365,60 365,84 C365,108 295,108 295,84 C295,70 345,70 345,84"/>
    <path class="c1" d="M450,100 C450,60 540,60 540,84 C540,108 470,108 470,84 C470,70 520,70 520,84"/>
    <text class="lb tx1" x="145" y="120" text-anchor="middle">atividades</text>
    <rect class="z" x="70" y="138" width="500" height="14" rx="2"/><text class="lb" x="320" y="149" text-anchor="middle">Abordagem e método</text>
  </svg>
</div>
<p>Modelos baseados em etapas encadeiam documentos: cada etapa transforma o que recebeu em algo mais concreto.</p>
<div class="ar-cadeia">
  <div><h6>1 · Definição do problema</h6><span>Necessidades</span><span>Problema</span><span>Requisitos do produto</span></div>
  <div><h6>2 · Definição do conceito</h6><span>Estrutura funcional</span><span>Princípios físicos</span><span>Princípio escolhido</span><span>Ideia do produto</span></div>
  <div><h6>3 · Projeto</h6><span>Conceito</span><span>Arranjo físico</span></div>
  <div><h6>4 · Detalhamento</h6><span>Descrição final</span></div>
</div>`,

/* 05.2 Modelo de concepção adotado */
`<p>A disciplina usa um modelo feito para produtos assistivos, com quatro etapas atravessadas por três princípios. Clique numa etapa, numa atividade ou num princípio.</p>
<div class="mc" data-modelo>
  <div class="mc-row">
    <span class="mc-io">Entradas</span>
    <div class="mc-et">
      <button type="button" class="mc-h on" data-i="Descoberta: a primeira etapa. Busca uma compreensão ampla e profunda da situação para a qual o produto será projetado. Quatro perguntas: o que os produtos entregam aos usuários? Quem é o usuário e o que ele precisa e deseja? O que os concorrentes ensinam? Como o ambiente influencia o uso?">Descoberta</button>
      <button type="button" data-a="05" data-n="06" data-i="Definição de funções: decidir que apoio o produto deve dar, a partir das famílias de produtos assistivos e das plataformas possíveis.">Definição de funções</button>
      <button type="button" data-a="06" data-n="07" data-i="Caracterização dos usuários: aprofundar o conhecimento sobre as pessoas com deficiência, suas necessidades, desejos e expectativas.">Caracterização dos usuários</button>
      <button type="button" data-a="07" data-n="08" data-i="Produtos concorrentes: pesquisar, organizar e decompor os produtos que já existem para aprender com eles.">Produtos concorrentes</button>
      <button type="button" data-a="08" data-n="09" data-i="Contexto de utilização: o ambiente, as tecnologias, as relações e os serviços que cercam o uso.">Contexto de utilização</button>
    </div>
    <div class="mc-et">
      <button type="button" class="mc-h" data-i="Definição: transforma o que foi descoberto em funções do produto, gera alternativas de solução e escolhe a arquitetura.">Definição</button>
      <button type="button" data-a="09" data-n="10" data-i="Funções técnicas: requisitos do produto e funções de transformação, adicionais e estruturais.">Funções técnicas</button>
      <button type="button" data-a="10" data-n="11" data-i="Funções de interação: requisitos dos usuários, ergonomia física e cognitiva, funções semânticas.">Funções de interação</button>
      <button type="button" data-a="11" data-n="12" data-i="Alternativas e arquitetura: cruzar funções, criar soluções alternativas e definir módulos e interfaces.">Alternativas e arquitetura</button>
    </div>
    <div class="mc-et">
      <button type="button" class="mc-h" data-i="Desenvolvimento: detalha os sistemas, envolve fornecedores, otimiza com protótipos e documenta o produto.">Desenvolvimento</button>
      <button type="button" data-a="12" data-n="13" data-i="Detalhamento dos sistemas do produto.">Detalhamento</button>
      <button type="button" data-a="12" data-n="13" data-i="Envolvimento dos fornecedores desde cedo.">Fornecedores</button>
      <button type="button" data-a="12" data-n="13" data-i="Otimização do produto com prototipagem.">Prototipagem</button>
      <button type="button" data-a="12" data-n="13" data-i="Documentação do produto para fabricação e uso.">Documentação</button>
    </div>
    <div class="mc-et">
      <button type="button" class="mc-h" data-i="Distribuição: leva o produto até quem vai usar e acompanha o que acontece depois.">Distribuição</button>
      <button type="button" data-a="13" data-n="14" data-i="Fabricação e montagem.">Fabricação e montagem</button>
      <button type="button" data-a="13" data-n="14" data-i="Embalagem e logística.">Embalagem e logística</button>
      <button type="button" data-a="13" data-n="14" data-i="Abordagens de vendas.">Vendas</button>
      <button type="button" data-a="13" data-n="14" data-i="Acompanhamento das vendas e do uso.">Acompanhamento</button>
    </div>
    <span class="mc-io">Saídas</span>
  </div>
  <div class="mc-pr">
    <button type="button" data-p="1" data-i="Concepção centrada no valor para o usuário: em todas as etapas, as decisões são julgadas pelo valor que o usuário vai perceber.">Concepção centrada no valor para o usuário</button>
    <button type="button" data-p="2" data-i="Exploração simultânea de alternativas: em todas as etapas, várias soluções avançam juntas e convergem aos poucos.">Exploração simultânea de alternativas</button>
    <button type="button" data-p="3" data-i="Padronização de produto e processo: em todas as etapas, busca-se o que pode ser comum entre produtos e entre processos.">Padronização de produto e processo</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>O modelo tem quatro componentes. Clique em cada um.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Etapas, ligadas por atividades de transição que passam o trabalho de uma equipe para a seguinte."><b>a</b>Etapas e transições</button>
    <button type="button" data-i="Princípios de concepção, que valem para todas as etapas."><b>b</b>Princípios</button>
    <button type="button" data-i="Uma espiral de atividades em cada etapa: as atividades se repetem até a etapa estar madura."><b>c</b>Espiral de atividades</button>
    <button type="button" data-i="Tarefas específicas, cada uma com seus métodos e ferramentas."><b>d</b>Tarefas, métodos e ferramentas</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`,

/* 05.3 Princípios de concepção */
`<h5>1 · Concepção centrada no valor para o usuário</h5>
<p>O valor é criado pela empresa e percebido pelo usuário, num ciclo. Clique em cada passo.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 210" role="img" aria-label="Ciclo de criação e percepção de valor">
    <rect class="z" x="10" y="80" width="110" height="50" rx="2"/><text x="65" y="109" text-anchor="middle">Empresa</text>
    <rect class="z" x="520" y="80" width="110" height="50" rx="2"/><text x="575" y="109" text-anchor="middle">Usuários</text>
    <path class="c1 fl" d="M120,95 C220,20 420,20 520,95"/><path class="c2 fl" d="M520,115 C420,190 220,190 120,115"/>
    <g data-i="Concepção da oferta: a empresa transforma o que sabe sobre o usuário numa proposta de valor, o conteúdo do produto."><rect class="z" x="170" y="20" width="130" height="34" rx="2"/><text x="235" y="41" text-anchor="middle">Concepção</text></g>
    <g data-i="Comunicação da oferta: o produto chega a quem vai usar, com a promessa de valor que carrega."><rect class="z" x="340" y="20" width="130" height="34" rx="2"/><text x="405" y="41" text-anchor="middle">Comunicação</text></g>
    <g data-i="Interação com a oferta: o usuário pesquisa, compra, usa, mantém e um dia substitui o produto. É aí que o valor é percebido."><rect class="z" x="340" y="156" width="130" height="34" rx="2"/><text x="405" y="177" text-anchor="middle">Interação</text></g>
    <g data-i="Avaliação da oferta: o usuário julga o valor nas suas várias dimensões, e esse julgamento volta para a empresa."><rect class="z" x="170" y="156" width="130" height="34" rx="2"/><text x="235" y="177" text-anchor="middle">Avaliação</text></g>
    <text class="lb tx1" x="320" y="78" text-anchor="middle">fluxo de criação de valor</text><text class="lb tx2" x="320" y="140" text-anchor="middle">valor percebido</text>
  </svg>
  <p class="ar-out" aria-live="polite">Clique num passo do ciclo.</p>
</div>
<p>O usuário percebe valor em seis dimensões, em três relações diferentes.</p>
<table class="ar-tabela ar-tabela-3">
  <thead><tr><th class="c-b">O produto em si</th><th class="c-m">O produto em uso</th><th class="c-s">As pessoas do entorno</th></tr></thead>
  <tbody>
    <tr><td><b>Essência</b>: a natureza do produto, como qualidade, materiais e robustez</td><td><b>Utilidade</b>: o objetivo do produto, as funções técnicas que entrega</td><td><b>Imagem</b>: como o usuário acha que será visto usando o produto</td></tr>
    <tr><td><b>Estética</b>: a percepção de beleza e de que algo é agradável</td><td><b>Utilizabilidade</b>: a facilidade de uso num dado contexto</td><td><b>Inclusão</b>: a participação social que o produto torna possível</td></tr>
  </tbody>
</table>
<p>A interação acontece antes, durante e depois do consumo, ora com o usuário ativo, ora reagindo.</p>
<div class="ar-barras">
  <div class="r">Antes · reativo<div class="t"><i style="left:0;width:33%"></i></div></div>
  <div class="r">Durante · ativo<div class="t"><i style="left:33%;width:34%"></i></div></div>
  <div class="r">Depois · reativo<div class="t"><i style="left:67%;width:33%"></i></div></div>
</div>
<table class="ar-tabela ar-tabela-3">
  <thead><tr><th class="c-b">Antes do consumo</th><th class="c-m">Durante o consumo</th><th class="c-s">Após o consumo</th></tr></thead>
  <tbody><tr><td>Pesquisa, seleção, configuração, testes, aquisição</td><td>Instalação, utilização, acompanhamento, atualizações</td><td>Substituição, abandono, lembranças</td></tr></tbody>
</table>
<h5>2 · Exploração simultânea de alternativas</h5>
<p>Em vez de apostar cedo numa ideia, a equipe mantém várias soluções vivas e as faz convergir. Clique em cada passo da convergência.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Superfície de soluções: a lista de soluções disponíveis que atendem à definição de valor."><b>01</b>Superfície</button>
    <button type="button" data-i="Interseção: as soluções que atendem a várias dimensões de valor ao mesmo tempo."><b>02</b>Interseção</button>
    <button type="button" data-i="Ampliação das interseções: ajustar a estrutura do produto para que mais soluções possam ser desenvolvidas em paralelo."><b>03</b>Ampliação</button>
    <button type="button" data-i="Convergência: as opções se sobrepõem cada vez menos, por eliminação ou por fusão."><b>04</b>Convergência</button>
    <button type="button" data-i="Solução final: resultado de uma evolução de soluções feitas em paralelo, e não de uma escolha precoce."><b>05</b>Solução final</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<h5>3 · Padronização de produto e processo</h5>
<p>Produtos de grupos diferentes compartilham funções e elementos de construção. Padronizar permite personalizar sem perder escala. A personalização pode mexer no estilo (gostos e traços do grupo do usuário), no conforto (dimensões e capacidades físicas e cognitivas) ou na função (mudanças técnicas para necessidades específicas). E pode acontecer em oito níveis, do produto feito sob projeto ao totalmente padronizado.</p>
<div data-abas>
  <div class="ar-abas ar-espectro">
    <button type="button" data-i="Projeto: o produto é projetado para o cliente."><b>1</b>Projeto</button>
    <button type="button" data-i="Fabricação: produtos feitos sob encomenda a partir de modelos básicos predefinidos."><b>2</b>Fabricação</button>
    <button type="button" class="on" data-i="Montagem: componentes modulares são combinados em configurações diferentes, conforme o pedido."><b>3</b>Montagem</button>
    <button type="button" data-i="Personalização adicional: ajustes feitos no ponto de entrega."><b>4</b>Ajuste na entrega</button>
    <button type="button" data-i="Serviços adicionais: serviços oferecidos no ponto de entrega do produto."><b>5</b>Serviços</button>
    <button type="button" data-i="Embalagem e distribuição: o mesmo produto em tamanhos ou embalagens diferentes, conforme o mercado."><b>6</b>Embalagem</button>
    <button type="button" data-i="Personalização no uso: o produto se adapta a funções e situações diferentes enquanto é usado."><b>7</b>No uso</button>
    <button type="button" data-i="Padrão: o mesmo produto para todos."><b>8</b>Padrão</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`,

/* 05.4 Atividades de transição */
`<p>Entre uma etapa e outra, o trabalho muda de mãos. Mesmo quando a equipe é a mesma, vale tratar a passagem como uma entrega formal, com cinco atividades. Clique em cada uma.</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 200" role="img" aria-label="Atividades de transição entre duas etapas">
    <text class="lb" x="150" y="14" text-anchor="middle">Equipe da etapa i</text><text class="lb" x="490" y="14" text-anchor="middle">Equipe da etapa ii</text>
    <line class="ln" x1="320" y1="10" x2="320" y2="195" stroke-dasharray="3 4"/>
    <g data-i="Documentar e comunicar: registrar o que a etapa produziu e apresentar para quem continua."><rect class="z" x="40" y="30" width="220" height="40" rx="2"/><text x="150" y="54" text-anchor="middle">1 · Documentar e comunicar</text></g>
    <g data-i="Avaliar resultados: conferir se a etapa respondeu às perguntas que devia responder."><rect class="z" x="40" y="85" width="220" height="40" rx="2"/><text x="150" y="109" text-anchor="middle">2 · Avaliar resultados</text></g>
    <g data-i="Documentar lições aprendidas: o que funcionou, o que não funcionou e o que mudar da próxima vez."><rect class="z" x="40" y="140" width="220" height="40" rx="2"/><text x="150" y="164" text-anchor="middle">3 · Lições aprendidas</text></g>
    <g data-i="Estudar documentos: a equipe seguinte lê tudo antes de começar, para não refazer nem perder decisões."><rect class="z" x="380" y="55" width="220" height="40" rx="2"/><text x="490" y="79" text-anchor="middle">4 · Estudar documentos</text></g>
    <g data-i="Planejar atividades: com o que recebeu, a nova equipe planeja a sua etapa."><rect class="z" x="380" y="115" width="220" height="40" rx="2"/><text x="490" y="139" text-anchor="middle">5 · Planejar a etapa ii</text></g>
    <path class="c1 fl" d="M260,105 C320,105 320,75 380,75" />
  </svg>
  <p class="ar-out" aria-live="polite">Clique numa atividade.</p>
</div>
<p>No projeto da disciplina, essas transições coincidem com as entregas E0 a E3: cada entrega documenta a etapa e abre a seguinte.</p>`
],

"05": [
/* 06.1 Determinação de famílias de produtos */
`<p>Definir funções é decidir que apoio o produto vai dar a quem usa. O ponto de partida é a ISO 9999: escolhe-se uma classe de produtos assistivos, estudam-se suas subclasses e agrupam-se em famílias, porque perfis de uso parecidos levam a produtos parecidos.</p>
<p>No estudo de caso, a classe é a de mobilidade pessoal. As subclasses foram comparadas por quatro critérios: como a pessoa se desloca com o produto, em que posição, com que tecnologia e o que ela faz. Filtre por família.</p>
<div data-filtro>
  <div class="ar-modos">
    <button type="button" class="on" data-f="">Todas</button>
    <button type="button" data-f="pos">Posicionamento</button>
    <button type="button" data-f="mar">Auxílio à marcha</button>
    <button type="button" data-f="nm">Veículos não motorizados</button>
    <button type="button" data-f="mo">Veículos motorizados</button>
    <button type="button" data-f="ori">Orientação</button>
  </div>
  <table class="ar-tabela">
    <thead><tr><th>Subclasse</th><th class="c-b">Deslocamento</th><th class="c-b">Posição</th><th class="c-m">Tecnologia</th><th class="c-s">A pessoa…</th></tr></thead>
    <tbody>
      <tr data-t="pos"><th>Transferir e virar uma pessoa</th><td>Postural</td><td>Deitada</td><td>Pode ser motorizada</td><td>É posicionada</td></tr>
      <tr data-t="pos"><th>Levantar uma pessoa</th><td>Postural</td><td>Deitada</td><td>Pode ser motorizada</td><td>É posicionada</td></tr>
      <tr data-t="mar"><th>Auxílio à marcha, um braço</th><td>Parte com o produto</td><td>De pé</td><td>Não motorizada</td><td>Anda</td></tr>
      <tr data-t="mar"><th>Auxílio à marcha, dois braços</th><td>Parte com o produto</td><td>De pé</td><td>Não motorizada</td><td>Anda</td></tr>
      <tr data-t="nm"><th>Cadeiras de rodas manuais</th><td>Parte em cima ou dentro</td><td>Sentada</td><td>Não motorizada</td><td>Se transporta ou é transportada</td></tr>
      <tr data-t="nm"><th>Ciclos</th><td>Parte em cima ou dentro</td><td>Sentada</td><td>Não motorizada</td><td>Se transporta</td></tr>
      <tr data-t="nm"><th>Outros veículos de propulsão humana</th><td>Parte em cima ou dentro</td><td>Sentada</td><td>Não motorizada</td><td>Se transporta</td></tr>
      <tr data-t="mo"><th>Cadeiras de rodas motorizadas</th><td>Parte em cima ou dentro</td><td>Sentada</td><td>Motorizada</td><td>Se transporta ou é transportada</td></tr>
      <tr data-t="mo"><th>Carros, furgões e caminhões</th><td>Parte em cima ou dentro</td><td>Sentada</td><td>Motorizada</td><td>Se transporta ou é transportada</td></tr>
      <tr data-t="mo"><th>Transporte coletivo</th><td>Parte em cima ou dentro</td><td>Sentada</td><td>Motorizada</td><td>É transportada</td></tr>
      <tr data-t="ori"><th>Produtos para orientação</th><td>Parte com o produto</td><td>De pé</td><td>Varia</td><td>Anda e se orienta</td></tr>
    </tbody>
  </table>
</div>
<p>A família escolhida para o estudo foi a dos <b>dispositivos de auxílio à marcha</b>: bengalas, muletas e andadores manipulados por um ou dois braços, com seus acessórios.</p>`,

/* 06.2 Caracterização da utilização */
`<p>Para cada produto da família, a equipe relaciona o produto com o perfil de quem usa, cruzando a ISO 9999 com a CIF: que funções do corpo estão afetadas (no caso, as funções neuromusculoesqueléticas e ligadas ao movimento) e que atividades a pessoa quer fazer (no caso, a mobilidade). Clique em cada grupo da família.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Bengalas: bengala simples, bengala com três ou mais pés e bengala com assento. Servem a quem precisa de um apoio leve e ainda tem bom equilíbrio."><b>01</b>Bengalas</button>
    <button type="button" data-i="Muletas: com suporte de cotovelo, de antebraço ou axilar. Tiram mais peso das pernas e pedem mais força dos braços."><b>02</b>Muletas</button>
    <button type="button" data-i="Quadros: quadros laterais, quadros de marcha, andadores, cadeiras de marcha e mesas de marcha. Dão a maior base de apoio, para quem tem pouco equilíbrio."><b>03</b>Quadros</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<div class="ar-svg">
  <svg viewBox="0 0 640 120" role="img" aria-label="Da ISO 9999 e da CIF ao perfil de uso">
    <rect class="z" x="2" y="20" width="230" height="40" rx="2"/><text x="117" y="44" text-anchor="middle">ISO 9999 · produtos</text>
    <rect class="z" x="2" y="70" width="230" height="40" rx="2"/><text x="117" y="94" text-anchor="middle">CIF · funções e atividades</text>
    <path class="c1 fl" d="M232,40 C290,40 290,65 350,65 M232,90 C290,90 290,65 350,65"/>
    <rect class="z" x="350" y="45" width="286" height="40" rx="2"/><text x="493" y="69" text-anchor="middle">Perfis de uso de cada produto</text>
  </svg>
</div>`,

/* 06.3 Aspectos legais e normativos */
`<p>A equipe identifica as leis, normas e outros requisitos que o projeto deve seguir, e procura os pontos em que esses documentos convergem para a família de produtos. No estudo de caso, feito na França, os documentos eram europeus. No Brasil, o ponto de partida inclui:</p>
<table class="ar-tabela">
  <thead><tr><th>Documento</th><th class="c-b">Do que trata</th><th class="c-s">Para que serve no projeto</th></tr></thead>
  <tbody>
    <tr><th>Lei 13.146/2015 (LBI)</th><td>Lei Brasileira de Inclusão da Pessoa com Deficiência</td><td>Define tecnologia assistiva e os direitos de acesso a ela</td></tr>
    <tr><th>ISO 9999</th><td>Classificação e terminologia de produtos assistivos</td><td>Situa o produto numa classe e numa subclasse</td></tr>
    <tr><th>ABNT NBR 9050</th><td>Acessibilidade a edificações, mobiliário e espaços</td><td>Dimensões, alcances e espaços de manobra no contexto de uso</td></tr>
    <tr><th>Normas ISO do produto</th><td>Requisitos e ensaios de produtos específicos, como ISO 11334 (auxílios de marcha de um braço) e ISO 11199 (de dois braços)</td><td>Critérios de desempenho e segurança a atender</td></tr>
    <tr><th>Regulação da Anvisa</th><td>Regras para produtos para saúde, quando o produto se enquadra</td><td>Indica se é preciso registro ou notificação antes de vender</td></tr>
  </tbody>
</table>
<p>Leis e normas mudam. A equipe deve conferir a versão em vigor de cada documento quando fizer o levantamento.</p>`,

/* 06.4 Plataformas para os produtos */
`<p>Famílias com funções parecidas podem compartilhar elementos de construção e formar <b>plataformas</b>. Para encontrá-las, a equipe compara a arquitetura dos produtos: estrutura, modo de uso e tecnologias. Clique no nome de um elemento para ver que produtos o compartilham.</p>
<table class="ar-tabela ar-cruz" data-cruz>
  <thead><tr><th>Produto</th><th data-col="1">Punho</th><th data-col="2">Suporte de cotovelo</th><th data-col="3">Suporte de antebraço</th><th data-col="4">Suporte axilar</th><th data-col="5">Assento</th><th data-col="6">Mesa</th><th data-col="7">Haste</th><th data-col="8">Quadro</th><th data-col="9">Ponteira</th><th data-col="10">Roda</th></tr></thead>
  <tbody>
    <tr><th>Bengala</th><td class="x" data-col="1"></td><td></td><td></td><td></td><td></td><td></td><td class="x" data-col="7"></td><td></td><td class="x" data-col="9"></td><td></td></tr>
    <tr><th>Bengala de 3 ou mais pés</th><td class="x" data-col="1"></td><td></td><td></td><td></td><td></td><td></td><td class="x" data-col="7"></td><td></td><td class="x" data-col="9"></td><td></td></tr>
    <tr><th>Bengala com assento</th><td class="x" data-col="1"></td><td></td><td></td><td></td><td class="x" data-col="5"></td><td></td><td class="x" data-col="7"></td><td></td><td class="x" data-col="9"></td><td></td></tr>
    <tr><th>Muleta de cotovelo</th><td class="x" data-col="1"></td><td class="x" data-col="2"></td><td></td><td></td><td></td><td></td><td class="x" data-col="7"></td><td></td><td class="x" data-col="9"></td><td></td></tr>
    <tr><th>Muleta de antebraço</th><td class="x" data-col="1"></td><td></td><td class="x" data-col="3"></td><td></td><td></td><td></td><td class="x" data-col="7"></td><td></td><td class="x" data-col="9"></td><td></td></tr>
    <tr><th>Muleta axilar</th><td class="x" data-col="1"></td><td></td><td></td><td class="x" data-col="4"></td><td></td><td></td><td class="x" data-col="7"></td><td></td><td class="x" data-col="9"></td><td></td></tr>
    <tr><th>Quadro de marcha</th><td class="x" data-col="1"></td><td></td><td></td><td></td><td></td><td></td><td></td><td class="x" data-col="8"></td><td class="x" data-col="9"></td><td></td></tr>
    <tr><th>Andador com rodas</th><td class="x" data-col="1"></td><td></td><td></td><td></td><td class="x" data-col="5"></td><td></td><td></td><td class="x" data-col="8"></td><td></td><td class="x" data-col="10"></td></tr>
    <tr><th>Mesa de marcha</th><td></td><td></td><td class="x" data-col="3"></td><td></td><td></td><td class="x" data-col="6"></td><td></td><td class="x" data-col="8"></td><td></td><td class="x" data-col="10"></td></tr>
  </tbody>
</table>
<p>Daí saem opções de plataforma. Uma plataforma de <b>haste</b> serviria a bengalas e muletas, trocando apenas o tipo de suporte. Uma plataforma de <b>quadro</b> serviria a quadros e andadores, com ou sem rodas e assento. Uma terceira opção junta as duas a partir de punhos e ponteiras comuns. A família também cruza com produtos de outros grupos, como patinetes e carrinhos do grande público, o que abre caminho para economias de escala.</p>`
],

"06": [
/* 07.1 Identificação de características dos usuários */
`<p>Caracterizar os usuários é aprofundar o conhecimento sobre as pessoas com deficiência: suas necessidades, desejos e expectativas. A atividade recebe as famílias e plataformas da aula anterior e entrega necessidades e desejos. Tem quatro frentes, que esta aula percorre na ordem.</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Aspectos médicos: publicações técnicas e científicas e conversas com profissionais de saúde. O foco são as funções e estruturas do corpo e as capacidades sensoriais, cognitivas e motoras."><b>01</b>Aspectos médicos</button>
    <button type="button" data-i="Observação: ver as pessoas usando o produto, no lugar onde ele é usado."><b>02</b>Observação</button>
    <button type="button" data-i="Diálogos: conversar com quem usa e com as pessoas próximas."><b>03</b>Diálogos</button>
    <button type="button" data-i="Fatores pessoais: dados para montar perfis, como idade, sexo e condição socioeconômica."><b>04</b>Fatores pessoais</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>No caso dos auxílios de marcha, os aspectos médicos mostram as forças que o corpo e o produto recebem e os padrões de marcha de cada produto. Clique em cada padrão: a grade mostra quem avança em cada tempo (no exemplo, a perna direita é a afetada).</p>
<div data-abas data-mat>
  <div class="ar-passos" aria-hidden="true"><b></b><b class="h">Tempo 1</b><b class="h">Tempo 2</b><b class="h">Tempo 3</b><b class="h">Tempo 4</b><b>Muleta esquerda</b><span data-c="0"></span><span data-c="1"></span><span data-c="2"></span><span data-c="3"></span><b>Muleta direita</b><span data-c="4"></span><span data-c="5"></span><span data-c="6"></span><span data-c="7"></span><b>Pé esquerdo</b><span data-c="8"></span><span data-c="9"></span><span data-c="10"></span><span data-c="11"></span><b>Pé direito</b><span data-c="12"></span><span data-c="13"></span><span data-c="14"></span><span data-c="15"></span></div>
  <div class="ar-abas">
    <button type="button" class="on" data-c="0 13 6 11" data-i="Quatro pontos: muleta esquerda, pé direito, muleta direita, pé esquerdo. Sempre três apoios no chão. É lenta e muito estável."><b>4</b>Quatro pontos</button>
    <button type="button" data-c="0 4 12 9 2 6 14 11" data-i="Três pontos: as duas muletas e a perna afetada avançam juntas, depois a perna boa. Tira o peso de uma perna."><b>3</b>Três pontos</button>
    <button type="button" data-c="0 12 5 9 2 14 7 11" data-i="Dois pontos: muleta de um lado e pé do outro avançam juntos. Mais rápida, pede mais equilíbrio."><b>2</b>Dois pontos</button>
    <button type="button" data-c="0 4 9 13 2 6 11 15" data-i="Pendular: as duas muletas vão à frente e o corpo balança até elas, ou além delas. Exige força nos braços."><b>P</b>Pendular</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>
<p>Juntando o que se aprendeu, os produtos da família se organizam por duas necessidades: quanto peso a pessoa precisa tirar das pernas e quanta base de apoio precisa. Clique em cada produto (posições aproximadas).</p>
<div class="ar-svg" data-svg>
  <svg viewBox="0 0 640 300" role="img" aria-label="Produtos por descarga de peso e base de apoio">
    <line class="ax" x1="50" y1="10" x2="50" y2="260"/><line class="ax" x1="50" y1="260" x2="630" y2="260"/>
    <text class="lb" x="630" y="282" text-anchor="end">Base de apoio →</text><text class="lb" x="40" y="12" text-anchor="end" transform="rotate(-90 40 12)">Descarga de peso →</text>
    <g data-i="Bengala: pouca descarga de peso e base pequena. Apoio leve e equilíbrio."><rect class="z" x="70" y="215" width="110" height="30" rx="2"/><text x="125" y="234" text-anchor="middle">Bengala</text></g>
    <g data-i="Bengala de três ou mais pés: mesma descarga, base um pouco maior, fica de pé sozinha."><rect class="z" x="200" y="185" width="140" height="30" rx="2"/><text x="270" y="204" text-anchor="middle">Bengala 3+ pés</text></g>
    <g data-i="Bengala com assento: apoio leve na marcha e um lugar para descansar."><rect class="z" x="200" y="225" width="150" height="30" rx="2"/><text x="275" y="244" text-anchor="middle">Bengala c/ assento</text></g>
    <g data-i="Muleta de cotovelo ou de antebraço: descarga de peso alta com base pequena. Pede força e coordenação."><rect class="z" x="70" y="70" width="150" height="30" rx="2"/><text x="145" y="89" text-anchor="middle">Muleta cotovelo</text></g>
    <g data-i="Muleta axilar: a maior descarga de peso entre as muletas, para uso temporário."><rect class="z" x="90" y="25" width="140" height="30" rx="2"/><text x="160" y="44" text-anchor="middle">Muleta axilar</text></g>
    <g data-i="Quadro lateral: base intermediária, apoio de um lado só."><rect class="z" x="330" y="125" width="130" height="30" rx="2"/><text x="395" y="144" text-anchor="middle">Quadro lateral</text></g>
    <g data-i="Quadro de marcha e andador: a maior base de apoio e descarga de peso alta, para quem tem pouco equilíbrio."><rect class="z" x="470" y="45" width="150" height="30" rx="2"/><text x="545" y="64" text-anchor="middle">Quadro de marcha</text></g>
  </svg>
  <p class="ar-out" aria-live="polite">Clique num produto.</p>
</div>`,

/* 07.2 Observação dos usuários com produtos similares */
`<p>Observar traz sutilezas que a literatura e os profissionais de saúde não mostram. Quando possível, vale observar também a pessoa sem o produto, para separar o que é necessidade dela do que é limitação do produto.</p>
<p>No estudo de caso com a família de veículos não motorizados (cadeiras de rodas, bicicletas e triciclos adaptados), a equipe assistiu a um torneio de hóquei adaptado e passou um tempo usando cadeiras de rodas, para sentir na pele o que observava.</p>
<p>O que anotar durante a observação:</p>
<div data-abas>
  <div class="ar-abas">
    <button type="button" class="on" data-i="Tarefas: o que a pessoa está tentando fazer, do começo ao fim, e quanto tempo leva."><b>01</b>Tarefas</button>
    <button type="button" data-i="Posturas e esforços: como o corpo se posiciona e onde a força é feita."><b>02</b>Posturas</button>
    <button type="button" data-i="Improvisos: fitas, calços, ganchos e outras adaptações feitas pelo próprio usuário. Cada improviso é um requisito escondido."><b>03</b>Improvisos</button>
    <button type="button" data-i="Ajuda de terceiros: quando e como outra pessoa precisa intervir."><b>04</b>Ajuda</button>
    <button type="button" data-i="Ambiente: pisos, rampas, portas, clima e barulho, que mudam o uso."><b>05</b>Ambiente</button>
  </div>
  <p class="ar-out" aria-live="polite"></p>
</div>`,

/* 07.3 Diálogos com usuários */
`<p>Conversar com quem usa, e com as pessoas próximas, revela atividades e formas de participação que a pessoa deseja e que o produto atual não permite. Os diálogos também mostram preferências estéticas e criam um vínculo entre quem projeta e quem vai usar.</p>
<p>No estudo de caso, as entrevistas com usuários de cadeira de rodas mostraram o quanto eles conheciam da própria situação, muitas vezes mais do que a equipe esperava.</p>
<p>Um roteiro simples para começar:</p>
<ol class="ar-rank">
  <li><span>01</span>Conte como foi o seu dia de ontem, do acordar ao deitar.</li>
  <li><span>02</span>Em que momentos o produto ajuda, e em quais atrapalha?</li>
  <li><span>03</span>O que você deixou de fazer por causa dele, ou por falta dele?</li>
  <li><span>04</span>Já adaptou o produto por conta própria? Como?</li>
  <li><span>05</span>Como as pessoas reagem quando você usa o produto?</li>
  <li><span>06</span>Se pudesse mudar uma coisa, qual seria?</li>
</ol>
<p>Perguntas sobre fatos e histórias funcionam melhor que perguntas sobre opiniões. Peça exemplos e evite sugerir a resposta.</p>`,

/* 07.4 Identificação de fatores pessoais */
`<p>Os fatores pessoais são os dados usados para montar perfis de um nicho: idade, sexo, renda, escolaridade, onde a pessoa vive. São importantes, mas sozinhos não bastam para definir requisitos nem para criar empatia entre projetistas e usuários.</p>
<table class="ar-tabela">
  <thead><tr><th></th><th class="c-b">Dados primários</th><th class="c-s">Dados secundários</th></tr></thead>
  <tbody>
    <tr><th>Quem coleta</th><td>A própria equipe</td><td>Outras pessoas ou instituições</td></tr>
    <tr><th>Exemplos</th><td>Entrevistas, observações, questionários do projeto</td><td>Censo do IBGE, relatórios da OMS, artigos</td></tr>
    <tr><th>Vantagem</th><td>Respondem exatamente à pergunta do projeto</td><td>Rápidos e com amostras grandes</td></tr>
    <tr><th>Cuidado</th><td>Amostras pequenas</td><td>Podem não tratar do público do projeto</td></tr>
  </tbody>
</table>
<p>No fim da caracterização, a equipe resume cada perfil numa ficha como esta:</p>
<div class="ar-ficha">
  <div><b>Perfil</b><span>Idade, onde vive, com quem vive</span></div>
  <div><b>Condição</b><span>Funções e estruturas afetadas</span></div>
  <div><b>Produto atual</b><span>O que usa hoje e desde quando</span></div>
  <div><b>Atividades</b><span>O que faz e o que deseja fazer</span></div>
  <div><b>Necessidades</b><span>O que o produto precisa garantir</span></div>
  <div><b>Desejos</b><span>O que tornaria o produto melhor</span></div>
</div>`
]
});
