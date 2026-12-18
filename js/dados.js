// Conteúdo do site. Para atualizar textos, aulas ou contatos, edite só este arquivo.
const SITE = {
  email: "marcel.gois@academico.ufpb.br",      // e-mail acadêmico
  instagram: "https://www.instagram.com/profmarcelgois",  // endereço completo do perfil profissional
  linkedin: "https://www.linkedin.com/in/marcel-gois-877a0057"    // endereço completo do perfil
};

// s = número de slides em img/<id>/01.jpg ... NN.jpg
const AULAS = [
  {id:"00", n:"00", t:"Apresentação da disciplina", e:"Abertura", s:20, livro:"",
   topicos:["Programação de aulas","Ensino e aprendizagem","Avaliações"]},
  {id:"01", n:"01", t:"O produto", e:"Fundamentos", s:19, livro:"Capítulo 2, Os produtos assistivos",
   topicos:["Produto e serviço","Sistema produto-serviço","Classes de produtos assistivos","Aceitação e abandono de produtos assistivos"]},
  {id:"01b", n:"02", t:"Inovação", e:"Fundamentos", s:42, livro:"",
   topicos:["Conceitos de inovação","Tipologias de inovação","Processo de inovação","Patentes"]},
  {id:"02", n:"03", t:"Concepção de produtos", e:"Fundamentos", s:18, livro:"Capítulos 1, 3 e 4",
   topicos:["Concepção de produtos: definições e abordagens","A concepção e a fabricação de produtos","Características do processo de concepção","Os produtos e as deficiências"]},
  {id:"03", n:"04", t:"Gerenciamento de projetos", e:"Fundamentos", s:28, livro:"",
   topicos:["Um projeto e sua equipe de execução","Etapas do processo de gerenciamento de projetos","Iniciação e planejamento","Execução, monitoramento e controle"]},
  {id:"04", n:"05", t:"Modelagem do processo de concepção", e:"Fundamentos", s:33, livro:"Capítulos 5 e 6",
   topicos:["Composição de modelos de referência","Modelo de concepção adotado na disciplina","Princípios de concepção","Atividades de transição"]},
  {id:"05", n:"06", t:"Definição de funções", e:"Descoberta", s:48, livro:"Capítulo 7, Etapa de Descoberta",
   topicos:["Determinação de famílias de produtos","Caracterização da utilização","Aspectos legais e normativos","Plataformas para os produtos"]},
  {id:"06", n:"07", t:"Caracterização dos usuários", e:"Descoberta", s:40, livro:"Capítulo 7, Etapa de Descoberta",
   topicos:["Identificação de características dos usuários","Observação dos usuários com produtos similares","Diálogos com usuários","Identificação de fatores pessoais"]},
  {id:"07", n:"08", t:"Produtos concorrentes", e:"Descoberta", s:41, livro:"Capítulo 7, Etapa de Descoberta",
   topicos:["Pesquisa de produtos concorrentes","Organização de produtos selecionados","Decomposição estrutural","Análise dos produtos selecionados"]},
  {id:"08", n:"09", t:"Contexto de utilização", e:"Descoberta", s:19, livro:"Capítulo 7, Etapa de Descoberta",
   topicos:["Ambiente e modificações","Produtos e tecnologia","Relações e atitudes","Serviços e políticas"]},
  {id:"09", n:"10", t:"Funções técnicas", e:"Definição", s:21, livro:"Capítulo 8, Etapa de Definição",
   topicos:["Análise dos requisitos do produto","Delimitação das funções de transformação","Delimitação das funções adicionais","Delimitação das funções estruturais"]},
  {id:"10", n:"11", t:"Funções de interação", e:"Definição", s:45, livro:"Capítulo 8, Etapa de Definição",
   topicos:["Análise dos requisitos dos usuários","Ergonomia física","Ergonomia cognitiva","Funções semânticas do produto"]},
  {id:"11", n:"12", t:"Alternativas e arquitetura", e:"Definição", s:23, livro:"Capítulo 8, Etapa de Definição",
   topicos:["Interseção entre diferentes funções","Interação entre sistemas","Criação de soluções alternativas","Módulos, interfaces e posicionamento relativo"]},
  {id:"12", n:"13", t:"Desenvolvimento", e:"Desenvolvimento", s:32, livro:"Capítulo 9, Etapa de Desenvolvimento",
   topicos:["Detalhamento dos sistemas do produto","Envolvimento dos fornecedores","Otimização do produto: prototipagem","Documentação do produto"]},
  {id:"13", n:"14", t:"Distribuição", e:"Distribuição", s:30, livro:"Capítulo 10, Etapa de Distribuição",
   topicos:["Fabricação e montagem","Embalagem e logística","Abordagens de vendas","Acompanhamento das vendas"]}
];

