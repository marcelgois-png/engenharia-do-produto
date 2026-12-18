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
    const lab = ["1", "2", "n"].map((n, i) => T(54, f1((hy[i] + hy[i + 1]) / 2 + 4), sub("E", n), "rl")).join("") + ["1", "2", "n"].map((n, i) => T(f1((vx[i] + vx[i + 1]) / 2), 408, sub("F", n), "rl", "middle")).join("");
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

  return { 19: f19, 20: f20, 21: f21, 22: f22, 23: f23, 24: f24, 25: f25, 26: f26, 27: f27, N25, G25 };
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
      out.textContent = `${N[r][0]}: ${N[r][1]} Nesta oferta: estilo no nível ${nv[0]}, conforto no nível ${nv[1]} e função no nível ${nv[2]}, de 8.`;
      out.style.setProperty("--ic", "color-mix(in srgb,var(--a1) 45%,transparent)"); out.classList.add("tem", "vn");
    };
    bx.querySelectorAll(".cel").forEach(c => {
      const go = () => set(+c.dataset.r, +c.dataset.n, true);
      c.addEventListener("click", go);
      c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    bx.querySelectorAll("g[data-i]").forEach(g => g.addEventListener("click", () => bx.querySelectorAll(".cel.on").forEach(c => c.classList.remove("on"))));
  });
}
