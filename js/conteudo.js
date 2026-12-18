/* Conteúdo das aulas escrito como página (substitui os slides aos poucos).
   Chave = id da aula em AULAS; um bloco HTML por tópico, na ordem de "topicos".
   Texto escrito a partir dos slides do professor; rascunho para revisão de Marcel. */
const CONTEUDO = {

"00": [
`<p>A disciplina segue o processo de concepção de produtos do começo ao fim. As primeiras aulas montam a base (o que é um produto, inovação, concepção, gestão de projetos e o modelo de referência). Depois, cada etapa do modelo vira uma aula, sempre aplicada ao projeto que os grupos desenvolvem ao longo do semestre.</p>
<div class="ar-prog">
  <div><h4>Fundamentos</h4><ol><li><b>01</b>O produto</li><li><b>02</b>Inovação</li><li><b>03</b>Concepção de produtos</li><li><b>04</b>Gerenciamento de projetos</li><li><b>05</b>Modelagem do processo de concepção</li></ol></div>
  <div><h4>Descoberta</h4><ol><li><b>06</b>Definição de funções</li><li><b>07</b>Caracterização dos usuários</li><li><b>08</b>Produtos concorrentes</li><li><b>09</b>Contexto de utilização</li></ol><p class="ar-av">Avaliação: prova e entrega do projeto, parte 1</p></div>
  <div><h4>Definição</h4><ol><li><b>10</b>Funções técnicas</li><li><b>11</b>Funções de interação</li><li><b>12</b>Alternativas e arquitetura</li></ol><p class="ar-av">Avaliação: entrega do projeto, parte 2, e apresentação parcial</p></div>
  <div><h4>Desenvolvimento e distribuição</h4><ol><li><b>13</b>Desenvolvimento</li><li><b>14</b>Distribuição</li></ol><p class="ar-av">Avaliação: apresentação final dos projetos</p></div>
</div>`,

`<p>Cada tema passa por três momentos, que se repetem ao longo do semestre.</p>
<div class="ar-cards">
  <div><span>1</span><h4>Apresentação dos conceitos</h4><p>Aula expositiva com os conceitos do tema, apoiada pelo livro da disciplina e pelas videoaulas da playlist.</p></div>
  <div><span>2</span><h4>Aplicação dos conteúdos</h4><p>Os grupos aplicam o tema ao seu próprio projeto de produto, com as ferramentas vistas em aula.</p></div>
  <div><span>3</span><h4>Revisão dos conteúdos</h4><p>Retomada do tema a partir do que apareceu nos projetos, com as dúvidas e os ajustes de cada grupo.</p></div>
</div>`,

`<p>A avaliação acompanha as etapas do projeto e está dividida em três unidades.</p>
<div class="ar-cards">
  <div><span>U1</span><h4>Unidade 1</h4><p>Prova sobre os fundamentos e entrega da parte 1 do projeto, com a etapa de descoberta.</p></div>
  <div><span>U2</span><h4>Unidade 2</h4><p>Entrega da parte 2 do projeto, com a etapa de definição, e apresentação parcial das partes 1 e 2.</p></div>
  <div><span>U3</span><h4>Unidade 3</h4><p>Apresentação final do projeto do produto, com foco no problema que ele resolve e nas suas características.</p></div>
</div>`
],

"01": [
`<p>O produto é mais do que uma caixa preta. Para chegar até quem vai usá-lo, ele precisa ser <b>projetado</b>, <b>produzido</b>, <b>embalado</b>, <b>distribuído</b> e <b>vendido</b>. Cada uma dessas fases pede decisões, e as decisões do projeto pesam sobre todas as outras.</p>
<p>Um produto pode ser um bem ou um serviço. Os dois se distinguem por cinco características.</p>
<table class="ar-tab"><thead><tr><th>Bens</th><th>Serviços</th></tr></thead><tbody>
<tr><td>Tangíveis</td><td>Intangíveis</td></tr>
<tr><td>Estocáveis</td><td>Perecíveis</td></tr>
<tr><td>Homogêneos</td><td>Heterogêneos</td></tr>
<tr><td>O cliente não participa da produção</td><td>O cliente é coprodutor</td></tr>
<tr><td>Produção desacoplada do consumo</td><td>Produção e consumo simultâneos</td></tr>
</tbody></table>`,

`<p>Entre o produto puro e o serviço puro existe uma faixa contínua. Quanto mais à esquerda, mais o valor está no conteúdo tangível; quanto mais à direita, mais ele está no conteúdo intangível.</p>
<div class="ar-faixa">
  <div class="ar-faixa-eixo"><span>Valor no conteúdo do produto</span><span>Valor no conteúdo do serviço</span></div>
  <ol>
    <li><h4>Produto puro</h4></li>
    <li><h4>Orientado ao produto</h4><p>Serviços ligados ao produto, assessorias e consultorias</p></li>
    <li><h4>Orientado ao uso</h4><p>Aluguel, compartilhamento, uso simultâneo</p></li>
    <li><h4>Orientado ao resultado</h4><p>Terceirização, pagamento por unidade, resultado funcional</p></li>
    <li><h4>Serviço puro</h4></li>
  </ol>
</div>
<figure class="ar-fig"><img src="img/01/06.jpg" alt="Slide do sistema produto-serviço" loading="lazy"><figcaption>Slide 06 da aula</figcaption></figure>`,

`<p>Produto assistivo é qualquer produto (dispositivo, equipamento, instrumento ou software) destinado a:</p>
<ul class="ar-lista"><li>favorecer a participação da pessoa com deficiência;</li><li>proteger, sustentar, treinar, medir ou substituir funções do corpo e estruturas anatômicas;</li><li>prevenir deficiências, limitações de atividades e restrições de participação.</li></ul>
<p>Os produtos assistivos são organizados em classes.</p>
<ol class="ar-grade">
<li>Tratamento médico individual</li><li>Reeducação de capacidades</li><li>Órteses e próteses</li><li>Cuidados e proteção pessoal</li>
<li>Mobilidade pessoal</li><li>Auxílio às atividades domésticas</li><li>Mobiliário e adaptações em edificações</li><li>Comunicação e informação</li>
<li>Manuseio de objetos e equipamentos</li><li>Melhorias ambientais, ferramentas e máquinas</li><li>Emprego e formação profissional</li><li>Assistência ao lazer</li>
</ol>
<p>Os produtos assistivos convivem com outros grupos: os produtos para o grande público, os produtos universais, os produtos de reabilitação e os produtos médicos. Esses grupos compartilham funções e componentes, o que gera economias de escala.</p>
<p>A diferença mais importante é entre o produto assistivo e o equipamento de reabilitação.</p>
<table class="ar-tab"><thead><tr><th></th><th>Equipamento de reabilitação</th><th>Produto assistivo</th></tr></thead><tbody>
<tr><td>Objetivo</td><td>Restabelecer capacidades</td><td>Reforçar capacidades</td></tr>
<tr><td>Perda de capacidade</td><td>Tratável</td><td>Permanente</td></tr>
<tr><td>Tempo de uso</td><td>Curto prazo para cada usuário</td><td>Longo prazo para cada usuário</td></tr>
<tr><td>Posse</td><td>Do profissional</td><td>Do usuário</td></tr>
<tr><td>Ênfase</td><td>Aceitação funcional</td><td>Aceitação social</td></tr>
</tbody></table>`,

`<p>Um produto assistivo deixa de ser usado por dois caminhos. Na <b>substituição</b>, ele dá lugar a outro, mais adequado. Na <b>desilusão</b>, ele é abandonado porque não atendeu ao que se esperava dele.</p>
<p>As pesquisas sobre abandono olham para três frentes: as características pessoais de quem usa, os atributos dos dispositivos e as estatísticas de uso e abandono.</p>
<div class="ar-cards">
  <div><h4>Atributos dos dispositivos</h4><p>Desempenho, demanda de energia, comodidade e necessidade de ajuda para usar.</p></div>
  <div><h4>Seleção e aquisição</h4><p>Se a opinião do usuário foi considerada, a facilidade de compra, quem tomou a iniciativa da aquisição e as alternativas disponíveis.</p></div>
  <div><h4>Uso contínuo</h4><p>As necessidades e prioridades da pessoa e a opinião das outras pessoas, da família aos colegas de trabalho.</p></div>
</div>
<p>Os atributos que mais levam ao abandono são quatro.</p>
<ol class="ar-num"><li>Fraco desempenho</li><li>Não considerar a opinião do usuário</li><li>Mudanças nas necessidades</li><li>Facilidade de compra</li></ol>`
]
};