const PAGINAS = {
  disciplina: {titulo:"A disciplina", info:true,
   esq:[
     [{t:"Engenharia do Produto", full:true, p:["Departamento de Engenharia de Produção do CT-\u2060UFPB.","4 créditos e 60 horas.","Engenharia de Produção: 30 h de teoria, 15 h de prática e 15 h de extensão.","Engenharia de Produção Mecânica: 30 h de teoria e 30 h de extensão."]}],
     [{t:"Ementa", full:true, sep:true, p:"Produto e inovação tecnológica: definições, tipologias, objetivos e funções. Abordagens de concepção de produtos: sequencial, simultâneo, integrado. Design universal. Acessibilidade: aspectos legais e normativos, necessidades de pessoas com deficiência e uso de tecnologias assistivas. Modelagem do processo de concepção: etapas, atividades e ferramentas. Impacto do projeto na fabricação, montagem, embalagem, distribuição e pós-venda. Projeto de produto e impactos ambientais. Aplicação de conteúdos teóricos em atividades de extensão."}]
   ],
   lado:{rotulo:"Do projeto à fábrica", grade:true, fotos:[
     {src:"https://images.unsplash.com/photo-1586868538513-51335a0c5337?w=900&q=80&auto=format&fit=crop", alt:"Projeto em CAD", cap:["Projeto em CAD",{t:"Foto: Kumpan Electric / Unsplash", href:"https://unsplash.com/photos/fJebhGIP0P4"}]},
     {src:"https://images.unsplash.com/photo-1769147339214-076740872485?w=900&q=80&auto=format&fit=crop", alt:"Do desenho à peça", cap:["Do desenho à peça",{t:"Foto: EnCata PD / Unsplash", href:"https://unsplash.com/photos/SRqJ3eli-4I"}]},
     {src:"https://images.unsplash.com/photo-1758387836566-6a342434f5b4?w=900&q=80&auto=format&fit=crop", alt:"Impressão 3D", cap:["Impressão 3D",{t:"Foto: Jakub Żerdzicki / Unsplash", href:"https://unsplash.com/photos/W_SYA5yU9p8"}]},
     {src:"https://images.unsplash.com/photo-1611505908502-5b67e53e3a76?w=900&q=80&auto=format&fit=crop", alt:"Impressão 3D", cap:["Impressão 3D",{t:"Foto: Kadir Celep / Unsplash", href:"https://unsplash.com/photos/HsefvbLbNWc"}]},
     {src:"https://images.unsplash.com/photo-1763797833968-e9eb1835e33e?w=900&q=80&auto=format&fit=crop", alt:"Modelo e mockup", cap:["Modelo e mockup",{t:"Foto: Ellie Eshaghi / Unsplash", href:"https://unsplash.com/photos/Lvku52Ox0as"}]},
     {src:"https://images.unsplash.com/photo-1669225088085-d16de8d8bf61?w=900&q=80&auto=format&fit=crop", alt:"Protótipo", cap:["Protótipo",{t:"Foto: Sebastien Bonneval / Unsplash", href:"https://unsplash.com/photos/1AEx2Voy8cI"}]},
     {src:"https://images.unsplash.com/photo-1764185800646-f75f7e16e465?w=900&q=80&auto=format&fit=crop", alt:"Chão de fábrica", cap:["Chão de fábrica",{t:"Foto: MGR P / Unsplash", href:"https://unsplash.com/photos/HNLlzPGbTBM"}]},
     {src:"https://images.unsplash.com/photo-1652211955967-99c892925469?w=900&q=80&auto=format&fit=crop", alt:"Fabricação", cap:["Fabricação",{t:"Foto: Arno Senoner / Unsplash", href:"https://unsplash.com/photos/oLS6IxceVNs"}]}]},
   html:`
    <h2>Objetivos de aprendizagem</h2>
    <ol><li>Atuar nas diversas fases do ciclo de vida dos produtos.</li><li>Entender as implicações de um projeto na sociedade.</li><li>Desenvolver produtos com visão empreendedora.</li></ol>
    <h2>Programa</h2>
    <ul class="rows" data-programa></ul>
    <h2>Bibliografia básica</h2>
    <ul class="biblio"><li>Baxter, M. Projeto de produto. 3. ed. Blucher, 2011.</li><li>Pinto, M. G. Concepção de produtos assistivos para pessoas com deficiência. Editora UFPB, 2022.</li><li>Rozenfeld, H. et al. Gestão de desenvolvimento de produtos. Saraiva, 2006.</li></ul>`},
  professor: {titulo:"O professor", info:true, escuro:true,
   // esq = cartões do painel da esquerda (cada linha com sep:true vira uma caixa separada); lado = coluna de fotos à direita
   esq:[
     [{t:"Formação", full:true, l:["Doutorado em Engenharia Industrial, Université Grenoble Alpes, França, 2016","Mestrado em Engenharia de Produção, UFPB, 2008","Graduação em Engenharia de Produção Mecânica, UFPB, 2006"]}],
     [{t:"Atuação", full:true, sep:true, l:["Diretor do Centro de Tecnologia da UFPB","Professor do Departamento de Engenharia de Produção desde 2009"]}],
     [{t:"Interesses", full:true, l:["Produtos assistivos para pessoas com deficiência","Produtos para a mobilidade urbana","Gestão baseada em indicadores"]}],
     [{t:"Currículo", full:true, l:[{t:"Lattes", href:"https://busca-cv-lattes.cnpq.br/curriculo/6113769693380237"},{t:"ORCID", href:"https://orcid.org/0000-0003-0017-541X"},{t:"Portal do docente (SIGAA)", href:"https://sigaa.ufpb.br/sigaa/public/docente/portal.jsf?siape=1630306"}]}],
     [{t:"Redes", full:true, l:[{t:"Instagram", href:SITE.instagram},{t:"LinkedIn", href:SITE.linkedin}]}]
   ],
   lado:{fotos:[{src:"img/professor-pop-1.jpg", alt:"Retrato do professor Marcel de Gois Pinto"}]},
   html:`
    <h2 class="lv-h"><span>Professor</span><span>UFPB</span></h2>
    <p>Prof. Marcel Gois foi docente na Universidade Federal do Vale do São Francisco. Desde 2009 atua no Departamento de Engenharia de Produção do Centro de Tecnologia da UFPB, onde coordenou o curso de Engenharia de Produção Mecânica e criou o Laboratório de Desenvolvimento de Produtos e Inovação (LADEPI). Foi Chefe do Departamento de Engenharia de Produção e é Diretor do Centro de Tecnologia da UFPB.</p>
    <p>Pesquisa e faz extensão aplicadas ao desenvolvimento de produtos de Tecnologia Assistiva e de mobilidade urbana, com colaboração no PPGEPS na área de manufatura aditiva.</p>`},
  livro: {titulo:"O livro", info:true, escuro:true,
   esq:[
     [{t:"Sinopse", full:true, p:[
       "A inclusão social de Pessoas com Deficiência (PCD) pode ser facilitada através da acessibilidade de espaços e informações, bem como através da oferta de Produtos de Assistência (PA) que ajudam a aliviar e lidar com as dificuldades causadas pela deficiência. Estes são dois campos complementares que visam dar suporte às PCD. Neste livro, estamos interessados na relação entre a pessoa e os PA propostos.",
       "Neste contexto, focalizamos os problemas de insatisfação ou mesmo de abandono destes produtos em um mercado onde os usuários são muito heterogêneos e os fabricantes têm dificuldade em oferecer uma variedade de produtos que satisfaçam as necessidades e características dos usuários com preços acessíveis.",
       "Esta obra apresenta um modelo para a concepção de PA que visa conciliar o atendimento às necessidades e desejos das PCD por variedade adequada de PA garantindo a viabilidade técnica e econômica daqueles que se propõem fabricar este tipo de produto."]}],
     [{t:"Ficha", full:true, sep:true, l:["Marcel de Gois Pinto","Editora UFPB, João Pessoa","Publicado em 8 de agosto de 2022","E-book, 203 páginas","ISBN 978-65-5942-184-8"]}],
     [{t:"Acesso", full:true, l:[{t:"Ler o e-book na Editora UFPB", href:"https://www.editora.ufpb.br/press5/index.php/UFPB/catalog/book/874"}]}]
   ],
   lado:{fotos:[{src:"img/livro-capa.jpg", href:"https://www.editora.ufpb.br/press5/index.php/UFPB/catalog/book/874", title:"Baixar o e-book na Editora UFPB", alt:"Capa do livro Concepção de produtos assistivos para pessoas com deficiência. Abre a página da Editora UFPB para baixar o e-book"}]},
   html:`
    <h2 class="lv-h"><span>Livro</span><span>2022</span></h2>
    <p class="livro-t">Concepção de produtos assistivos para pessoas com deficiência</p>
    <h2 class="lv-h"><span>Capítulos</span><span>×10</span></h2>
    <ul class="lv-cap"><li><span>As pessoas com deficiência (PCD)</span><span>01</span></li><li><span>Os produtos assistivos (PA)</span><span>02</span></li><li><span>A concepção de produtos e a PCD</span><span>03</span></li><li><span>O processo de concepção de produtos</span><span>04</span></li><li><span>Projetando produtos assistivos</span><span>05</span></li><li><span>Os princípios de concepção</span><span>06</span></li><li><span>Etapa de Descoberta</span><span>07</span></li><li><span>Etapa de Definição</span><span>08</span></li><li><span>Etapa de Desenvolvimento</span><span>09</span></li><li><span>Etapa de Distribuição</span><span>10</span></li></ul>`},
  videos: {titulo:"Os vídeos",
   esq:[[{t:"Playlist", l:[{t:"Abrir no YouTube", href:"https://www.youtube.com/playlist?list=PLWVtrvHQxsdTJjYj02VVvAfA-KGnf8A5l"}]},{t:"Formato", l:["Cada aula em quatro partes","Para ver antes ou depois da aula"]}]],
   html:`
    <h2>Videoaulas</h2>
    <div class="video"><iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=PLWVtrvHQxsdTJjYj02VVvAfA-KGnf8A5l" title="Playlist das videoaulas de Engenharia do Produto" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    <p><a href="https://www.youtube.com/playlist?list=PLWVtrvHQxsdTJjYj02VVvAfA-KGnf8A5l" target="_blank" rel="noopener">Abrir a playlist no YouTube</a></p>
    <h2>Roteiro da série</h2>
    <p>Cada aula em quatro partes.</p>
    <ul class="rows" data-videos></ul>`},
  acervo: {titulo:"Acervo", html:`
    <h2>Acervo</h2>
    <p><span class="todo">Seção a definir: quais materiais ficam públicos.</span></p>
    <p>O que existe hoje na pasta da disciplina e pode vir para cá:</p>
    <ul><li>Roteiros do projeto do produto, por etapa</li><li>Modelos para elaboração do trabalho</li><li>Leituras recomendadas de cada aula, por referência e endereço</li><li>Projetos desenvolvidos pelos estudantes desde 2009</li></ul>`}
};

