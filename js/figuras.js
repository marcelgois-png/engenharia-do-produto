/* Figuras do livro "Concepção de Produtos Assistivos" (Marcel Gois, Editora UFPB) redesenhadas para o site.
   Não são cópias das imagens: cada uma é refeita em SVG, clicável, com a numeração e o título do livro.
   Carrega depois de livro.js (usa LEG). Uso nas aulas: ${FIG(19)}. Cliques: site.js ([data-svg]) e FIG_INIT, abaixo. */
const FIGS = (() => {
  const T = (x, y, s, c, a) => `<text x="${x}" y="${y}"${c ? ` class="${c}"` : ""}${a ? ` text-anchor="${a}"` : ""}>${s}</text>`;
  const TL = (x, y, l, c, a = "middle", lh = 14) => l.map((s, i) => T(x, +(y + (i - (l.length - 1) / 2) * lh + 4).toFixed(1), s, c, a)).join("");
  const AT = o => (o.c ? ` data-c="${o.c}"` : "") + (o.k ? ` data-k="${o.k}"` : "") + (o.lk ? ` data-lk="${o.lk}"` : "");
  /* caixa clicável, com o texto em uma ou duas linhas */
  const CX = (x, y, w, h, l, d, o = {}) => `<g data-i="${d}"${AT(o)}><rect class="z op" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>${TL(x + w / 2, y + h / 2, l)}</g>`;
  /* zona pontilhada (princípio) ou de linha cheia (equipe), clicável */
  const ZN = (x, y, w, h, d, o = {}, extra = "", cl = "pt") => `<g data-i="${d}"${AT(o)}><rect class="zona ${cl}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>${extra}</g>`;
  const FG = (n, w, h, lab, body, dica, leg, cl = "") => `<div class="ar-svg ar-fg${cl}" data-svg data-fg="${n}"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${body}</svg><p class="ar-out" aria-live="polite">${dica}</p></div>${leg}`;
  const f1 = v => +v.toFixed(1);
  /* contorno orgânico fechado: raios em ângulos iguais, a partir do alto, no sentido horário */
  const blob = (cx, cy, r) => {
    const n = r.length, p = r.map((v, i) => { const a = i / n * 2 * Math.PI - Math.PI / 2; return [cx + Math.cos(a) * v, cy + Math.sin(a) * v]; });
    let d = `M${f1(p[0][0])},${f1(p[0][1])}`;
    for (let i = 0; i < n; i++) {
      const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n];
      d += `C${f1(b[0] + (c[0] - a[0]) / 6)},${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)},${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])},${f1(c[1])}`;
    }
    return d + "Z";
  };

  const P1 = "Princípio 1 · Concepção centrada no valor para o usuário";
  const P2 = "Princípio 2 · Exploração simultânea de alternativas de solução";
  const P3 = "Princípio 3 · Padronização do produto e do processo";

  /* Figura 19 · A dinâmica da criação e da percepção de valor */
  const f19 = () => FG(19, 760, 250, "Empresa e usuários ligados por quatro passos: concepção, comunicação, interações e avaliação da oferta, com as zonas dos três princípios", [
    T(202, 16, "Empresa", "hd", "middle"), T(202, 32, "Fluxo de criação de valor", "lb", "middle"),
    T(572, 16, "Usuários", "hd", "middle"), T(572, 32, "Valor percebido", "lb", "middle"),
    ZN(20, 50, 720, 188, P1 + ": cobre o ciclo inteiro, da concepção à avaliação da oferta. É o primeiro e o mais importante dos três.", { c: 3 }, T(728, 226, "Concepção centrada no valor para o usuário", "zl", "end")),
    ZN(32, 62, 340, 73, P3 + ": age do lado da empresa, entre a concepção e a comunicação da oferta. Define o que fica fixo e o que pode variar.", { c: 4 }, T(44, 82, "Padronização do produto e do processo", "zl")),
    ZN(32, 135, 340, 73, P2 + ": também do lado da empresa, orienta a busca das soluções que vão compor a oferta.", { c: 2 }, T(44, 184, "Exploração simultânea", "zl") + T(44, 198, "de alternativas de solução", "zl")),
    `<path class="ln fl" d="M186,124 H218 M218,146 H186 M362,124 H414 M414,146 H362 M558,124 H590 M590,146 H558"/>`,
    CX(44, 109, 140, 52, ["Concepção", "da oferta"], "Concepção da oferta: a empresa cria a sua proposição de valor, o produto e os serviços ligados a ele.", { c: 1 }),
    CX(220, 109, 140, 52, ["Comunicação", "da oferta"], "Comunicação da oferta: a oferta precisa ser criada e comunicada para que os usuários possam interagir com ela.", { c: 1 }),
    CX(416, 109, 140, 52, ["Interações", "com a oferta"], "Interações com a oferta: é pela interação com a proposição de valor da empresa que o usuário, e o grupo social de que faz parte, pode avaliá-la.", { c: 3 }),
    CX(592, 109, 136, 52, ["Avaliação", "da oferta"], "Avaliação da oferta: o usuário julga se o produto serve, ou pode ser adaptado, às suas necessidades e desejos. Interação e avaliação acontecem quase ao mesmo tempo; é difícil traçar a fronteira entre elas.", { c: 3 })
  ].join(""), "Clique num passo ou na zona de um princípio.", LEG("Figura", 19, "A dinâmica da criação e da percepção de valor", 110));

  /* Figura 20 · Valor percebido: interação e avaliação da oferta */
  const f20 = () => FG(20, 760, 262, "Interação com a oferta e avaliação da oferta; tipo e situações de interação ligados às dimensões do valor", [
    ZN(20, 8, 720, 246, P1 + ": o valor tem papel central durante todo o ciclo de utilização do produto. Aplicar o princípio depende de entender a interação com a oferta e a sua avaliação pelo usuário.", { c: 3 }, T(728, 242, "Concepção centrada no valor para o usuário", "zl", "end")),
    `<path class="ln fl" d="M206,38 H554 M554,62 H206"/>`,
    `<path class="ln" d="M212,112 H226 V222 H212 M226,167 H240"/>`,
    `<path class="ln fl fl2" d="M250,167 H548"/>`,
    CX(44, 22, 160, 56, ["Interação", "com a oferta"], "Interação com a oferta: acontece em vários momentos, do contato inicial, quando o usuário descobre que a oferta existe, ao contato final, que pode ser a decisão de não adquirir o produto ou o seu abandono depois de um tempo de uso.", { c: 3 }),
    CX(556, 22, 160, 56, ["Avaliação", "da oferta"], "Avaliação da oferta: o juízo de valor depende das características de cada interação e evolui ao longo delas.", { c: 3 }),
    CX(44, 112, 160, 46, ["Tipo de", "interação"], "Tipo de interação: ativa, quando há contato direto com o produto (uso), ou reativa, sensorial, ligada a observar o uso por outra pessoa ou a demonstração de um profissional ou vendedor.", { c: 1 }),
    CX(44, 176, 160, 46, ["Situações", "de interação"], "Situações de interação: antes, durante e após o consumo. Em cada uma, várias ações acontecem e a percepção é construída pelo usuário e pelo seu grupo social mais próximo (Tabela 12).", { c: 2 }),
    CX(556, 139, 160, 56, ["Dimensões do", "valor de produto"], "Dimensões do valor de produto: essência, estética, utilidade, usabilidade, imagem e inclusão (Tabela 13). Cada uma pode ser percebida de forma positiva ou negativa.", { c: 4 })
  ].join(""), "Clique numa caixa.", LEG("Figura", 20, "Valor percebido: interação e avaliação da oferta", 112));

  /* Figura 21 · A interação com o produto e a percepção de valor (caso hipotético) */
  const f21 = () => {
    const S = ["Procura", "Seleção", "Configuração", "Testes", "Aquisição", "Instalação", "Utilização", "Manutenção", "Atualização", "Substituição", "Abandono", "Lembranças"];
    const ys = [58, 82, 106, 130, 154, 190, 214, 238, 262, 298, 322, 346];
    const G = [
      { a: 0, b: 4, t: "Reativo", s: "Antes do consumo", f: "antes do consumo, interação reativa", d: "Reativo · antes do consumo: interação baseada nas expectativas, de natureza sensorial. Vai da procura à aquisição." },
      { a: 5, b: 8, t: "Ativo", s: "Durante o consumo", f: "durante o consumo, interação ativa", d: "Ativo · durante o consumo: interação baseada na experiência de uso do produto, mais ligada aos aspectos motores. Vai da instalação à atualização." },
      { a: 9, b: 11, t: "Reativo", s: "Após o consumo", f: "após o consumo, interação reativa", d: "Reativo · após o consumo: interação baseada nas experiências vividas, de natureza estritamente emocional. Reúne substituição, abandono e lembranças." }
    ];
    /* dimensão, chave, primeira e última situação, folga depois da última linha, definição (Tabela 13) */
    const D = [
      ["Essência", "ess", 2, 9, 0, "a natureza do produto, como qualidade, materiais e robustez"],
      ["Estética", "est", 0, 7, 0, "a percepção de beleza e de que algo é agradável"],
      ["Usabilidade", "usa", 4, 9, 0, "a facilidade de uso num dado contexto"],
      ["Utilidade", "uti", 0, 9, 12, "o objetivo do produto, as funções técnicas que entrega"],
      ["Imagem", "ima", 2, 9, 12, "como o usuário acha que será visto usando o produto"],
      ["Inclusão", "inc", 4, 9, 12, "a participação social que o produto torna possível"]
    ];
    const lista = a => a.length > 1 ? a.slice(0, -1).join(", ") + " e " + a[a.length - 1] : a[0];
    const sk = i => "s" + i, rg = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => sk(a + i)).join(" ");
    const tipos = G.map((g, gi) => {
      const ym = (ys[g.a] + ys[g.b]) / 2, x = 20, w = 132;
      return `<g data-i="${g.d}" data-c="${gi + 1}" data-k="t${gi}" data-lk="${rg(g.a, g.b)}"><rect class="z op" x="${x}" y="${ym - 27}" width="${w}" height="54" rx="2"/><rect class="tt" x="${x}" y="${ym - 27}" width="${w}" height="24" rx="2"/>${T(x + w / 2, ym - 11, g.t, "hd", "middle")}${T(x + w / 2, ym + 16, g.s, "", "middle")}</g>` +
        `<path class="ln" d="M176,${ys[g.a] - 6} H166 V${ys[g.b] + 6} H176 M166,${ym} H152"/>`;
    }).join("");
    const sit = S.map((s, i) => {
      const gi = G.findIndex(g => i >= g.a && i <= g.b), ds = D.filter(d => i >= d[2] && i <= d[3]);
      const txt = `${s} (${G[gi].f}). Neste caso hipotético, ` + (ds.length ? `o usuário percebe aqui: ${lista(ds.map(d => d[0].toLowerCase()))}.` : "nenhuma das seis dimensões chega até esta situação.");
      return `<g data-i="${txt}" data-c="${gi + 1}" data-k="${sk(i)}" data-lk="t${gi}${ds.length ? " " + ds.map(d => d[1]).join(" ") : ""}"><rect class="hit" x="184" y="${ys[i] - 12}" width="556" height="24"/><line class="ln gr" x1="312" y1="${ys[i]}" x2="740" y2="${ys[i]}"/><rect class="zona" x="184" y="${ys[i] - 11}" width="122" height="22" rx="2"/>${T(192, ys[i] + 4, s)}</g>`;
    }).join("");
    const bar = D.map((d, i) => {
      const x = 332 + i * 69, y = ys[d[2]], h = ys[d[3]] + d[4] - y, w = 40;
      return `<g data-i="${d[0]}: ${d[5]}. Neste caso hipotético, é percebida de ${S[d[2]].toLowerCase()} a ${S[d[3]].toLowerCase()}." data-c="1" data-k="${d[1]}" data-lk="${rg(d[2], d[3])}"><rect class="z br" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/><text transform="translate(${x + w / 2 + 4},${y + h / 2}) rotate(-90)" text-anchor="middle">${d[0]}</text></g>`;
    }).join("");
    return FG(21, 760, 368, "Doze situações de interação, agrupadas em antes, durante e após o consumo, e as seis dimensões de valor percebidas em cada uma",
      TL(86, 16, ["Tipo de", "interação"], "hd") + TL(246, 16, ["Situações", "de interação"], "hd") + TL(525, 16, ["Dimensões do valor", "de um produto assistivo"], "hd") + tipos + sit + bar,
      "Caso hipotético. Clique numa situação, numa dimensão ou num tipo de interação.", LEG("Figura", 21, "A interação com o produto e a percepção de valor", 119), " f21");
  };

  /* Figura 22 · Proposição de valor: dinâmica da busca de soluções */
  const f22 = () => {
    const lac = (n, c, d, cam, qb, tx, ty) => `<g data-i="${d}" data-c="${c}" class="lac"><path class="hit" d="${cam}"/><path class="lc fl fl2" d="${cam}"/><path class="lc qb" d="${qb}"/>${T(tx, ty, "Lacuna " + n, "hd", "middle")}</g>`;
    return FG(22, 760, 326, "Ofertas atuais, valor identificado e ofertas concorrentes, ligados pelas lacunas A, B e C", [
      ZN(24, 48, 712, 268, P2 + ": cada lacuna é uma oportunidade de melhorar a satisfação do usuário e ajuda a montar o espaço de soluções. A ideia, que vem da concepção enxuta, é adiar as decisões para percorrer mais alternativas.", { c: 2 }, T(724, 304, "Exploração simultânea de alternativas de solução", "zl", "end")),
      `<path class="ln fl" d="M564,34 H198"/>`,
      CX(44, 8, 152, 52, ["Concepção", "da oferta"], "Concepção da oferta: as conclusões da análise das lacunas podem impulsionar a inovação e desencadear a busca de alternativas.", { c: 1 }),
      CX(564, 8, 152, 52, ["Comunicação", "da oferta"], "Comunicação da oferta: pelos contatos com os usuários, a empresa recolhe a avaliação de cada dimensão de valor, e isso volta para a concepção.", { c: 1 }),
      lac("A", 3, "Lacuna A: desacordo entre as ofertas atuais da empresa e as expectativas, ou o valor, dos usuários em uma ou mais dimensões.", "M200,130 H560", "M371,138 l8,-16 M381,138 l8,-16", 380, 110),
      lac("B", 4, "Lacuna B: diferenças entre as ofertas atuais da empresa e as dos concorrentes, do ponto de vista do valor para o usuário.", "M120,160 C120,222 212,250 301,250", "M171.6,235.5 l6.5,-14.6 M180.7,239.6 l6.5,-14.6", 112, 262),
      lac("C", 3, "Lacuna C: pontos fortes e fracos das ofertas dos concorrentes para os usuários.", "M640,160 C640,222 548,250 459,250", "M588.4,235.5 l-6.5,-14.6 M579.3,239.6 l-6.5,-14.6", 648, 262),
      CX(44, 104, 152, 52, ["Ofertas", "atuais"], "Ofertas atuais: o que a empresa oferece hoje.", { c: 1 }),
      CX(564, 104, 152, 52, ["Valor", "identificado"], "Valor identificado: as expectativas dos usuários em cada dimensão de valor.", { c: 3 }),
      CX(304, 224, 152, 52, ["Ofertas", "concorrentes"], "Ofertas concorrentes: é o mercado que impulsiona tendências e expectativas. A análise pode incluir produtos de outros setores: a indústria de automóveis e a de bicicletas ditam tendências para as cadeiras de rodas elétricas e manuais.", { c: 4 })
    ].join(""), "Clique numa lacuna ou numa caixa.", LEG("Figura", 22, "Proposição de valor: dinâmica da busca de soluções", 122));
  };

  /* Figura 23 · Exploração simultânea de alternativas */
  const f23 = () => {
    const cx = 250, ys = [46, 124, 202, 280, 358], W = 122, K = 26, H = 21;
    const P = [
      ["a", "Superfície de soluções", "construída pelos projetistas e por outros grupos, de dentro e de fora da empresa, como fornecedores e usuários. As alternativas são analisadas ao mesmo tempo.", [[-66, 30], [0, 30], [66, 30]]],
      ["b", "Interseções entre soluções", "procurar o que as soluções têm em comum, ouvindo todos os grupos afetados, sem perder de vista as dimensões de valor. Uma ideia que atende a mais variáveis é mais robusta, mesmo sem reunir as melhores opções técnicas ou estéticas.", [[-34, 36], [0, 36], [34, 36]]],
      ["c", "Ampliação das interseções", "trabalho cooperativo para achar, na estrutura do produto, o que permite projetar em paralelo as partes e as opções de cada parte. Exemplo: uma bengala com vários ajustes de tamanho e de punho, sempre ligados pela mesma interface.", [[-11, 38], [0, 38], [10, 38]]],
      ["d", "Processo de convergência", "a região de sobreposição se estreita, por eliminação ou fusão de alternativas. As ideias que restam são detalhadas e testadas com protótipos cada vez mais parecidos com o produto final.", [[-5, 23], [0, 23], [5, 23]]],
      ["e", "Solução final", "não é o refinamento de uma ideia tida como promissora no início. É a evolução de várias soluções que mostraram sua superioridade diante das dimensões de valor e das restrições de fabricação e distribuição.", [[0, 10]]]
    ];
    const guia = [-96, -30, 30, 96].map((x, i) => { const b = i < 2 ? -10 : 10, e = Math.abs(x) > 50 ? b : b * .5; return `<line class="ln gd" x1="${cx + x}" y1="${ys[0]}" x2="${cx + e}" y2="${ys[4]}"/>`; }).join("");
    const pl = P.map((p, i) => {
      const y = ys[i], pts = `${cx - W + K},${y - H} ${cx + W + K},${y - H} ${cx + W - K},${y + H} ${cx - W - K},${y + H}`;
      const el = p[3].length > 1 ? p[3].map((e, j) => `<ellipse class="s${[1, 0, 2][j]}" cx="${cx + e[0]}" cy="${y + [2, -3, 3][j]}" rx="${e[1]}" ry="${f1(e[1] * .3)}"/>`).join("") : `<ellipse class="s3" cx="${cx}" cy="${y}" rx="${p[3][0][1]}" ry="4"/>`;
      return `<g data-i="(${p[0]}) ${p[1]}: ${p[2]}" data-c="${[1, 2, 3, 4, 1][i]}"><polygon class="z" points="${pts}"/>${el}${T(cx + W + K + 16, y + 4, `(${p[0]}) ${p[1]}`)}</g>`;
    }).join("");
    return FG(23, 760, 392, "Cinco planos, de cima para baixo: superfície de soluções, interseções, ampliação das interseções, convergência e solução final", guia + pl, "Clique em cada plano, de (a) a (e).", LEG("Figura", 23, "Exploração simultânea de alternativas", 123), " f23");
  };

  /* Figura 24 · Proposição de valor: estabelecer as soluções finais */
  const f24 = () => FG(24, 760, 236, "Variabilidade e previsibilidade ligadas ao produto assistivo e serviços associados pelos níveis e tipos de personalização", [
    ZN(24, 8, 712, 170, P3 + ": dois eixos. O processo segue um modelo de referência, que dá previsibilidade e permite a melhoria contínua. O produto mantém certo nível de padronização, para ganhar economia de escala.", { c: 4 }, T(380, 28, "Padronização do produto e do processo", "zl", "middle")),
    `<g data-i="Níveis e tipos de personalização: é o que liga a variabilidade à oferta. A estratégia recomendada é o projeto modular, apoiado em plataformas compartilhadas por uma família de produtos: parte dos elementos é padronizada e parte muda conforme o usuário." data-c="2" class="lac"><path class="hit" d="M238,92 H522"/><path class="lc fl fl2" d="M238,92 H522"/>${T(380, 112, "Níveis e tipos", "", "middle")}${T(380, 126, "de personalização", "", "middle")}</g>`,
    CX(44, 64, 192, 56, ["Variabilidade e", "previsibilidade"], "Variabilidade e previsibilidade: personalizar amplia a variedade e a adequação às pessoas com deficiência, mas encarece, porque impede a economia de escala. Padronizar parte do produto controla os custos de fabricação.", { c: 1 }),
    CX(524, 64, 192, 56, ["PA e serviços", "associados"], "PA e serviços associados: padronização e personalização são complementares na oferta. Do ponto de vista do usuário, uma oferta que mantém 6 de 10 partes inalteradas tem nível de personalização de 4 em 10.", { c: 3 }),
    `<path class="ln fl" d="M198,196 H562"/>`,
    CX(44, 170, 152, 52, ["Concepção", "da oferta"], "Concepção da oferta: a busca de soluções orientada ao valor, com alternativas em paralelo, resulta numa proposta de produto com certo nível de padronização.", { c: 1 }),
    CX(564, 170, 152, 52, ["Comunicação", "da oferta"], "Comunicação da oferta: as soluções finais chegam ao usuário como produto assistivo e serviços associados.", { c: 1 })
  ].join(""), "Clique numa caixa ou na ligação entre elas.", LEG("Figura", 24, "Proposição de valor: estabelecer as soluções finais", 127));

  /* Figura 25 · Grupos de produtos e personalização de uma oferta */
  const N25 = [["Estilo", "adapta o produto à personalidade do usuário, como gostos ou traços do seu grupo social."], ["Conforto", "adapta o produto às dimensões e às capacidades físicas e cognitivas do usuário."], ["Função", "mudanças técnicas que incorporam funções para necessidades específicas, como instalar um aplicativo num smartphone."]];
  const G25 = { x0: 624, cw: 28, y0: 138, rh: 46, ini: [4, 2, 5] };
  const f25 = () => {
    /* contornos traçados sobre a figura do livro (coordenadas da figura ampliada) e levados à escala do desenho */
    const Z = (x, y) => [f1(30 + x * .36), f1(2 + y * .36)];
    const curva = q => { const p = q.map(v => Z(v[0], v[1])), n = p.length; let d = `M${p[0][0]},${p[0][1]}`;
      for (let i = 0; i < n; i++) { const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n];
        d += `C${f1(b[0] + (c[0] - a[0]) / 6)},${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)},${f1(c[1] - (e[1] - b[1]) / 6)} ${c[0]},${c[1]}`; }
      return d + "Z"; };
    const sub = (l, n) => `${l}<tspan class="sb" dy="3">${n}</tspan>`;
    const vx = [495, 600, 703, 808].map(x => Z(x, 0)[0]), hy = [230, 335, 440, 545].map(y => Z(0, y)[1]);
    const gl = hy.map(y => `<line class="ln gr" x1="44" y1="${y}" x2="382" y2="${y}"/>`).join("") + vx.map(x => `<line class="ln gr" x1="${x}" y1="9" x2="${x}" y2="418"/>`).join("");
    const lab = ["1", "2", "n"].map((n, i) => T(54, f1((hy[i] + hy[i + 1]) / 2 + 4), sub("E", n), "rl nm")).join("") + ["1", "2", "n"].map((n, i) => T(f1((vx[i] + vx[i + 1]) / 2), 408, sub("F", n), "rl nm", "middle")).join("");
    const gr = (c, d, pts, tx, ty, l, k) => { const t = Z(tx, ty); return `<g data-i="${d}" data-c="${c}"><path class="z bl${k || ""}" d="${curva(pts)}"/>${TL(t[0], t[1], l, k ? "hd" : "")}</g>`; };
    const esq = [
      gr(4, "Produtos para o grande público: feitos para qualquer pessoa. Módulos projetados para eles podem ser aproveitados em produtos inclusivos.", [[215, 40], [340, 62], [480, 150], [590, 235], [642, 330], [615, 430], [540, 515], [420, 610], [320, 705], [240, 745], [185, 715], [165, 640], [148, 575], [100, 500], [58, 400], [60, 310], [105, 195], [160, 90]], 262, 392, ["Produtos", "para o grande", "público"]),
      gr(2, "Produtos universais: atendem também pessoas com deficiência, pelo design universal. Dividem funções e elementos com os produtos assistivos.", [[405, 470], [440, 390], [530, 295], [640, 205], [725, 175], [820, 205], [878, 320], [888, 440], [855, 535], [775, 590], [680, 600], [560, 575], [450, 535]], 778, 388, ["Produtos", "universais"]),
      gr(3, "Produtos de reabilitação: restabelecem capacidades por um tempo. Parte das funções e dos elementos coincide com os dos produtos assistivos.", [[457, 580], [480, 500], [570, 466], [700, 472], [850, 522], [985, 620], [1035, 705], [1000, 790], [900, 858], [760, 885], [640, 858], [540, 790], [478, 690]], 848, 668, ["Produtos de", "reabilitação"]),
      gr(4, "Produtos médicos: usados no diagnóstico e no tratamento. Também têm interseções com os produtos assistivos.", [[476, 890], [505, 780], [595, 716], [705, 732], [830, 812], [908, 935], [880, 1030], [785, 1075], [695, 1080], [580, 1050], [505, 985]], 768, 962, ["Produtos", "médicos"]),
      gr(1, "Produto assistivo: no centro, compartilha funções e elementos com os outros grupos. Plataformas ou módulos criados para pessoas com deficiência também podem encontrar lugar no público em geral, se entregarem funções úteis.", [[165, 655], [230, 560], [360, 472], [480, 430], [565, 448], [632, 540], [675, 640], [662, 740], [640, 820], [560, 882], [460, 930], [380, 965], [305, 938], [245, 840], [190, 745]], 345, 732, ["Produto", "assistivo"], " pa"),
      `<g data-i="Interseções entre os grupos: podem estar nas funções entregues ao usuário (F1, F2 … Fn) ou nos elementos constitutivos do produto (E1, E2 … En), na arquitetura ou na partilha de componentes. Compartilhar reduz variabilidade e custos; transferir leva boas soluções a outros públicos." data-c="1"><path class="z nu" d="${curva([[425, 565], [470, 530], [555, 522], [582, 560], [575, 622], [520, 642], [450, 667], [428, 625]])}"/></g>`
    ].join("");
    const { x0, cw, y0, rh, ini } = G25;
    const cel = N25.map((n, r) => Array.from({ length: 8 }, (_, c) => `<rect class="cel" data-r="${r}" data-n="${c + 1}" x="${x0 + c * cw}" y="${y0 + r * rh}" width="${cw}" height="${rh}" tabindex="0" role="button" aria-label="${n[0]}, nível ${c + 1}"/>`).join("")).join("");
    const nv = N25.map((n, r) => `<rect class="nv" data-r="${r}" x="${x0}" y="${y0 + r * rh}" width="${ini[r] * cw}" height="${rh}"/>`).join("");
    const grade = Array.from({ length: 9 }, (_, c) => `<line class="ln gr" x1="${x0 + c * cw}" y1="${y0}" x2="${x0 + c * cw}" y2="${y0 + 3 * rh + 6}"/>`).join("") + Array.from({ length: 4 }, (_, r) => `<line class="ln gr" x1="${x0}" y1="${y0 + r * rh}" x2="${x0 + 8 * cw}" y2="${y0 + r * rh}"/>`).join("");
    const kn = N25.map((n, r) => `<g class="kn" data-r="${r}" transform="translate(${x0 + ini[r] * cw},${y0 + r * rh + rh / 2})"><rect x="-10" y="-12" width="20" height="24" rx="2"/><path d="M-2.5,-4 L-6.5,0 L-2.5,4 Z M2.5,-4 L6.5,0 L2.5,4 Z"/></g>`).join("");
    const dir = nv + grade + cel + kn + N25.map((n, r) => T(x0 - 10, y0 + r * rh + rh / 2 + 4, n[0], "rl", "end")).join("") + Array.from({ length: 8 }, (_, c) => T(x0 + c * cw + cw / 2, y0 + 3 * rh + 20, c + 1, "lb", "middle")).join("") +
      TL(x0 + 4 * cw, y0 + 3 * rh + 50, ["Níveis de personalização", "ou padronização"], "lb") + `<text class="lb" text-anchor="middle" transform="translate(512,${y0 + 1.5 * rh}) rotate(-90)">Tipos de personalização</text>`;
    return FG(25, 860, 440, "À esquerda, os grupos de produtos e as suas interseções em funções e elementos constitutivos; à direita, a oferta composta por tipos e níveis de personalização", [
      gl, esq, lab, `<text class="lb" text-anchor="middle" transform="translate(20,${f1((hy[0] + hy[3]) / 2)}) rotate(-90)">Elementos constitutivos</text>`, T(f1((vx[0] + vx[3]) / 2), 434, "Funções", "lb", "middle"),
      `<path class="seta" d="M424,${y0 + 1.5 * rh - 8} h26 v-12 l22,20 l-22,20 v-12 h-26 z"/>`, dir
    ].join(""), "Clique num grupo de produtos. À direita, clique na grade para ajustar o nível de cada tipo de personalização.", LEG("Figura", 25, "Grupos de produtos e personalização de uma oferta", 128), " f25");
  };

  /* Figuras 26 e 27 · atividades de transição */
  const TR = [
    ["Documentação e comunicação dos resultados da etapa i", "cada etapa cria conhecimento para decisões fundamentadas. Para não se perder, ele é documentado e comunicado o quanto antes a quem pode ser afetado.", "Responsável: a equipe da etapa i."],
    ["Avaliação dos resultados da concepção e do desdobramento das atividades da etapa i", "valida as decisões tomadas ou adiadas, acha os problemas perto da origem e verifica se os princípios de concepção foram cumpridos.", "Responsável: a equipe da etapa i; a participação de quem atua nas etapas seguintes traz uma visão externa vantajosa."],
    ["Documentação das lições aprendidas durante a avaliação da etapa i", "melhora o processo para os próximos projetos e guarda as ideias alternativas que podem voltar a servir.", "Responsáveis: as pessoas que participaram da etapa i."],
    ["Estudo dos documentos relativos aos resultados da etapa i, incluindo os da avaliação", "a equipe seguinte se familiariza com o problema, com o conhecimento criado e com as decisões tomadas ou adiadas.", "Responsável: a equipe da etapa ii; a presença de quem fez a etapa i aprofunda o aprendizado."],
    ["Planejamento da etapa ii", "prevê as atividades, a relação entre elas, os recursos e o tempo, considerando os princípios de concepção e o nível de inovação e de complexidade do produto.", "Responsável: a equipe da etapa ii."]
  ];
  const f26 = () => {
    const cy = 122, e1 = [120, 366, 30, 62], e2 = [382, 640, 74, 112];
    const tz = e => `${e[0]},${cy - e[2]} ${e[1]},${cy - e[3]} ${e[1]},${cy + e[3]} ${e[0]},${cy + e[2]}`;
    const borda = (e, x) => cy + e[2] + (x - e[0]) / (e[1] - e[0]) * (e[3] - e[2]);
    let d = "", ph = 0;
    for (let x = 132; x <= 690; x += 2) {
      const em2 = x > 374, t = em2 ? Math.min(1, (x - 382) / 258) : (x - 120) / 246, A = em2 ? 26 + t * 52 : 10 + t * 34, per = em2 ? 62 : 38;
      ph += 2 / per * 2 * Math.PI;
      d += (d ? "L" : "M") + x + "," + f1(cy - Math.sin(ph) * A * (x > 640 ? Math.max(0, 1 - (x - 640) / 50) : 1));
    }
    const ln = (n, x, y1, y2, dx) => `<g data-i="${n} · ${TR[n - 1][0]}: ${TR[n - 1][1]}" data-c="${[1, 2, 3, 4, 1][n - 1]}" class="lac"><rect class="hit" x="${x - 9}" y="${f1(y1)}" width="18" height="${f1(y2 - y1)}"/><line class="lc" x1="${x}" y1="${f1(y1)}" x2="${x}" y2="${y2}"/>${T(x + dx, dx < 0 ? 222 : 268, n, "hd", dx < 0 ? "end" : "start")}</g>`;
    return FG(26, 760, 300, "Duas etapas em forma de funil, com a espiral de atividades, e as cinco atividades de transição na passagem entre elas", [
      `<g data-i="Etapa i: a etapa que termina. As atividades de transição ficam na interface entre as etapas e servem de marco: revisam o projeto e os resultados da concepção." data-c="2"><polygon class="z" points="${tz(e1)}"/>${T(206, cy - 40, "Etapa i", "hd", "middle")}</g>`,
      `<g data-i="Etapa ii: a etapa que começa. Na primeira etapa do processo só existe o planejamento, pois não há etapa anterior a documentar, avaliar e estudar." data-c="1"><polygon class="z" points="${tz(e2)}"/>${T(520, cy - 82, "Etapa ii", "hd", "middle")}</g>`,
      `<path class="ln esp" d="${d}"/>`,
      ln(1, 320, borda(e1, 320), 250, -6), ln(2, 350, borda(e1, 350), 250, -6), ln(3, 390, borda(e2, 390), 250, -6),
      ln(4, 335, 236, 292, 6), ln(5, 370, 236, 292, 6)
    ].join(""), "Clique numa das cinco linhas ou numa etapa.", LEG("Figura", 26, "Atividades de transição entre as etapas do projeto", 131), " f26");
  };
  const f27 = () => {
    const A = (n, x, y, l) => CX(x, y, 200, 64, l, `${n} · ${TR[n - 1][0]}: ${TR[n - 1][1]} ${TR[n - 1][2]}`, { c: [1, 2, 3, 4, 1][n - 1] }).replace(/text-anchor="middle"/g, 'text-anchor="start"').replace(/<text x="[\d.]+"/g, `<text x="${x + 14}"`);
    return FG(27, 760, 372, "As cinco atividades de transição dentro dos quadros das equipes responsáveis pelas etapas i e ii, que se sobrepõem", [
      ZN(20, 10, 462, 266, "Equipe responsável pela etapa i: conduz as atividades 1, 2 e 3 e contribui na 4.", { c: 2 }, T(32, 30, "Equipe responsável pela etapa i", "zl"), "sl"),
      ZN(240, 112, 500, 250, "Equipe responsável pela etapa ii: conduz as atividades 4 e 5 e contribui na 2. As interseções entre as equipes, nas atividades 2, 3 e 4, mostram a importância da troca de informações entre elas.", { c: 1 }, T(728, 350, "Equipe responsável pela etapa ii", "zl", "end"), "sl"),
      `<path class="ln fl" d="M232,192 H258 M360,126 V158 M360,226 V260 M462,294 H508"/>`,
      A(3, 260, 60, ["3 · Documentação das", "lições aprendidas na", "avaliação da etapa i"]),
      A(1, 30, 160, ["1 · Documentação e", "comunicação dos", "resultados da etapa i"]),
      A(2, 260, 160, ["2 · Avaliação", "dos resultados de", "concepção da etapa i"]),
      A(4, 260, 262, ["4 · Estudo", "dos documentos", "resultantes da etapa i"]),
      A(5, 510, 262, ["5 · Planejar a etapa ii"])
    ].join(""), "Clique numa atividade ou no quadro de uma equipe.", LEG("Figura", 27, "As atividades de transição e equipe de concepção", 133));
  };


  /* Figura 39 · Funções técnicas e de interação: as PCD e os PA */
  const f39 = () => {
    const FA = "Funções adicionais: apoiam a transformação, com o fornecimento de energia, o controle e o ajuste, a interface de comunicação e os elementos de manipulação. Estão muito ligadas à interação com o usuário e ao que entra no PA vindo de fora.";
    const rot = (x, y, w, l, d, c, o = {}, a = "start") => `<g data-i="${d}" data-c="${c}"${o.k ? ` data-k="${o.k}"` : ""}${o.lk ? ` data-lk="${o.lk}"` : ""}><rect class="zona" x="${a === "start" ? x - 6 : a === "end" ? x - w + 6 : x - w / 2}" y="${y - l.length * 7 - 5}" width="${w}" height="${l.length * 14 + 10}" rx="2"/>${TL(x, y, l, o.cl || "", a)}</g>`;
    return FG(39, 760, 334, "À esquerda, as capacidades sensoriais, cognitivas e motoras da pessoa; à direita, os dispositivos de informação e de controle e os mecanismos internos do produto, com as funções técnicas e estéticas", [
      `<rect class="pa39" x="352" y="52" width="376" height="218"/>`,
      ZN(70, 52, 432, 218, "Ergonomia física e cognitiva: as funções ergonômicas melhoram o uso do produto em termos fisiológicos, na parte corporal (sensorial e motora) e na cognitiva. Cobrem as capacidades da pessoa e os dispositivos de informação e de controle.", { c: 2 }, T(82, 260, "Ergonomia física e cognitiva", "zl")),
      `<g data-i="Interface PCD – PA: a fronteira onde a pessoa e o produto se encontram, pelos dispositivos de informação e de controle." data-c="1" class="lac"><path class="hit" d="M352,38 V298"/><line class="lc tr" x1="352" y1="38" x2="352" y2="298"/><rect class="zona" x="296" y="2" width="112" height="34" rx="2"/>${TL(352, 19, ["Interface", "PCD – PA"], "hd")}</g>`,
      `<path class="ln fl fl2" d="M140,137 V98 H212 M140,185 V224 H212 M328,98 H376 M328,224 H376 M492,98 H560 V137 M492,224 H560 V185"/>`,
      `<path class="ln fl" d="M610,38 V137"/>`,
      CX(214, 76, 112, 44, ["Capacidades", "sensoriais"], "Capacidades sensoriais: o que a pessoa consegue perceber. Os dispositivos de informação são muito sensíveis a elas e às capacidades cognitivas.", { c: 2, k: "cs", lk: "di" }),
      CX(84, 139, 112, 44, ["Capacidades", "cognitivas"], "Capacidades cognitivas: a capacidade mental e o processamento da informação. Ligam o que a pessoa percebe ao que ela faz.", { c: 2, k: "cc", lk: "di cs cm" }),
      CX(214, 202, 112, 44, ["Capacidades", "motoras"], "Capacidades motoras: o que a pessoa consegue acionar. O controle do PA tem mais proximidade com elas.", { c: 2, k: "cm", lk: "dc" }),
      CX(378, 76, 112, 44, ["Dispositivos", "de informação"], "Dispositivos de informação: apresentam ao usuário as reações dos mecanismos internos. São funções adicionais, e a sua eficácia depende das capacidades sensoriais e cognitivas da pessoa.", { c: 4, k: "di", lk: "cs cc fa1 fa2" }),
      CX(378, 202, 112, 44, ["Dispositivos", "de controle"], "Dispositivos de controle: por eles o usuário comanda os mecanismos internos. São funções adicionais, mais próximas das capacidades motoras.", { c: 4, k: "dc", lk: "cm fa3 fa1" }),
      CX(524, 139, 112, 44, ["Mecanismos", "internos"], "Mecanismos internos: num produto hipotético, são comandados pelos dispositivos de controle, e as suas reações chegam ao usuário pelos dispositivos de informação.", { c: 3, k: "mi", lk: "di dc ft" }),
      rot(610, 19, 96, ["Funções", "adicionais"], FA, 4, { k: "fa1", lk: "fa2 fa3 di dc" }, "middle"),
      rot(504, 73, 84, ["Funções", "adicionais"], FA, 4, { k: "fa2", lk: "fa1 fa3 di dc" }),
      rot(504, 249, 84, ["Funções", "adicionais"], FA, 4, { k: "fa3", lk: "fa1 fa2 di dc" }),
      rot(646, 161, 70, ["Funções", "de transf."], "Funções de transformação: as razões que provocaram o projeto, as funções entregues pelo PA. Podem ser transformações feitas sobre o usuário, ou de energia e de informação, feitas pelo próprio produto.", 3, { k: "ft", lk: "mi" }),
      rot(720, 249, 96, ["Funções", "estruturais"], "Funções estruturais: garantem a estabilidade e a robustez do PA e abrigam as outras funções, como um chassi, uma moldura ou uma caixa. A estrutura influencia a interação, pela estética e pela adaptação ergonômica dos elementos de informação e controle.", 1, { k: "fe" }, "end"),
      rot(720, 285, 130, ["Funções estéticas"], "Funções estéticas: ligadas às características artísticas do PA, à beleza e à harmonia. A estrutura tem forte influência sobre elas.", 1, { cl: "zl" }, "end"),
      `<path class="ln fl fl2" d="M72,316 H350 M354,316 H726"/><path class="ln" d="M70,306 V326 M352,306 V326 M728,306 V326"/><rect class="bgf" x="190" y="307" width="42" height="18"/><rect class="bgf" x="522" y="307" width="36" height="18"/>${T(211, 320, "PCD", "hd", "middle")}${T(540, 320, "PA", "hd", "middle")}`
    ].join(""), "Clique numa caixa, num tipo de função ou na interface.", LEG("Figura", 39, "Funções técnicas e de interação: as PCD e os PA", 155), " f39");
  };

  /* Figura 42 · Interação entre os diferentes sistemas do PA */
  const sbx = (l, t) => `${l}<tspan class="sb" dy="3">${t}</tspan>`;
  const f42 = () => {
    const NC = { a: 1, b: 2, c: 3, d: 4 };
    const cen = p => [f1(p.reduce((a, v) => a + v[0], 0) / p.length), f1(p.reduce((a, v) => a + v[1], 0) / p.length)];
    const cel = (pre, sis, k, pts) => {
      const s = k.length === 1, c = cen(pts), n = sis.length, ou = sis.filter(o => o !== k[0]);
      const d = s ? `Sistema S${k}, numa estrutura com ${n === 4 ? "quatro" : "três"} sistemas: tem uma casa de interação com cada um dos outros (${ou.map(o => "I" + k + o).join(", ")}).`
        : `I${k}: interação entre os sistemas S${k[0]} e S${k[1]}, anotada do lado de S${k[0]}. É nesta casa que entram as funções técnicas e de interação que ligam os dois. A casa I${k[1]}${k[0]} fica do lado de S${k[1]}.`;
      const lk = s ? ou.map(o => pre + k + o).join(" ") : `${pre}${k[0]} ${pre}${k[1]} ${pre}${k[1]}${k[0]}`;
      return `<g data-i="${d}" data-c="${NC[k[0]]}" data-k="${pre}${k}" data-lk="${lk}"><polygon class="z ${s ? "sis" : "itr"}" points="${pts.map(v => v.join(",")).join(" ")}"/><text class="nm${s ? " hd" : ""}" x="${c[0]}" y="${c[1] + 4}" text-anchor="middle">${sbx(s ? "S" : "I", k)}</text></g>`;
    };
    /* (a) quatro sistemas: quadrado */
    const x0 = 60, y0 = 16, L = 280, q = L / 4, TLc = [x0, y0], TR = [x0 + L, y0], BR = [x0 + L, y0 + L], BL = [x0, y0 + L];
    const Tm = [x0 + L / 2, y0], Rm = [x0 + L, y0 + L / 2], Bm = [x0 + L / 2, y0 + L], Lm = [x0, y0 + L / 2], C = [x0 + L / 2, y0 + L / 2];
    const iTL = [x0 + q, y0 + q], iTR = [x0 + 3 * q, y0 + q], iBR = [x0 + 3 * q, y0 + 3 * q], iBL = [x0 + q, y0 + 3 * q], S4 = ["a", "b", "c", "d"];
    const A = [["a", [Tm, iTR, iTL]], ["b", [Rm, iBR, iTR]], ["c", [Bm, iBL, iBR]], ["d", [Lm, iTL, iBL]],
      ["ad", [TLc, Tm, iTL]], ["da", [TLc, iTL, Lm]], ["ab", [Tm, TR, iTR]], ["ba", [TR, Rm, iTR]], ["bc", [Rm, BR, iBR]], ["cb", [BR, Bm, iBR]], ["cd", [Bm, BL, iBL]], ["dc", [BL, Lm, iBL]],
      ["ac", [iTL, iTR, C]], ["bd", [iTR, iBR, C]], ["ca", [iBR, iBL, C]], ["db", [iBL, iTL, C]]].map(v => cel("q", S4, v[0], v[1])).join("");
    /* (b) três sistemas: triângulo dividido em quatro faixas */
    const ax = 580, ay = 26, s = 76, h = 66, P = (r, j) => [f1(ax + (j - r / 2) * s), f1(ay + r * h)], up = (r, j) => [P(r - 1, j), P(r, j + 1), P(r, j)], S3 = ["a", "b", "c"];
    const B = `<polygon class="ln" points="${[P(0, 0), P(4, 4), P(4, 0)].map(v => v.join(",")).join(" ")}"/>` +
      [["a", up(1, 0)], ["ab", up(2, 0)], ["ac", up(2, 1)], ["ba", up(3, 0)], ["ca", up(3, 2)], ["b", up(4, 0)], ["bc", up(4, 1)], ["cb", up(4, 2)], ["c", up(4, 3)]].map(v => cel("t", S3, v[0], v[1])).join("");
    return FG(42, 760, 348, "Duas formas de organizar as interações entre os sistemas de um produto: um quadrado para quatro sistemas e um triângulo para três", A + B +
      TL(x0 + L / 2, y0 + L + 30, ["(a) Interações entre sistemas para", "uma estrutura com quatro sistemas"], "lb") + TL(ax, ay + 4 * h + 30, ["(b) Interações entre sistemas para", "uma estrutura com três sistemas"], "lb"),
      "Clique num sistema (S) ou numa interação (I).", LEG("Figura", 42, "Interação entre os diferentes sistemas do PA", 161), " f42");
  };

  /* peças de um quarto de círculo com encaixes (Figuras 34 e 44) */
  const des = (tp, sg, R) => { const m = R / 2, w = R * .16, t = R * .13 * sg; return { q: [[m - w, 0], [m - w, t], [m + w, t], [m + w, 0]], t: [[m - w, 0], [m, t], [m + w, 0]], d: [[m - w * .55, 0], [m - w, t], [m + w, t], [m + w * .55, 0]], 2: [[m - w * 1.6, 0], [m - w * 1.6, t], [m - w * .5, t], [m - w * .5, 0], [m + w * .5, 0], [m + w * .5, t], [m + w * 1.6, t], [m + w * 1.6, 0]] }[tp]; };
  /* peça de um quarto de círculo, com o canto no ponto (0,0) e o corpo para cima e para a esquerda; h e v: encaixes das duas arestas retas */
  const peca = (R, h, v) => `M0,0` + des(h[0], h[1], R).map(p => `L${f1(-p[0])},${f1(p[1])}`).join("") + `L${-R},0A${R},${R} 0 0 1 0,${-R}` + des(v[0], v[1], R).reverse().map(p => `L${f1(p[1])},${f1(-p[0])}`).join("") + "Z";
  const pilha = (x, y, sx, sy, d, cor, n, cl) => `<g transform="translate(${x},${y}) scale(${sx},${sy})" style="--pc:var(--a${cor})">` + Array.from({ length: n }, (_, i) => `<path class="pc${cl || ""}" d="${d}" transform="translate(${-(n - 1 - i) * 5},${-(n - 1 - i) * 5})"/>`).join("") + "</g>";

  /* Figura 44 · Espectro da modularidade dos PA */
  const f44 = () => {
    const Q = [["a", -1, -1, 1], ["c", 1, -1, 3], ["b", -1, 1, 2], ["d", 1, 1, 4]];
    const cx1 = 220, cx2 = 640, cy = 184, R1 = 76, R2 = 42;
    const EC = { a: [["t", -1], ["q", 1]], c: [["d", 1], ["q", -1]], b: [["t", 1], ["2", -1]], d: [["d", -1], ["2", 1]] };
    const EA = { a: [["q", -1], ["q", 1]], c: [["q", 1], ["q", -1]], b: [["q", 1], ["q", -1]], d: [["q", -1], ["q", 1]] };
    const comb = Q.map(([k, sx, sy, c]) => pilha(cx1 + sx * 7, cy + sy * 7, -sx, -sy, peca(R1, EC[k][0], EC[k][1]), c, 3) +
      T(cx1 + sx * (R1 + 34), cy + sy * 34 + 4, sbx("S", k), "nm hd", "middle") + TL(cx1 + sx * 16, cy + sy * (R1 + 46), ["Componentes", "do tipo " + k], "", sx < 0 ? "end" : "start")).join("");
    const arb = Q.map(([k, sx, sy, c]) => pilha(cx2 + sx * 4, cy + sy * 4, -sx, -sy, peca(R2, EA[k][0], EA[k][1]), c, 1, " vz") + pilha(cx2 + sx * 76, cy + sy * 76, -sx, -sy, peca(R2, EA[k][0], EA[k][1]), c, 3) +
      T(cx2 + sx * (R2 + 28), cy + sy * 16 + 4, sbx("S", k), "nm hd", "middle") + TL(cx2 + sx * 92, cy + sy * 152, ["Preferência para", "componentes do tipo " + k], "", "middle")).join("");
    const cruz = (x, r) => `<path class="ln gd" d="M${x - r},${cy} H${x + r} M${x},${cy - r} V${cy + r}"/>`;
    return FG(44, 860, 412, "Um eixo com dois extremos: a modularidade combinatória, com interfaces diferentes entre cada par de sistemas, e a modularidade arborescente, com lugares que aceitam componentes de vários tipos", [
      ZN(20, 8, 400, 340, "Modularidade combinatória: o produto é pensado de forma flexível para acomodar componentes diferentes, sem ter um corpo básico. As interfaces entre cada par de sistemas são diferentes: cada sistema recebe os componentes do seu tipo.", { c: 1 }, cruz(cx1, 118) + comb, "sm"),
      ZN(440, 8, 400, 340, "Modularidade arborescente: os sistemas são ainda mais flexíveis, porque têm lugares que podem ser preenchidos com componentes de um tipo preferido, mas não exclusivo. Para isso, as interfaces entre os pares de sistemas devem ser as mesmas, sempre que for tecnicamente possível.", { c: 3 }, cruz(cx2, 70) + arb, "sm"),
      `<g data-i="Espectro: os dois desenhos são os casos extremos. Entre eles há possibilidades intermediárias, que aumentam a variedade de PA de forma controlada." data-c="2" class="lac"><path class="hit" d="M${cx1},372 H${cx2}"/><path class="lc" d="M${cx1},372 H${cx2} M${cx1 + 115},366 V378 M${cx1 + 230},366 V378 M${cx1 + 345},366 V378"/><rect class="pt8" x="${cx1 - 4}" y="368" width="8" height="8"/><rect class="pt8" x="${cx2 - 4}" y="368" width="8" height="8"/></g>`,
      T(cx1, 398, "Modularidade combinatória", "hd", "middle"), T(cx2, 398, "Modularidade arborescente", "hd", "middle")
    ].join(""), "Clique num dos extremos ou no eixo entre eles.", LEG("Figura", 44, "Espectro da modularidade dos PA", 165), " f44");
  };

  /* Figura 47 · Decisão acerca dos detalhes dos componentes do PA */
  const f47 = () => {
    const x0 = 250, y0 = 44, w = 190, h = 112;
    const qd = (i, j, c, d) => `<g data-i="${d}" data-c="${c}"><rect class="zona sl" x="${x0 + i * w}" y="${y0 + j * h}" width="${w}" height="${h}"/></g>`;
    return FG(47, 760, 290, "Quadro com duas colunas, compra e fabricação, e duas linhas, reutilização e projeto; os componentes do produto se espalham pelos quatro quadrantes", [
      `<path class="bl47" d="M${x0 + w},${y0 + 6} C${x0 + w + 56},${y0 + 10} ${x0 + w + 106},${y0 + 62} ${x0 + w + 110},${y0 + h + 2} C${x0 + w + 108},${y0 + h + 58} ${x0 + w + 62},${y0 + 2 * h - 12} ${x0 + w + 4},${y0 + 2 * h - 8} C${x0 + w - 60},${y0 + 2 * h - 10} ${x0 + w - 112},${y0 + h + 60} ${x0 + w - 112},${y0 + h} C${x0 + w - 110},${y0 + 60} ${x0 + w - 60},${y0 + 8} ${x0 + w},${y0 + 6}Z"/>`,
      qd(0, 0, 4, "Compra e reutilização: componente que já foi experimentado e está num catálogo. Os fornecedores de componentes comuns são escolhidos pela qualidade e confiabilidade das peças, pelos prazos e pelos preços."),
      qd(1, 0, 2, "Fabricação e reutilização: componente que a empresa fabrica e já experimentou. Vale comparar o benefício de reutilizá-lo com o de uma atualização tecnológica ou estética."),
      qd(0, 1, 3, "Compra e projeto: componente novo vindo de fora. Quando ele é central para o produto, é o fornecedor, tratado como parceiro, que costuma fazer o projeto detalhado."),
      qd(1, 1, 1, "Fabricação e projeto: é aqui, no lado inferior direito, que se concentra o projeto detalhado das peças do PA, seguindo a experiência da empresa e da rede de fornecedores."),
      `<path class="ln" pointer-events="none" d="M${x0 + w},${y0} V${y0 + 2 * h} M${x0},${y0 + h} H${x0 + 2 * w}"/>`,
      T(x0 + w / 2, y0 - 12, "Compra", "hd", "middle"), T(x0 + w * 1.5, y0 - 12, "Fabricação", "hd", "middle"), T(x0 - 14, y0 + h / 2 + 4, "Reutilização", "hd", "end"), T(x0 - 14, y0 + h * 1.5 + 4, "Projeto", "hd", "end")
    ].join(""), "A mancha representa os componentes do PA, espalhados pelos quatro quadrantes. Clique num quadrante.", LEG("Figura", 47, "Decisão acerca dos detalhes dos componentes do PA", 170), " f47");
  };

  /* Figura 49 · Níveis hierárquicos dos sistemas */
  const f49 = () => {
    const ci = (x, y, r, c) => `<circle class="n${c}" cx="${x}" cy="${y}" r="${r}"/>`, y = 112, pc = (x, yy) => ci(x, yy, 7, 0);
    const sub = (x, yy, r) => ci(x, yy, r, 1) + pc(x - r * .28, yy - r * .34) + pc(x + r * .3, yy + r * .36);
    const mod = (x, yy, r) => ci(x, yy, r, 2) + sub(x + r * .22, yy + r * .12, r * .6) + pc(x - r * .58, yy - r * .34) + pc(x - r * .5, yy + r * .46);
    const col = (i, x0, x1, t, d, des) => `<g data-i="${d}" data-c="${i + 1}"><rect class="zona" x="${x0}" y="14" width="${x1 - x0}" height="184"/>${T((x0 + x1) / 2, 34, t, "hd", "middle")}${des}</g>`;
    return FG(49, 760, 206, "Quatro níveis, da esquerda para a direita: peças, submontagens, módulos e produto assistivo, cada um contendo os anteriores", [
      col(0, 30, 170, "Peças", "Peças: as unidades indivisíveis que compõem os sistemas de um PA. Podem ser fixadas a subconjuntos, a módulos ou diretamente ao dispositivo.", pc(100, y)),
      col(1, 170, 340, "Submontagens", "Submontagens (subconjuntos): reúnem peças diferentes, mas não entregam uma função. Servem à montagem, porque grupos de peças sempre montados juntos podem ser planejados e montados antes, e servem como unidade de pedido a um fornecedor.", sub(255, y, 30)),
      col(2, 340, 520, "Módulos", "Módulos: sistemas responsáveis pela entrega de uma função do produto, em geral não compartilhada com outras partes. São feitos de subconjuntos e de peças individuais.", mod(430, y, 46)),
      col(3, 520, 730, "PA", "PA (dispositivo): o produto oferecido pela empresa. É composto de sistemas, que podem ser módulos, subconjuntos e peças. Uma peça pode entrar no PA pelo nível da submontagem, do módulo ou da estrutura do produto final.", ci(625, y, 70, 3) + mod(600, y - 14, 38) + sub(662, y - 20, 22) + sub(640, y + 40, 20) + pc(590, y + 44) + pc(672, y + 16) + pc(618, y - 58) + pc(668, y - 50)),
      `<path class="ln gd" d="M30,14 V198 M170,14 V198 M340,14 V198 M520,14 V198 M730,14 V198"/>`
    ].join(""), "Clique num nível.", LEG("Figura", 49, "Níveis hierárquicos dos sistemas", 173), " f49");
  };

  /* Figura 56 · A embalagem e enriquecimento da oferta de PA */
  const NV8 = [["Projeto", "o produto é projetado para o cliente."], ["Fabricação", "produtos feitos sob encomenda a partir de modelos básicos predefinidos."], ["Montagem", "componentes modulares são combinados em configurações diferentes, conforme o pedido."], ["Personalização adicional", "ajustes feitos no ponto de entrega."], ["Serviços adicionais", "serviços oferecidos no ponto de entrega do produto."], ["Embalagem e distribuição", "o mesmo produto em tamanhos ou embalagens diferentes, conforme o mercado."], ["Uso", "o produto se adapta a funções e situações diferentes enquanto é usado."], ["Padronização", "o mesmo produto para todos."]];
  const f56 = () => {
    const X = [70, 206, 342, 478, 614], w = 116, yb = 164, h = 40;
    const cad = [["Fornecedor", "Fornecedor: entrega peças, submontagens ou módulos. Nenhum nível de personalização nasce aqui.", ""], ["Fabricante", "Fabricante: onde acontece a personalização por projeto e por fabricação.", "n0 n1"], ["Montador", "Montador: onde componentes modulares são combinados conforme o pedido. O processo de embalagem pode começar aqui.", "n2 pe"], ["Distribuidor", "Distribuidor: pode ser só um armazém intermediário, mas também o lugar onde os pedidos ganham embalagens personalizadas ou um serviço adicional. Em alguns casos, até a montagem do PA é feita aqui.", "n3 n4 n5 pe"], ["PCD", "PCD: quem recebe a oferta. A personalização no uso acontece com ela; no produto padronizado, não há personalização.", "n6 n7"]];
    const on = [1, 1, 2, 3, 3, 3, 4, 4], NL = [["Projeto"], ["Fabricação"], ["Montagem"], ["Personalização", "adicional"], ["Serviços", "adicionais"], ["Embalagem e", "distribuição"], ["Uso"], ["Padronização"]], pos = {};
    [1, 2, 3, 4].forEach(c => { let y = yb - 24; NL.map((n, i) => i).filter(i => on[i] === c).reverse().forEach(i => { const n = NL[i].length; pos[i] = y - (n - 1) * 14; y -= n * 14 + 9; }); });
    const niv = NV8.map((n, i) => { const x = X[on[i]], y = pos[i], l = NL[i];
      return `<g data-i="Nível ${i + 1} · ${n[0]}: ${n[1]}" data-c="${on[i]}" data-k="n${i}" data-lk="c${on[i]}"><rect class="zona" x="${x - 6}" y="${y - 14}" width="${w + 12}" height="${l.length * 14 + 7}" rx="2"/>${l.map((t, q) => T(x, y + q * 14, t)).join("")}</g>`; }).join("");
    const cx = cad.map((c, i) => CX(X[i], yb, w, h, [c[0]], c[1], { c: i ? i : 1, k: "c" + i, lk: c[2] })).join("");
    return FG(56, 760, 276, "Cadeia de suprimentos, do fornecedor à pessoa com deficiência, com os oito níveis de personalização sobre o elo em que cada um acontece e o processo de embalagem entre o montador e o distribuidor", [
      `<line class="ln" x1="56" y1="${yb - 12}" x2="744" y2="${yb - 12}"/>`,
      `<text class="lb" text-anchor="middle" transform="translate(24,${yb - 70}) rotate(-90)">Níveis de</text><text class="lb" text-anchor="middle" transform="translate(38,${yb - 70}) rotate(-90)">personalização</text>`,
      `<text class="lb" text-anchor="middle" transform="translate(24,${yb + 30}) rotate(-90)">Cadeia de</text><text class="lb" text-anchor="middle" transform="translate(38,${yb + 30}) rotate(-90)">suprimentos</text>`,
      `<path class="ln fl" d="M${X[0] + w + 2},${yb + h / 2} H${X[1] - 2} M${X[1] + w + 2},${yb + h / 2} H${X[2] - 2} M${X[2] + w + 2},${yb + h / 2} H${X[3] - 2} M${X[3] + w + 2},${yb + h / 2} H${X[4] - 2}"/>`,
      niv, cx,
      `<g data-i="Processo de embalagem: fica entre a montagem e a distribuição. Escolher onde ele acontece é uma forma de enriquecer a oferta para a PCD, sobretudo nos distribuidores." data-c="2" data-k="pe" data-lk="c2 c3" class="lac"><path class="hit" d="M${X[2]},${yb + h + 18} H${X[3] + w}"/><path class="lc" d="M${X[2]},${yb + h + 8} V${yb + h + 18} H${X[3] + w} V${yb + h + 8} M${(X[2] + X[3] + w) / 2},${yb + h + 18} V${yb + h + 28}"/>${T((X[2] + X[3] + w) / 2, yb + h + 46, "Processo de embalagem", "hd", "middle")}</g>`
    ].join(""), "Clique num elo da cadeia, num nível de personalização ou no processo de embalagem.", LEG("Figura", 56, "A embalagem e enriquecimento da oferta de PA", 184), " f56");
  };

  return { 19: f19, 20: f20, 21: f21, 22: f22, 23: f23, 24: f24, 25: f25, 26: f26, 27: f27, 39: f39, 42: f42, 44: f44, 47: f47, 49: f49, 56: f56, N25, G25, NV8, _: { T, TL, CX, ZN, FG, f1, sbx, peca, pilha, AT } };
})();
const FIG = n => FIGS[n]();

