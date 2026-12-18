/* Conteúdo das aulas escrito como página (substitui os slides aos poucos).
   Chave = id da aula em AULAS; um bloco HTML por tópico, na ordem de "topicos".
   Textos a partir dos slides e do plano de curso 2027.1 (rascunho) do professor; figuras redesenhadas para o site.
   Fotos: Pexels (licença livre), com crédito. */
const FOTO = (id, autor, alt, arq) => `<figure class="ar-foto"><img src="https://images.pexels.com/photos/${id}/${arq || "pexels-photo-" + id + ".jpeg"}?auto=compress&cs=tinysrgb&w=1100" alt="${alt}" loading="lazy"><figcaption><a href="https://www.pexels.com/photo/${id}/" target="_blank" rel="noopener">Foto: ${autor} / Pexels</a></figcaption></figure>`;
/* texto com foto ao lado (legenda opcional) e fileira de fotos com título e frase */
const LADO = (txt, foto, leg) => `<div class="ar-lado"><div class="ar-lado-t">${txt}${leg ? `<p class="ar-leg">${leg}</p>` : ""}</div>${foto}</div>`;
const TRIO = (...its) => `<div class="ar-trio${its.length === 2 ? " duo" : ""}">${its.map(i => `<div>${i[0]}<h5>${i[1]}</h5>${i[2] ? `<p>${i[2]}</p>` : ""}</div>`).join("")}</div>`;
/* moldura da foto que acompanha as abas (data-f="id|autor|descrição|arquivo" em cada botão) */
const ABAF = `<div class="ar-abax"><p class="ar-out" aria-live="polite"></p><figure class="ar-foto ar-abaf"><img alt="" loading="lazy"><figcaption><a target="_blank" rel="noopener"></a></figcaption></figure></div>`;