// Frases do topo: uma série por página; elas se alternam sozinhas.
const FRASES = {
  inicio: ["Onde as ideias ganham forma.","Da necessidade ao produto.","Projetar é decidir antes de fabricar.","Todo produto começa por uma pessoa."],
  aulas: ["Onde as ideias ganham forma.","Todo produto começa por uma pessoa.","Da necessidade ao produto.","Projetar é decidir antes de fabricar."],
  aula: ["Um slide de cada vez.","Gire a fita, leia a aula.","Onde as ideias ganham forma."],
  disciplina: ["Do problema ao produto, etapa por etapa.","Aprender projetando.","Quatro etapas, um processo."],
  professor: ["Ensinar a projetar para quem precisa.","Engenharia a serviço das pessoas.","Do laboratório para a rua."],
  livro: ["Um modelo para conceber produtos assistivos.","Dez capítulos, quatro etapas."],
  videos: ["Cada aula em quatro partes.","A disciplina no seu tempo."],
  acervo: ["O que as turmas já construíram.","Projetos de estudantes desde 2009."]
};

// Vídeos da página inicial (Pexels, licença livre). Tocam em sequência, em silêncio.
const VIDEOS_INICIO = [
  {src:"https://videos.pexels.com/video-files/17807161/17807161-hd_720_1280_60fps.mp4", autor:"hello aesthe", link:"https://www.pexels.com/video/17807161/", tema:"Esboço"},
  {src:"https://videos.pexels.com/video-files/7504609/7504609-hd_1366_720_25fps.mp4", autor:"cottonbro studio", link:"https://www.pexels.com/video/7504609/", tema:"Projeto em CAD"},
  {src:"https://videos.pexels.com/video-files/6719647/6719647-hd_1280_720_25fps.mp4", autor:"Tima Miroshnichenko", link:"https://www.pexels.com/video/6719647/", tema:"Modelo em argila"},
  {src:"https://videos.pexels.com/video-files/19378586/19378586-hd_1280_720_25fps.mp4", autor:"Jakub Zerdzicki", link:"https://www.pexels.com/video/19378586/", tema:"Impressão 3D"},
  {src:"https://videos.pexels.com/video-files/40911925/17490185_1280_720_24fps.mp4", autor:"Cemrecan Yurtman", link:"https://www.pexels.com/video/40911925/", tema:"Impressão 3D"},
  {src:"https://videos.pexels.com/video-files/9033891/9033891-hd_1280_720_24fps.mp4", autor:"Daniel Smyth", link:"https://www.pexels.com/video/9033891/", tema:"Usinagem"}
];