/* interações próprias de algumas figuras (chamado por site.js depois de montar as aulas) */
function FIG_INIT(root) {
  root.querySelectorAll('[data-fg="25"]').forEach(bx => {
    const { x0, cw, y0, rh, ini } = FIGS.G25, N = FIGS.N25, nv = ini.slice(), out = bx.querySelector(".ar-out");
    const set = (r, n, fala) => {
      nv[r] = n;
      bx.querySelector(`.nv[data-r="${r}"]`).setAttribute("width", n * cw);
      bx.querySelector(`.kn[data-r="${r}"]`).setAttribute("transform", `translate(${x0 + n * cw},${y0 + r * rh + rh / 2})`);
      bx.querySelectorAll(".cel").forEach(c => c.classList.toggle("on", +c.dataset.r === r && +c.dataset.n === n));
      if (!fala || !out) return;
      bx.querySelectorAll("g[data-i].on").forEach(g => g.classList.remove("on"));
      const nm = i => `nível ${nv[i]} (${FIGS.NV8[nv[i] - 1][0].toLowerCase()})`;
      out.textContent = `${N[r][0]}: ${N[r][1]} Nesta oferta: estilo no ${nm(0)}, conforto no ${nm(1)} e função no ${nm(2)}.`;
      out.style.setProperty("--ic", "color-mix(in srgb,var(--a1) 45%,transparent)"); out.classList.add("tem", "vn");
    };
    bx.querySelectorAll(".cel").forEach(c => {
      const go = () => set(+c.dataset.r, +c.dataset.n, true);
      c.addEventListener("click", go);
      c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    bx.querySelectorAll("g[data-i]").forEach(g => g.addEventListener("click", () => bx.querySelectorAll(".cel.on").forEach(c => c.classList.remove("on"))));
  });
  if (FIGS.init2) FIGS.init2(root);
}