const CONTEUDO = {

"00": [
/* 00.1 Programação de aulas: linha do tempo */
`<p>São 17 encontros às sextas-feiras à noite, de 5 de março a 9 de julho de 2027, com 4 horas-aula cada. As primeiras semanas montam a base; depois, cada etapa do modelo de concepção vira aula e é aplicada no projeto das equipes.</p>
<div class="tl" data-tl>
  <div class="tl-f" role="group" aria-label="Filtrar a linha do tempo">
    <button type="button" data-f="" class="on">Tudo</button><button type="button" data-f="t">Teoria</button><button type="button" data-f="p">Prática</button><button type="button" data-f="x">Extensão</button><button type="button" data-f="a">Avaliação</button><button type="button" data-f="e">Entregas</button>
  </div>
  <ol>
    <li data-t="t" data-s="f"><time>05/03</time><div><h5>00 Apresentação · 01 O produto · 02 Inovação</h5><p>A disciplina, o projeto do semestre e o que é um produto.</p><i>T</i></div></li>
    <li data-t="t" data-s="f"><time>12/03</time><div><h5>01 O produto, continuação</h5><p>Pessoas com deficiência, acessibilidade (LBI, NBR 9050, CIF, ISO 9999) e abandono de produtos assistivos.</p><i>T</i></div></li>
    <li data-t="t" data-s="f"><time>19/03</time><div><h5>03 Concepção de produtos · 04 Gerenciamento de projetos</h5><p>Abordagens sequencial, simultânea e integrada. Formação das equipes e escolha das instituições parceiras.</p><i>T</i></div></li>
    <li class="tl-off"><time>26/03</time><div><h5>Sem aula</h5><p>Sexta-feira Santa.</p></div></li>
    <li data-t="t p e" data-s="f"><time>02/04</time><div><h5>05 Modelagem do processo de concepção</h5><p>Etapas, atividades, ferramentas e princípios de concepção.</p><i>T</i><i>P</i><b class="tl-e">E0</b><span class="tl-en">Problema, ideias e dimensões de valor</span></div></li>
    <li data-t="t p" data-s="d"><time>09/04</time><div><h5>06 Definição de funções · 07 Caracterização dos usuários</h5><p>Início da etapa de Descoberta e preparação do roteiro de imersão.</p><i>T</i><i>P</i></div></li>
    <li data-t="x" data-s="d" class="tl-x"><time>16/04</time><div><h5>Extensão 1 · Imersão</h5><p>Na instituição parceira: observação, entrevistas e registro do contexto de uso.</p><i>Ext</i></div></li>
    <li data-t="t p" data-s="d"><time>23/04</time><div><h5>08 Produtos concorrentes · 09 Contexto de utilização</h5><p>Fim da etapa de Descoberta e orientação das equipes.</p><i>T</i><i>P</i></div></li>
    <li data-t="a p" data-s="d" class="tl-a"><time>30/04</time><div><h5>Prova individual</h5><p>Duas horas de prova sobre os capítulos 1 a 7 e duas de orientação da E1.</p><i>Aval</i><i>P</i></div></li>
    <li data-t="p e" data-s="d"><time>07/05</time><div><h5>Apresentação da etapa de Descoberta</h5><p>As equipes apresentam funções, usuários, produtos conexos e contexto de uso.</p><i>P</i><b class="tl-e">E1</b><span class="tl-en">Etapa de Descoberta</span></div></li>
    <li data-t="t p" data-s="n"><time>14/05</time><div><h5>10 Funções técnicas · 11 Funções de interação</h5><p>Modelagem funcional, ergonomia e estética.</p><i>T</i><i>P</i></div></li>
    <li data-t="t p" data-s="n"><time>21/05</time><div><h5>12 Alternativas e arquitetura</h5><p>Geração e seleção de alternativas, arquitetura do produto e impactos ambientais.</p><i>T</i><i>P</i></div></li>
    <li data-t="x" data-s="n" class="tl-x"><time>28/05</time><div><h5>Extensão 2 · Oficina de cocriação</h5><p>Validação dos conceitos com os usuários, com protótipos rápidos feitos no LADEPI.</p><i>Ext</i></div></li>
    <li data-t="t p e" data-s="v"><time>04/06</time><div><h5>13 Desenvolvimento</h5><p>Detalhamento, fabricação e montagem, fornecedores, otimização e documentação.</p><i>T</i><i>P</i><b class="tl-e">E2</b><span class="tl-en">Etapa de Definição</span></div></li>
    <li data-t="p a" data-s="v"><time>11/06</time><div><h5>Apresentação da etapa de Definição</h5><p>E orientação para o protótipo final.</p><i>P</i><i>Aval</i></div></li>
    <li data-t="t p" data-s="b"><time>18/06</time><div><h5>14 Distribuição</h5><p>Embalagem, logística, abordagens de vendas e acompanhamento pós-venda.</p><i>T</i><i>P</i></div></li>
    <li class="tl-off"><time>25/06</time><div><h5>Sem aula</h5><p>São João.</p></div></li>
    <li data-t="x e a" data-s="b" class="tl-x"><time>02/07</time><div><h5>Extensão 3 · Mostra pública</h5><p>Os projetos são mostrados à comunidade e devolvidos à instituição parceira.</p><i>Ext</i><b class="tl-e">E3</b><span class="tl-en">Projeto final, protótipo e pôster</span></div></li>
    <li data-t="p" data-s="b"><time>09/07</time><div><h5>Fechamento</h5><p>Reposição e segunda chamada, autoavaliação e relatório de extensão.</p><i>P</i></div></li>
    <li data-t="a" class="tl-a"><time>16/07</time><div><h5>Exame final</h5><p>Para quem não alcançar a média.</p><i>Aval</i></div></li>
  </ol>
  <div class="tl-leg"><span class="s-f">Fundamentos</span><span class="s-d">Descoberta</span><span class="s-n">Definição</span><span class="s-v">Desenvolvimento</span><span class="s-b">Distribuição</span></div>
</div>
<p class="ar-nota">Cronograma do plano de curso 2027.1, ainda em rascunho.</p>`,

/* 00.2 Ensino e aprendizagem */
`<p>A disciplina usa a <em>aprendizagem baseada em projeto</em>. Equipes de 3 a 4 estudantes desenvolvem, ao longo do semestre, um produto para pessoas com deficiência ou mobilidade reduzida, junto a uma instituição parceira. Cada tema passa por três momentos.</p>
<div class="ar-trio">
  <div><span class="ar-big">1</span>${FOTO("8197553","Yan Krukau","Professor em aula expositiva")}<h5>Conceitos</h5><p>Aula expositiva com o tema, apoiada pelo livro e pelas videoaulas.</p></div>
  <div><span class="ar-big">2</span>${FOTO("7963147","Roxanne Minnish","Estudantes montando um protótipo de papelão")}<h5>Aplicação</h5><p>As equipes aplicam o tema ao próprio projeto, com as ferramentas vistas em aula.</p></div>
  <div><span class="ar-big">3</span>${FOTO("9431441","Monstera Production","Estudantes organizando ideias num quadro")}<h5>Revisão</h5><p>O tema volta a partir do que apareceu nos projetos, com as dúvidas de cada equipe.</p></div>
</div>
<h4 class="ar-h">A extensão: três encontros com a comunidade</h4>
<div class="ar-trio ar-trio-x">
  <div><time>16/04</time>${FOTO("6284850","Gustavo Fring","Conversa entre duas mulheres, uma delas em cadeira de rodas")}<h5>Imersão</h5><p>Observar e ouvir as pessoas no lugar onde o produto vai ser usado.</p></div>
  <div><time>28/05</time>${FOTO("7793704","Yan Krukau","Oficina com notas adesivas num quadro")}<h5>Oficina de cocriação</h5><p>Testar os conceitos com os usuários, com protótipos rápidos.</p></div>
  <div><time>02/07</time>${FOTO("8423048","Pavel Danilyuk","Estudante apresentando um protótipo")}<h5>Mostra pública</h5><p>Apresentar os projetos e devolvê-los à instituição parceira.</p></div>
</div>`,

/* 00.3 Avaliações */
`<p>A nota acompanha o projeto. Cada unidade vale 10 pontos, e a média final é a média das três. A frequência mínima é de 75%.</p>
<div class="ar-und" data-und>
  <div class="u"><b>U1</b><div class="bar"><span style="flex:4" data-i="Prova individual sobre os fundamentos, em 30/04.">Prova · 4,0</span><span style="flex:6" class="pj" data-i="Entregas E0 (02/04) e E1 (07/05): problema, ideias, dimensões de valor e etapa de Descoberta.">E0 + E1 · 6,0</span></div></div>
  <div class="u"><b>U2</b><div class="bar"><span style="flex:7" class="pj" data-i="Relatório da E2, entregue em 04/06: etapa de Definição.">Relatório E2 · 7,0</span><span style="flex:3" class="ap" data-i="Apresentação da E2, em 11/06.">Apresentação · 3,0</span></div></div>
  <div class="u"><b>U3</b><div class="bar"><span style="flex:6" class="pj" data-i="E3, em 02/07: desenvolvimento, distribuição, protótipo e relatório.">Relatório e protótipo E3 · 6,0</span><span style="flex:4" class="ex" data-i="Mostra pública e participação nos três encontros de extensão.">Mostra e extensão · 4,0</span></div></div>
  <p class="ar-und-i ar-out" aria-live="polite">Passe o mouse sobre as partes para ver o que cada uma avalia.</p>
</div>
<div class="ar-trio">
  <div>${FOTO("7092593","RDNE Stock project","Estudante fazendo prova")}<h5>Prova</h5><p>Uma única prova individual, na unidade 1.</p></div>
  <div>${FOTO("36731344","Vitaly Gariev","Duas pessoas revisando desenhos de projeto")}<h5>Entregas do projeto</h5><p>Quatro entregas, de E0 a E3, uma por etapa do modelo.</p></div>
  <div>${FOTO("6476788","Mikael Blomkvist","Estudante apresentando para a turma")}<h5>Apresentações</h5><p>A etapa de Definição e a mostra pública são apresentadas.</p></div>
</div>`
],

"01": [
/* 01.1 Produto e serviço */
`<p>O produto é mais do que uma caixa preta. Para chegar até quem vai usá-lo, ele passa por cinco fases, e as decisões tomadas no projeto pesam sobre todas as outras. Clique em cada fase.</p>
<div class="ar-fluxo" data-fluxo>
  <button type="button" class="on" data-i="É no projeto que se decide quase tudo: função, forma, materiais e custo. As outras fases herdam essas decisões."><svg viewBox="0 0 40 40"><path d="M8 32 28 12l4 4-20 20H8z M24 16l4 4"/></svg>Projetado</button>
  <button type="button" data-i="A fabricação e a montagem dependem das peças, dos materiais e das tolerâncias definidos no projeto."><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="7"/><path d="M20 5v6M20 29v6M5 20h6M29 20h6M9 9l4 4M27 27l4 4M31 9l-4 4M13 27l-4 4"/></svg>Produzido</button>
  <button type="button" data-i="A embalagem protege, informa e precisa caber no transporte. Um produto mal pensado pode exigir uma embalagem cara."><svg viewBox="0 0 40 40"><path d="M6 13 20 6l14 7v15l-14 7-14-7z M6 13l14 7 14-7 M20 20v15"/></svg>Embalado</button>
  <button type="button" data-i="Volume, peso e fragilidade definem como o produto viaja e quanto custa levá-lo até o cliente."><svg viewBox="0 0 40 40"><path d="M4 12h20v14H4z M24 17h7l5 5v4H24z"/><circle cx="11" cy="29" r="3"/><circle cx="30" cy="29" r="3"/></svg>Distribuído</button>
  <button type="button" data-i="A venda e o pós-venda mostram se o produto resolve mesmo o problema de quem o compra."><svg viewBox="0 0 40 40"><path d="M6 10h4l4 16h18l3-11H12"/><circle cx="16" cy="31" r="2.5"/><circle cx="29" cy="31" r="2.5"/></svg>Vendido</button>
  <p class="ar-fluxo-i ar-out" aria-live="polite">É no projeto que se decide quase tudo: função, forma, materiais e custo. As outras fases herdam essas decisões.</p>
</div>
<p>Um produto pode ser um bem ou um serviço. Os dois se distinguem por cinco características.</p>
<table class="ar-tabela">
  <thead><tr><th>Característica</th><th class="c-b">Bens</th><th class="c-s">Serviços</th></tr></thead>
  <tbody>
    <tr><th>Natureza</th><td>Tangíveis</td><td>Intangíveis</td></tr>
    <tr><th>Estoque</th><td>Estocáveis</td><td>Perecíveis</td></tr>
    <tr><th>Padronização</th><td>Homogêneos</td><td>Heterogêneos</td></tr>
    <tr><th>Papel do cliente</th><td>Não participa da produção</td><td>É coprodutor</td></tr>
    <tr><th>Produção e consumo</th><td>Desacoplados</td><td>Simultâneos</td></tr>
  </tbody>
</table>
${LEG("Tabela",7,"Diferenças entre bens e serviços: visão tradicional",67)}`,

/* 01.2 Sistema produto-serviço */
`<p>Entre o produto puro e o serviço puro há uma faixa contínua, chamada de sistema produto-serviço. Quanto mais à esquerda, mais o valor está no conteúdo tangível; quanto mais à direita, mais ele está no conteúdo intangível. Clique nas colunas para ver um exemplo.</p>
<div class="sps" data-sps>
  <div class="sps-top">
    <div class="sps-v sps-vp">Valor<br>conteúdo<br>do produto</div>
    <div class="sps-eixo"><span>Conteúdo<br>tangível</span><i class="sps-linha"><b class="sps-dot"></b></i><span>Conteúdo<br>intangível</span></div>
    <div class="sps-v sps-vs">Valor<br>conteúdo<br>do serviço</div>
  </div>
  <div class="sps-cols">
    <button type="button" class="sps-c sps-puro" data-x="0" data-i="Produto puro: o cliente compra e passa a ser dono da cadeira de rodas. Toda a relação acaba na compra.">Produto<br>puro</button>
    <button type="button" class="sps-c" data-x="25" data-i="Orientado ao produto: a cadeira é vendida junto com manutenção, ajustes e orientação de uso."><span class="sps-t">Orientado<br>ao produto</span><ul><li>Serviços ligados ao produto</li><li>Assessorias e consultorias</li></ul></button>
    <button type="button" class="sps-c on" data-x="50" data-i="Orientado ao uso: a cadeira é alugada ou compartilhada. O cliente paga pelo uso e não precisa ser dono."><span class="sps-t">Orientado<br>ao uso</span><ul><li>Aluguéis</li><li>Compartilhamento</li><li>Uso simultâneo</li></ul></button>
    <button type="button" class="sps-c" data-x="75" data-i="Orientado ao resultado: o cliente paga pelo deslocamento feito, e não pela cadeira. Quem fornece cuida de tudo."><span class="sps-t">Orientado<br>ao resultado</span><ul><li>Terceirização</li><li>Pagamento por unidade</li><li>Resultado funcional</li></ul></button>
    <button type="button" class="sps-c sps-puro" data-x="100" data-i="Serviço puro: um serviço de transporte adaptado. Não há produto entregue ao cliente, só o resultado.">Serviço<br>puro</button>
  </div>
  <p class="sps-i ar-out" aria-live="polite">Orientado ao uso: a cadeira é alugada ou compartilhada. O cliente paga pelo uso e não precisa ser dono.</p>
</div>
${LEG("Figura",8,"Tipos de sistemas de produto-serviço",69)}
<p>Na prática, as duas pontas dessa faixa quase não existem: um produto é um bem e um serviço ao mesmo tempo. Clique em cada lado e na linha que os divide.</p>
${FIG(9)}`,

/* 01.3 Classes de produtos assistivos */
`<p>Produto assistivo é qualquer produto (dispositivo, equipamento, instrumento ou software) feito para:</p>
<ol class="ar-tres">
  <li><b>Favorecer</b> a participação da pessoa com deficiência.</li>
  <li><b>Proteger, sustentar, treinar, medir ou substituir</b> funções do corpo e estruturas anatômicas.</li>
  <li><b>Prevenir</b> deficiências, limitações de atividades e restrições de participação.</li>
</ol>
<p>A norma ISO 9999 organiza os produtos assistivos em classes.</p>
<ol class="ar-classes">
<li>Tratamento médico individual</li><li>Reeducação de capacidades</li><li>Órteses e próteses</li><li>Cuidados e proteção pessoal</li>
<li>Mobilidade pessoal</li><li>Auxílio às atividades domésticas</li><li>Mobiliário e adaptações em edificações</li><li>Comunicação e informação</li>
<li>Manuseio de objetos e equipamentos</li><li>Melhorias ambientais, ferramentas e máquinas</li><li>Emprego e formação profissional</li><li>Assistência ao lazer</li>
</ol>
<p>Os produtos assistivos convivem com outros grupos de produtos. Eles compartilham funções e componentes, o que gera economias de escala. Clique em cada grupo.</p>
<div class="venn" data-venn>
  <svg viewBox="0 0 520 300" role="img" aria-label="Relação entre grupos de produtos">
    <g data-g="0" data-i="Produtos para o grande público: feitos para qualquer pessoa, sem pensar em uma deficiência específica."><ellipse cx="190" cy="105" rx="135" ry="80"/><text x="135" y="70" text-anchor="middle" dominant-baseline="middle">Grande público</text></g>
    <g data-g="1" data-i="Produtos universais: produtos para o grande público que também atendem pessoas com deficiência, pelo design universal."><ellipse cx="330" cy="105" rx="135" ry="80"/><text x="385" y="70" text-anchor="middle" dominant-baseline="middle">Universais</text></g>
    <g data-g="2" data-i="Produtos assistivos: reforçam capacidades de forma permanente e ficam com o usuário."><ellipse cx="260" cy="175" rx="110" ry="72"/><text x="260" y="188" text-anchor="middle" dominant-baseline="middle">Assistivos</text></g>
    <g data-g="3" data-i="Produtos de reabilitação: restabelecem capacidades por um tempo e costumam ficar com o profissional."><ellipse cx="390" cy="225" rx="105" ry="60"/><text x="395" y="262" text-anchor="middle" dominant-baseline="middle">Reabilitação</text></g>
    <g data-g="4" data-i="Produtos médicos: usados no diagnóstico e no tratamento, em geral por profissionais de saúde."><ellipse cx="130" cy="225" rx="105" ry="60"/><text x="125" y="262" text-anchor="middle" dominant-baseline="middle">Médicos</text></g>
  </svg>
  <p class="venn-i ar-out" aria-live="polite">Clique num grupo para ver o que ele reúne.</p>
</div>
<p>A diferença mais importante é entre o produto assistivo e o equipamento de reabilitação. Quatro variáveis separam um do outro: a aceitação do produto, a sua propriedade, a duração da perda de capacidade e a duração do uso. Clique em cada produto e em cada seta.</p>
${FIG(3)}
<p>O mesmo, em forma de quadro.</p>
<table class="ar-tabela">
  <thead><tr><th></th><th class="c-b">Equipamento de reabilitação</th><th class="c-s">Produto assistivo</th></tr></thead>
  <tbody>
    <tr><th>Objetivo</th><td>Restabelecer capacidades</td><td>Reforçar capacidades</td></tr>
    <tr><th>Perda de capacidade</th><td>Tratável</td><td>Permanente</td></tr>
    <tr><th>Tempo de uso</th><td>Curto prazo para cada usuário</td><td>Longo prazo para cada usuário</td></tr>
    <tr><th>Posse</th><td>Do profissional</td><td>Do usuário</td></tr>
    <tr><th>Ênfase</th><td>Aceitação funcional</td><td>Aceitação social</td></tr>
  </tbody>
</table>`,

/* 01.4 Aceitação e abandono */
`<p>Um produto assistivo deixa de ser usado por dois caminhos.</p>
<div class="ar-par">
  <div class="ok"><span>✓</span><h5>Substituição</h5><p>Ele dá lugar a outro produto, mais adequado. O abandono, aqui, é sinal de que a pessoa avançou.</p></div>
  <div class="no"><span>✕</span><h5>Desilusão</h5><p>Ele é abandonado porque não atendeu ao que se esperava dele. É este caso que o projeto precisa evitar.</p></div>
</div>
<p>As pesquisas sobre abandono olham para as características pessoais de quem usa, para os atributos dos dispositivos e para as estatísticas de uso. Três grupos de fatores aparecem com mais força.</p>
<table class="ar-tabela ar-tabela-3">
  <thead><tr><th class="c-b">Atributos do dispositivo</th><th class="c-m">Seleção e aquisição</th><th class="c-s">Uso contínuo</th></tr></thead>
  <tbody>
    <tr><td>Desempenho</td><td>Se a opinião do usuário foi considerada</td><td>Necessidades e prioridades da pessoa</td></tr>
    <tr><td>Demanda de energia para usar</td><td>Facilidade de compra</td><td>Opinião das outras pessoas, da família aos colegas de trabalho</td></tr>
    <tr><td>Comodidade</td><td>Quem tomou a iniciativa da aquisição</td><td></td></tr>
    <tr><td>Necessidade de ajuda</td><td>Alternativas disponíveis</td><td></td></tr>
  </tbody>
</table>
${LEG("Tabela",5,"Fatores de aceitação e abandono PA (PHILLIPS, ZHAO, 1993)",34)}
<p>Destes, quatro atributos são os que mais levam ao abandono.</p>
<ol class="ar-rank">
  <li><span>01</span>Fraco desempenho</li>
  <li><span>02</span>Não considerar a opinião do usuário</li>
  <li><span>03</span>Mudanças nas necessidades</li>
  <li><span>04</span>Facilidade de compra, que leva a escolhas sem avaliação</li>
</ol>
<p>Outro estudo chegou a resultados parecidos ao medir a ligação de sete variáveis de aceitação com o abandono. Pesam mais a vantagem sobre outros produtos, a adequação às necessidades, o suporte dos profissionais e a participação do usuário na escolha.</p>
<table class="ar-tabela">
  <thead><tr><th>Variável de aceitação</th><th class="c-b">Definição</th><th class="c-s">Relação com o abandono</th></tr></thead>
  <tbody>
    <tr><th>Vantagem relativa</th><td>Percepção das vantagens de uma inovação diante das outras tecnologias disponíveis</td><td>Significativa</td></tr>
    <tr><th>Compatibilidade</th><td>Grau em que a inovação é percebida como compatível com as necessidades da pessoa</td><td>Significativa</td></tr>
    <tr><th>Reinvenção</th><td>Grau em que a tecnologia pode ser modificada pelo usuário para se adaptar às suas particularidades</td><td>Não significativa</td></tr>
    <tr><th>Testabilidade</th><td>Grau em que o usuário pode experimentar a tecnologia antes de adotá-la</td><td>Certa ligação</td></tr>
    <tr><th>Suporte de serviços profissionais</th><td>Serviços oferecidos aos usuários, como a formação para o uso do produto ou para a manutenção feita pelo próprio usuário</td><td>Significativa</td></tr>
    <tr><th>Envolvimento dos usuários</th><td>Participação do usuário na seleção, na aquisição, no uso e na manutenção do dispositivo</td><td>Significativa</td></tr>
    <tr><th>Mudança nas exigências do usuário</th><td>Mudança das exigências pela natureza da deficiência, que evolui no tempo, ou por mudanças no estilo de vida</td><td>Certa ligação</td></tr>
  </tbody>
</table>
${LEG("Tabela",6,"Fatores associados ao abandono de PA (RIEMER-REISS WACKER, 2000)",36)}`
]
};