/* Vídeos da playlist do YouTube (ordem da playlist), para a fita da página Vídeos */
const PLAYLIST = "PLWVtrvHQxsdTJjYj02VVvAfA-KGnf8A5l";
const VIDEOAULAS = [
  {id:"BJfUMSfWNQc", dur:"11:52", t:"Sistema produto-serviço"},
  {id:"kvSOsPpQeiA", dur:"18:14", t:"Concepção de produtos: definições e abordagens"},
  {id:"DgRLt7ERrsI", dur:"11:54", t:"Relação entre concepção e fabricação"},
  {id:"raVmcfLlR_A", dur:"10:17", t:"Características dos processos de concepção"},
  {id:"7rSXFZPkfyY", dur:"24:14", t:"Gerenciamento de projetos"},
  {id:"b1DpH8971z0", dur:"19:55", t:"Inovação: definição e tipologias"},
  {id:"gZz9alhu9lo", dur:"20:10", t:"Modelagem do processo de desenvolvimento"},
  {id:"jVz7dVuyyrc", dur:"22:42", t:"Princípios: valor para o usuário"},
  {id:"6LRKqBk0qvQ", dur:"10:29", t:"Princípios: exploração simultânea de alternativas"},
  {id:"v8LYKzWOZlY", dur:"30:58", t:"Princípios: padronização de produto e processo"},
  {id:"tOA7Ou2-EjM", dur:"37:48", t:"Definição de funções"},
  {id:"UMchHcA5Zzo", dur:"34:51", t:"Caracterização dos usuários"},
  {id:"ak5LbqagLdA", dur:"23:57", t:"Pesquisa de produtos concorrentes"},
  {id:"MQTTzDAgcfM", dur:"28:15", t:"Contexto de utilização"},
  {id:"jpxKWMN4R-o", dur:"17:03", t:"Modelagem funcional"},
  {id:"1DmjjgFmQLE", dur:"29:44", t:"Funções de interação: ergonomia"}
];

/* Vídeo em loop de cada aula na página Aulas (Pexels, licença livre), pela numeração exibida (n) */
/* Página inicial: um vídeo curto por atividade do modelo, na ordem das etapas (js/tour.js).
   t = segundo em que o trecho começa. Todos do Pexels, com crédito no rodapé enquanto tocam. */
const VP = (arq, autor, t) => ({ src: "https://videos.pexels.com/video-files/" + arq, autor, link: "https://www.pexels.com/video/" + arq.split("/")[0] + "/", t: t || 0 });
const VIDEOS_TOUR = [
  /* Descoberta: determinar entregas, caracterizar usuários, produtos conexos, contexto de utilização */
  [VP("8795487/8795487-hd_1366_720_24fps.mp4", "Anastasia Shuraeva", 2), VP("4116135/4116135-hd_1280_720_50fps.mp4", "Marcus Aurelius", 2), VP("6650872/6650872-hd_1366_720_25fps.mp4", "kaboompics", 1), VP("6646677/6646677-hd_1280_720_24fps.mp4", "RDNE Stock project", 2)],
  /* Definição: modelagem funcional, ergonomia e estética, alternativas de solução, arquitetura do produto */
  [VP("4824781/4824781-hd_1280_720_30fps.mp4", "emirkhan bal", 1), VP("4973370/4973370-hd_1280_720_50fps.mp4", "Harvey Tan Villarino", 2), VP("17807161/17807161-hd_720_1280_60fps.mp4", "hello aesthe", 1), VP("6666287/6666287-hd_1366_658_30fps.mp4", "Roman Odintsov", 2)],
  /* Desenvolvimento: detalhar os sistemas, envolver fornecedores, otimização do produto, documentar o produto */
  [VP("7504609/7504609-hd_1366_720_25fps.mp4", "cottonbro studio", 3), VP("9033891/9033891-hd_1280_720_24fps.mp4", "Daniel Smyth", 2), VP("19378586/19378586-hd_1280_720_25fps.mp4", "Jakub Zerdzicki", 2), VP("5846673/5846673-hd_1280_720_25fps.mp4", "Tima Miroshnichenko", 2)],
  /* Distribuição: fabricação e montagem, embalagem e logística, abordagem de vendas, monitoramento pós-venda */
  [VP("30288948/12984029_1280_720_25fps.mp4", "Emrul Kausar Emon", 3), VP("6169088/6169088-hd_1280_720_25fps.mp4", "Tima Miroshnichenko", 2), VP("5241162/5241162-hd_1280_720_50fps.mp4", "kaboompics", 2), VP("10505951/10505951-hd_1366_720_25fps.mp4", "cottonbro studio", 3)]
];
const VIDEOS_AULAS = {
  "00": {src:"https://videos.pexels.com/video-files/8198498/8198498-hd_1280_720_25fps.mp4", autor:"Yan Krukau", link:"https://www.pexels.com/video/8198498/"},
  "01": {src:"https://videos.pexels.com/video-files/5332655/5332655-hd_1366_720_30fps.mp4", autor:"Roman Odintsov", link:"https://www.pexels.com/video/5332655/"},
  "02": {src:"https://videos.pexels.com/video-files/7868085/7868085-hd_1280_720_25fps.mp4", autor:"Vanessa Loring", link:"https://www.pexels.com/video/7868085/"},
  "03": {src:"https://videos.pexels.com/video-files/8126367/8126367-hd_1280_720_25fps.mp4", autor:"Ivan S", link:"https://www.pexels.com/video/8126367/"},
  "04": {src:"https://videos.pexels.com/video-files/6563893/6563893-hd_1280_720_25fps.mp4", autor:"Mikhail Nilov", link:"https://www.pexels.com/video/6563893/"},
  "05": {src:"https://videos.pexels.com/video-files/6062485/6062485-hd_1280_720_25fps.mp4", autor:"Bonus Studio", link:"https://www.pexels.com/video/6062485/"},
  "06": {src:"https://videos.pexels.com/video-files/4824781/4824781-hd_1280_720_30fps.mp4", autor:"emirkhan bal", link:"https://www.pexels.com/video/4824781/"},
  "07": {src:"https://videos.pexels.com/video-files/4116135/4116135-hd_1280_720_50fps.mp4", autor:"Marcus Aurelius", link:"https://www.pexels.com/video/4116135/"},
  "08": {src:"https://videos.pexels.com/video-files/6650872/6650872-hd_1366_720_25fps.mp4", autor:"kaboompics", link:"https://www.pexels.com/video/6650872/"},
  "09": {src:"https://videos.pexels.com/video-files/6646677/6646677-hd_1280_720_24fps.mp4", autor:"RDNE Stock project", link:"https://www.pexels.com/video/6646677/"},
  "10": {src:"https://videos.pexels.com/video-files/4941469/4941469-hd_1280_720_50fps.mp4", autor:"Tima Miroshnichenko", link:"https://www.pexels.com/video/4941469/"},
  "11": {src:"https://videos.pexels.com/video-files/4973370/4973370-hd_1280_720_50fps.mp4", autor:"Harvey Tan Villarino", link:"https://www.pexels.com/video/4973370/"},
  "12": {src:"https://videos.pexels.com/video-files/6666287/6666287-hd_1366_658_30fps.mp4", autor:"Roman Odintsov", link:"https://www.pexels.com/video/6666287/"},
  "13": {src:"https://videos.pexels.com/video-files/18876492/18876492-hd_1280_720_25fps.mp4", autor:"Jakub Zerdzicki", link:"https://www.pexels.com/video/18876492/"},
  "14": {src:"https://videos.pexels.com/video-files/4477603/4477603-hd_1280_720_30fps.mp4", autor:"Paul Cruz", link:"https://www.pexels.com/video/4477603/"}
};

/* Vídeo em loop no lugar da miniatura de cada videoaula (página Vídeos), na ordem da playlist.
   Reaproveita os vídeos de Aulas pelo tema (número da aula) ou traz um próprio. */
const VIDEOS_VA = ["01","03","13",
  {src:"https://videos.pexels.com/video-files/8256127/8256127-hd_1366_720_24fps.mp4", autor:"ArtHouse Studio", link:"https://www.pexels.com/video/8256127/"},
  "04","02","05",
  {src:"https://videos.pexels.com/video-files/7392982/7392982-hd_1280_720_25fps.mp4", autor:"Ivan S", link:"https://www.pexels.com/video/7392982/"},
  "12",
  {src:"https://videos.pexels.com/video-files/10416701/10416701-hd_1280_720_50fps.mp4", autor:"Thanh Văn", link:"https://www.pexels.com/video/10416701/"},
  "06","07","08","09","10","11"];
