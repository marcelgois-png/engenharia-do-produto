/* Figuras do livro "Concepção de Produtos Assistivos" redesenhadas, segunda parte:
   3, 9, 12 (aulas 01 e 03), 14 a 17 (aula 05), 30, 31, 34 (aulas 06 a 08) e 54 (aula 14).
   Estende FIGS (js/figuras.js) e usa as mesmas ajudas. Carrega depois de figuras.js. */
(() => {
  const { T, TL, CX, ZN, FG, f1, sbx, peca, pilha, AT } = FIGS._;
  const G = (d, o, body, extra = "") => `<g data-i="${d}"${AT(o || {})}${extra}>${body}</g>`;
  const HIT = (x, y, w, h) => `<rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const VT = (x, y, s, c) => `<text${c ? ` class="${c}"` : ""} transform="translate(${x},${y}) rotate(-90)" text-anchor="middle">${s}</text>`;
  /* índice em minúscula dentro de um rótulo em maiúsculas: "Família i1", "Sistema a" */
  const nm = s => `<tspan class="nm">${s}</tspan>`;
  const ix = (l, s) => `${l}${nm("i")}<tspan class="sb nm" dy="3">${s}</tspan>`;
  /* curva fechada suave que passa pelos pontos dados */
  const curva = p => {
    const n = p.length; let d = `M${f1(p[0][0])},${f1(p[0][1])}`;
    for (let i = 0; i < n; i++) {
      const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n];
      d += `C${f1(b[0] + (c[0] - a[0]) / 6)},${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)},${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])},${f1(c[1])}`;
    }
    return d + "Z";
  };

  /* Figura 3 · PA e Equipamentos de Reabilitação */
  const f3 = () => {
    const x0 = 255, y0 = 62, L = 250, x1 = x0 + L, y1 = y0 + L, cx = x0 + L / 2, cy = y0 + L / 2;
    const rt = (k, x, y, l, a) => `<g data-k="${k}">${TL(x, y, l, "", a)}</g>`;
    const eixo = (d, ln, hit, a, b) => G(d, { c: 2 }, `<path class="hit" d="${ln}"/>${hit}<path class="lc fl fl2" d="${ln}"/>${a}${b}`);
    return FG(3, 760, 384, "Um quadrado dividido pela diagonal: produto assistivo embaixo, à esquerda, e equipamento de reabilitação em cima, à direita, com quatro eixos de comparação em volta", [
      G("Produto assistivo, para o reforço ou a melhoria de capacidades (lado inferior esquerdo): ênfase na aceitação social, propriedade do usuário, perda permanente de capacidade e uso a longo prazo por cada usuário.", { c: 1, lk: "as pu pp ul" },
        `<polygon class="z t1" points="${x0},${y0} ${x0},${y1} ${x1},${y1}"/>` + T(x0 + 12, y1 - 44, "Produto assistivo", "hd") + T(x0 + 12, y1 - 28, "para o reforço", "lb") + T(x0 + 12, y1 - 14, "de capacidades", "lb")),
      G("Equipamento de reabilitação, para o restabelecimento de capacidades (lado superior direito): ênfase na aceitação funcional, propriedade do profissional de saúde, perda recuperável de capacidade e uso a curto prazo por cada usuário.", { c: 3, lk: "af ps pr uc" },
        `<polygon class="z t2" points="${x0},${y0} ${x1},${y0} ${x1},${y1}"/>` + T(x1 - 12, y0 + 22, "Equipamento de", "hd", "end") + T(x1 - 12, y0 + 37, "reabilitação", "hd", "end") + T(x1 - 12, y0 + 54, "para restabelecimento", "lb", "end") + T(x1 - 12, y0 + 68, "de capacidades", "lb", "end")),
      `<path class="ln fl fl2 d3" d="M${cx - 19},${cy + 19} L${cx + 19},${cy - 19}"/>`,
      eixo("Aceitação do produto: a ênfase vai da aceitação social, do lado do produto assistivo, à aceitação funcional, do lado do equipamento de reabilitação.",
        `M${x0 + 2},44 H${x1 - 2}`, HIT(x0 - 30, 2, L + 60, 36), rt("as", x0 + 42, 19, ["Ênfase na", "aceitação social"]), rt("af", x1 - 42, 19, ["Ênfase na", "aceitação funcional"])),
      eixo("Duração da perda de capacidade: permanente, do lado do produto assistivo; recuperável, do lado do equipamento de reabilitação.",
        `M${x0 + 2},${y1 + 18} H${x1 - 2}`, HIT(x0 - 30, y1 + 22, L + 60, 44), rt("pp", x0 + 42, y1 + 44, ["Perda permanente", "de capacidade"]), rt("pr", x1 - 42, y1 + 44, ["Perda recuperável", "de capacidade"])),
      eixo("Duração do uso do produto: a longo prazo por cada usuário, no produto assistivo; a curto prazo por cada usuário, no equipamento de reabilitação.",
        `M${x0 - 18},${y0 + 2} V${y1 - 2}`, HIT(x0 - 140, y0, 118, L), rt("uc", x0 - 30, y0 + 30, ["Uso a curto", "prazo por cada", "usuário"], "end"), rt("ul", x0 - 30, y1 - 30, ["Uso a longo", "prazo por cada", "usuário"], "end")),
      eixo("Propriedade do produto (posse): do usuário, no produto assistivo; do profissional de saúde, no equipamento de reabilitação.",
        `M${x1 + 18},${y0 + 2} V${y1 - 2}`, HIT(x1 + 22, y0, 124, L), rt("ps", x1 + 30, y0 + 30, ["Propriedade", "do profissional", "de saúde"], "start"), rt("pu", x1 + 30, y1 - 23, ["Propriedade", "do usuário"], "start"))
    ].join(""), "Clique num dos dois produtos ou numa das quatro setas de comparação.", LEG("Figura", 3, "PA e Equipamentos de Reabilitação", 55), " f3");
  };

  /* Figura 9 · Um produto: bem e serviço ao mesmo tempo */
  const X9 = { x0: 200, xm: 380, dx: 62 };
  const f9 = () => {
    const B = curva([[380, 42], [330, 45], [272, 58], [238, 88], [232, 118], [258, 150], [312, 180], [380, 198], [440, 178], [492, 142], [522, 108], [512, 84], [470, 70], [428, 62], [400, 50]]);
    return FG(9, 760, 226, "Uma forma dividida por uma linha vertical que se desloca: bem de um lado, serviço do outro", [
      `<defs><clipPath id="cp9"><path d="${B}"/></clipPath></defs>`,
      G("Serviço: todo serviço é também um bem, pelo uso de bens facilitadores e de instalações de apoio que tornam possível a sua prestação.", { c: 4 },
        `<path class="sv9" d="${B}"/>${HIT(536, 98, 130, 40)}` + T(552, 124, "Serviço", "hd"), ' data-m="-1"'),
      G("Bem: todo bem é também um serviço, por aspectos que lhe são inerentes, como a experiência de uso, a função que presta, as emoções e o relacionamento que a pessoa desenvolve com o produto.", { c: 1 },
        `<rect class="bm9" x="${X9.x0}" y="30" width="${X9.xm - X9.x0}" height="180" clip-path="url(#cp9)"/>${HIT(110, 98, 110, 40)}` + T(208, 124, "Bem", "hd", "end"), ' data-m="1"'),
      G("A divisória se desloca: um produto é um bem e um serviço ao mesmo tempo, e o peso de cada parte muda de uma oferta para outra. As ideias de produto puro e de serviço puro tendem a ser abstrações teóricas.", { c: 2 },
        `${HIT(-16, 2, 32, 212)}<path class="lc" d="M0,22 V208"/><path class="st9" d="M-5,5 L-17,11 L-5,17Z M5,5 L17,11 L5,17Z"/>`, ` data-m="0" class="dv9" transform="translate(${X9.xm},0)"`)
    ].join(""), "Clique em Bem, em Serviço ou na linha que divide os dois.", LEG("Figura", 9, "Um produto: bem e serviço ao mesmo tempo", 71), " f9");
  };

  /* Figura 12 · Custo comprometido vs. Incorrido no projeto */
  const f12 = () => {
    const ox = 150, oy = 270, xd = 267, xe = 564, yt = 46, yp = 82;
    const cc = `M${ox},${oy} C158,160 205,96 ${xd},${yp} C330,69 470,52 ${xe},${yt}`;
    const ci = `M${ox},${oy} C230,266 330,250 400,212 C480,168 535,120 ${xe},${yt}`;
    return FG(12, 760, 312, "Gráfico de custo ao longo do tempo: a curva do custo comprometido sobe depressa durante o projeto; a do custo incorrido só cresce na produção", [
      `<path class="ln gd" d="M96,${yp} H${xd} M${ox},${yt} H612 M${xd},${yp} H612 M${xd},30 V${oy + 26}"/>`,
      `<path class="ln fl" d="M${ox},${oy + 12} V24 M${ox - 12},${oy} H652"/>`,
      T(ox, 15, "Custo", "", "middle"), T(660, oy + 4, "Tempo"),
      T((ox + xd) / 2, oy + 22, "Projeto", "hd", "middle"), T((xd + xe) / 2, oy + 22, "Produção", "hd", "middle"),
      G("80 a 90%: as decisões de projeto (funções, formatos, materiais, dimensões do produto etc.) formatam de 80 a 90% dos custos de todo o ciclo de vida do produto.", { c: 2 },
        `${HIT(78, yp, 50, oy - yp)}<path class="lc fl fl2" d="M112,${oy - 2} V${yp + 2}"/>` + VT(99, (yp + oy) / 2, "80 a 90%", "rl")),
      G("10 a 20%: a parte dos custos determinada pelas atividades e pelas decisões de fabricação, montagem, distribuição etc.", { c: 4 },
        `${HIT(588, yt - 12, 110, yp - yt + 24)}<path class="lc fl fl2" d="M600,${yp - 1} V${yt + 1}"/>` + T(612, (yt + yp) / 2 + 4, "10 a 20%", "rl")),
      G("Custo comprometido: o custo orçamentado pelas decisões da equipe de projeto. Sobe depressa: quando o projeto termina, a maior parte do custo de todo o ciclo de vida já está decidida.", { c: 1 },
        `<path class="hit" d="${cc}"/><path class="lc cv" d="${cc}"/>` + T(284, 106, "Custo") + T(284, 120, "comprometido")),
      G("Custo incorrido: o custo realmente realizado. Durante o projeto gasta-se pouco; o grosso do gasto vem depois, na produção.", { c: 3 },
        `<path class="hit" d="${ci}"/><path class="lc cv" d="${ci}"/>` + T(472, 208, "Custo") + T(472, 222, "incorrido"))
    ].join(""), "Clique numa curva ou numa das duas faixas de porcentagem.", LEG("Figura", 12, "Custo comprometido vs. Incorrido no projeto", 82), " f12");
  };

  /* Figura 14 · Classificação de modelos de concepção (BLESSING, 1995) */
  const f14 = () => {
    const R = ["Necessidades", "Problema", "Requisitos", "Estrutura funcional", "Princípios físicos", "Princípio a trabalhar", "Ideia do produto", "Conceito", "Arranjo físico", "Descrição final"];
    const y = i => 30 + i * 27, X = [190, 373, 556, 738];
    const P = { 1: [245.5, 0], a: [272.5, 1], b: [293.5, 2], 2: [323.5, 6], 3: [358, 1], c: [422.5, 2], d: [443.5, 3], e: [469, 4], f: [487, 5], g: [517, 6], 4: [536.5, 7], h: [605.5, 8], i: [634, 9] };
    const ln = s => "M" + s.split("").map(k => `${P[k][0]},${y(P[k][1])}`).join(" L");
    const dots = (s, c = "") => s.split("").map(k => `<circle class="pt14${c}" cx="${P[k][0]}" cy="${y(P[k][1])}" r="3.4"/>`).join("");
    const num = (k, dx, dy) => T(P[k][0] + dx, y(P[k][1]) + dy, k, "hd", "middle");
    const DP = "Modelos orientados para o problema: o caminho que passa pelos pontos 1, 2, 3 e 4. Os esforços se concentram na abstração, na definição e na análise do problema de concepção, e o produto final sai de um processo sistemático de compreensão do problema e de produção de soluções. Costumam ser modelos mais detalhados.";
    const DS = "Modelos orientados para a solução: o caminho que une os pontos 1, 2 e 4. Partem de uma solução inicial, que é analisada e modificada num processo iterativo, até surgir uma solução considerada adequada ou satisfatória.";
    return FG(14, 760, 386, "Dez atividades nas linhas e três etapas nas colunas; dois caminhos ligam os pontos 1, 2, 3 e 4 e os pontos 1, 2 e 4", [
      R.map((_, i) => `<path class="ln gd${i === 6 ? " g6" : ""}" d="M${X[0]},${y(i)} H${X[3]}"/>`).join(""),
      `<path class="ln" d="M${X[0]},16 V${y(9) + 14} M${X[1]},16 V${y(9) + 14} M${X[2]},16 V${y(9) + 14}"/>`,
      G("Atividades, nas ordenadas: são cíclicas e correspondem à realização do projeto propriamente dito, como identificar as necessidades do consumidor ou a estrutura funcional. Ficam no interior das etapas.", { c: 2 },
        HIT(14, 14, 174, y(9) + 2) + R.map((s, i) => T(182, y(i) + 4, s, "", "end")).join("")),
      G("Etapas, nas abscissas: uma etapa é um longo período de tempo, acontece uma só vez no processo e se centra no estado de evolução do produto. Na prática, a maior parte dos modelos combina etapas e atividades.", { c: 4 },
        HIT(X[0], y(9) + 16, X[3] - X[0], 40) + TL((X[0] + X[1]) / 2, y(9) + 36, ["Definição", "do problema"]) + TL((X[1] + X[2]) / 2, y(9) + 36, ["Definição", "do conceito"]) + TL((X[2] + X[3]) / 2, y(9) + 36, ["Projeto", "detalhado"])),
      `<g class="s14 s-fim"><path class="cm" d="${ln("4hi")}"/>${dots("hi")}</g>`,
      `<g class="s14 s-ini" data-k="ini"><path class="cm" d="${ln("1ab2")}"/>${dots("1ab")}</g>`,
      G(DS, { c: 1, k: "sol", lk: "ini" }, `<path class="hit" d="${ln("24")}"/><path class="cm" d="${ln("24")}"/>`, ' class="s14 s-sol"'),
      G(DP, { c: 3, k: "pro", lk: "ini" }, `<path class="hit" d="${ln("23cdefg4")}"/><path class="cm" d="${ln("23cdefg4")}"/>${dots("3cdefg")}`, ' class="s14 s-pro"'),
      dots("24", " p24"), num("1", -13, 13), num("2", -14, 15), num("3", -13, 14), num("4", 13, -9),
      CX(X[0], 336, 266, 42, ["Orientado para o problema", "pontos 1, 2, 3 e 4"], DP, { c: 3, lk: "ini pro" }),
      CX(X[3] - 266, 336, 266, 42, ["Orientado para a solução", "pontos 1, 2 e 4"], DS, { c: 1, lk: "ini sol" })
    ].join(""), "Clique num dos dois caminhos, nas atividades ou nas etapas.", LEG("Figura", 14, "Classificação de modelos de concepção (BLESSING, 1995)", 99), " f14");
  };

  /* Figura 15 · Modelo genérico para a concepção de produtos */
  const f15 = () => {
    const by = 74, bw = 104, bh = 44, bx = [190, 328, 468], my = by + bh / 2;
    const N = [
      { n: [[10, 22], [30, 10], [30, 34], [52, 22], [72, 10], [72, 34], [94, 22]], e: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [1, 4]] },
      { n: [[10, 22], [32, 22], [54, 11], [54, 33], [76, 22], [94, 11]], e: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]] },
      { n: [[10, 26], [28, 12], [48, 22], [66, 33], [84, 22], [96, 11]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] }
    ];
    const rede = (x, r) => r.e.map(([a, b]) => { const [x1, y1] = r.n[a], [x2, y2] = r.n[b], d = Math.hypot(x2 - x1, y2 - y1), k = (d - 4.5) / d; return `<path class="ln sm15" marker-end="url(#mk15)" d="M${x + x1},${by + y1} L${f1(x + x1 + (x2 - x1) * k)},${f1(by + y1 + (y2 - y1) * k)}"/>`; }).join("") +
      r.n.map(([a, b]) => `<circle class="nd15" cx="${x + a}" cy="${by + b}" r="3"/>`).join("");
    const DE = "uma etapa é uma subdivisão do método que cobre um longo período de tempo e se baseia no estado do produto em desenvolvimento. Normalmente acontece uma só vez no processo (Figura 16a).";
    const mx = (bx[1] + bw + bx[2]) / 2 - 4;
    return FG(15, 760, 222, "Três níveis encaixados: a abordagem envolve o método, que se divide em etapas; dentro de cada etapa, uma rede de atividades", [
      `<defs><marker id="mk15" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1.5 L10,5 L0,8.5 Z" fill="context-stroke"/></marker></defs>`,
      ZN(150, 14, 460, 166, "Abordagem: o nível mais alto, onde ficam os princípios de concepção. São as linhas diretrizes do processo, uma filosofia que determina como o projeto deve fluir, e servem também de critério para avaliar os resultados, ou seja, o produto em si.", { c: 3 }, T(380, 33, "Abordagem", "hd", "middle"), "sl"),
      ZN(172, 44, 416, 112, "Método: a estrutura que divide o fluxo do processo de concepção em etapas e/ou atividades, conduzidas por uma estratégia. A maior parte dos modelos segue a estratégia etapa por etapa, como aqui. Há outras: cíclica, iterativa, abstração e concretização, decomposição.", { c: 4 }, T(380, 63, "Método", "hd", "middle"), "sl"),
      `<path class="ln fl" d="M112,${my} H147 M613,${my} H648 M${bx[0] + bw},${my} H${bx[1] - 2} M${bx[1] + bw},${my} H${bx[2] - 2}"/>`,
      `<path class="ln bgk" d="M${mx - 8},${my} H${mx + 6}"/><path class="ln" d="M${mx - 6},${my + 6} l4,-12 M${mx},${my + 6} l4,-12"/>`,
      T(104, my + 4, "Entr.", "", "end"), T(656, my + 4, "Saíd."),
      bx.map((x, i) => G("Etapa " + (i < 2 ? i + 1 : "n") + ": " + DE + (i === 2 ? " As duas barras antes dela indicam que o método pode ter outras etapas no meio." : ""), { c: 1 },
        `<rect class="z op" x="${x}" y="${by}" width="${bw}" height="${bh}" rx="2"/><g data-k="at">${rede(x, N[i])}</g>` + T(x + bw / 2, by + bh + 17, "Etapa " + (i < 2 ? i + 1 : nm("n")), "", "middle"))).join(""),
      G("Atividades: os pontos ligados por setas dentro de cada etapa (no livro, círculos pretos). São ações diretamente ligadas ao desenvolvimento do produto e podem ser realizadas diversas vezes durante o processo (Figura 16b).", { c: 2, lk: "at" },
        HIT(150, 188, 130, 26) + `<circle class="nd15" cx="160" cy="201" r="3"/>` + T(172, 205, "Atividades"))
    ].join(""), "Clique na abordagem, no método, numa etapa ou nas atividades.", LEG("Figura", 15, "Modelo genérico para a concepção de produtos", 100), " f15");
  };

  /* quatro quadros (a) a (d), usados nas Figuras 16 e 17 */
  const QW = 352, QH = 176;
  const quadro = (px, py, l, d, c, body, cap) => ZN(px, py, QW, QH, d, { c }, T(px + QW - 14, py + 21, `(${nm(l)})`, "", "end") + body + TL(px + QW / 2, py + 151, cap), "sl");

  /* Figura 16 · Tipologias de modelo de processo de concepção (BLESSING, 1995) */
  const f16 = () => {
    const nums = (x, y, n, dy) => Array.from({ length: n }, (_, i) => T(x, y + i * dy, i + 1, "", "middle")).join("");
    const helice = (cx, y0, voltas, passo, r0, r1, cauda) => {
      const n = Math.round(voltas * 36); let d = "", x = 0, yy = 0;
      for (let i = 0; i <= n; i++) { const t = i / 36 * 2 * Math.PI - Math.PI / 2, r = r0 + (r1 - r0) * i / n; x = cx + r * Math.cos(t); yy = y0 + passo * i / 36 + r * .3 * Math.sin(t); d += (i ? "L" : "M") + f1(x) + "," + f1(yy); }
      return d + `L${f1(x + cauda[0])},${f1(yy + cauda[1])}`;
    };
    const A = [20, 10], C = [388, 10], B = [20, 202], D = [388, 202];
    const ciclo = (cx, cy, rx, ry) => { const p = t => [f1(cx + rx * Math.cos(t * Math.PI / 180)), f1(cy + ry * Math.sin(t * Math.PI / 180))]; return `M${p(150)} A${rx},${ry} 0 1 0 ${p(196)}`; };
    return FG(16, 760, 388, "Quatro quadros: etapas em série, ciclo de atividades, etapas e atividades repetitivas, e etapas, atividades e espaço de solução concêntrico", [
      quadro(A[0], A[1], "a", "(a) Etapas em série: uma etapa cobre um longo período de tempo, se baseia no estado do produto em desenvolvimento e normalmente acontece uma só vez no processo.", 1,
        VT(A[0] + 52, A[1] + 76, "Etapas") + nums(A[0] + 92, A[1] + 40, 4, 26) + `<path class="ln fl" d="M${A[0] + 190},${A[1] + 26} V${A[1] + 122}"/>`, ["Etapas", "em série"]),
      quadro(B[0], B[1], "b", "(b) Ciclo de atividades: as atividades são ações diretamente ligadas ao desenvolvimento do produto e podem ser realizadas diversas vezes durante o processo.", 2,
        VT(B[0] + 52, B[1] + 76, "Atividades") + nums(B[0] + 92, B[1] + 50, 3, 28) + `<path class="ln fl" d="${ciclo(B[0] + 190, B[1] + 76, 25, 40)}"/>`, ["Ciclo de", "atividades"]),
      quadro(C[0], C[1], "c", "(c) Etapas e atividades repetitivas: a associação entre etapas e atividades ao longo do desenvolvimento. O ciclo de atividades se repete enquanto as etapas avançam.", 3,
        T(C[0] + 200, C[1] + 20, "Atividades", "", "middle") + [0, 1, 2].map(i => T(C[0] + 180 + i * 20, C[1] + 38, i + 1, "", "middle")).join("") + VT(C[0] + 84, C[1] + 86, "Etapas") + nums(C[0] + 124, C[1] + 60, 4, 20) + `<path class="ln fl" d="${helice(C[0] + 200, C[1] + 54, 3.75, 16.5, 25, 25, [-1, 15])}"/>`, ["Etapas e atividades", "repetitivas"]),
      quadro(D[0], D[1], "d", "(d) Etapas, atividades e espaço de solução concêntrico: o espaço de soluções vai sendo refinado pela eliminação gradual de opções ou ideias para o produto em projeto.", 4,
        T(D[0] + 200, D[1] + 20, "Atividades", "", "middle") + [0, 1, 2].map(i => T(D[0] + 180 + i * 20, D[1] + 38, i + 1, "", "middle")).join("") + VT(D[0] + 84, D[1] + 86, "Etapas") + nums(D[0] + 124, D[1] + 60, 4, 20) + `<path class="ln fl" d="${helice(D[0] + 200, D[1] + 54, 3.5, 16.5, 27, 3, [0, 17])}"/>`, ["Etapas, atividades e espaço", "de solução concêntrico"])
    ].join(""), "Clique num dos quatro quadros.", LEG("Figura", 16, "Tipologias de modelo de processo de concepção (BLESSING, 1995)", 102), " f16");
  };

  /* Figura 17 · Símbolos do Modelo de Concepção de PA */
  const f17 = () => {
    const A = [20, 10], B = [388, 10], C = [20, 202], D = [388, 202];
    /* (b) quatro trapézios: dois crescentes e dois decrescentes; traços nas duas primeiras passagens, como no livro */
    const tz = (() => {
      const x0 = B[0] + 56, w = 57, g = 4, cy = B[1] + 72, h = [[9, 14], [19, 30], [30, 18], [16, 9]];
      const t = h.map(([a, b], i) => { const x = x0 + i * (w + g); return `<polygon class="tz17" points="${x},${cy - a} ${x + w},${cy - b} ${x + w},${cy + b} ${x},${cy + a}"/>`; }).join("");
      const tr = [1, 2].map(j => { const x = x0 + j * (w + g) - g / 2; return [-11, 0, 11].map(d => `M${x + d},${cy - 3} V${cy + 40}`).join(" "); }).join(" ");
      return t + `<path class="ln tr17" d="${tr}"/>`;
    })();
    /* (c) a espiral vista de lado, com o corte no meio, e as quatro atividades em anel */
    const esp = (() => {
      const xa = C[0] + 44, xb = C[0] + 308, xc = (xa + xb) / 2, cy = C[1] + 38; let d = "";
      for (let x = xa; x <= xb; x += 1.5) { const a = 7 + 11 * Math.exp(-(((x - xc) / 52) ** 2)); d += (x === xa ? "M" : "L") + f1(x) + "," + f1(cy - a * Math.sin((x - xa) / 24 * 2 * Math.PI)); }
      const rx = xc, ry = C[1] + 100, r = 19;
      return `<path class="ln on17" d="${d}"/><path class="ln ct17" d="M${xc},${cy - 24} V${cy + 24}"/><circle class="ln" cx="${rx}" cy="${ry}" r="${r}"/>` +
        [[0, -r], [r, 0], [0, r], [-r, 0]].map(([a, b]) => `<rect class="at17" x="${rx + a - 8}" y="${ry + b - 4}" width="16" height="8" rx="1.5"/>`).join("");
    })();
    /* (d) tarefas, métodos e ferramentas */
    const tab = (() => {
      const x = D[0] + 70, y = D[1] + 30, w = 212, rh = 30, cs = [0, 54, 108];
      const L = [["x", "n"], ["y", "j"], ["…", "k"]];
      return `<rect class="tb17" x="${x}" y="${y}" width="${w}" height="${rh * 3}"/><path class="ln" d="M${x + 6},${y + rh} H${x + w - 6} M${x + 6},${y + rh * 2} H${x + w - 6} M${x + cs[1]},${y + 5} V${y + rh * 3 - 5} M${x + cs[2]},${y + 5} V${y + rh * 3 - 5}"/>` +
        L.map(([a, b], i) => T(x + 18, y + rh * i + 19, sbx("T", a), "nm") + T(x + cs[1] + 14, y + rh * i + 19, sbx("M", a), "nm") + T(x + cs[2] + 12, y + rh * i + 19, sbx("O", `${a} (1, 2, …, ${b})`), "nm")).join("");
    })();
    return FG(17, 760, 388, "Quatro símbolos: o retângulo dos princípios, os trapézios das etapas com os traços das transições, a espiral de atividades com o seu corte e o quadro de tarefas, métodos e ferramentas", [
      quadro(A[0], A[1], "a", "(a) Princípios de concepção: um retângulo que circunda todo o processo de concepção, como um casulo. Dentro dele ficam os três princípios: valor para os usuários, engenharia simultânea baseada em alternativas e padronização do produto e do processo.", 3,
        `<rect class="cas17" x="${A[0] + 26}" y="${A[1] + 44}" width="${QW - 52}" height="64" rx="2"/>`, ["Princípios de", "concepção"]),
      quadro(B[0], B[1], "b", "(b) As etapas e as atividades genéricas: as etapas divergentes (criação de ideias) e, em seguida, as convergentes (seleção de ideias) são trapézios crescentes e decrescentes. Os traços são as atividades de transição, que fazem o controle entre etapas.", 1, tz, ["As etapas e as", "atividades genéricas"]),
      quadro(C[0], C[1], "c", "(c) Espiral de atividades específicas (com corte): em corte, as atividades específicas formam um círculo e podem se repetir até que os resultados sejam considerados satisfatórios. Com o tempo na representação, os círculos viram espirais, e a zona de sobreposição entre etapas representa a engenharia simultânea.", 2, esp, ["Espiral de atividades", "específicas (com corte)"]),
      quadro(D[0], D[1], "d", "(d) Tarefas com seus métodos e ferramentas: cada atividade, específica ou de transição, se divide em tarefas (T), cada uma com o seu método de realização (M) e as suas ferramentas de suporte (O).", 4, tab, ["Tarefas com seus", "métodos e ferramentas"])
    ].join(""), "Clique num dos quatro símbolos.", LEG("Figura", 17, "Símbolos do Modelo de Concepção de PA", 106), " f17");
  };

  /* Figura 30 · Definição de Famílias e Plataformas de PA */
  const f30 = () => {
    const y1 = 111, y2 = 174, y3 = 262;
    const cat = [["11", 115, y1], ["14", 168, y1], ["21", 269, y1], ["24", 339, y1], ["40", 456, y1], ["42", 511, y1], ["46", 565, y1],
      ["12", 115, y2], ["15", 168, y2], ["1k", 211, y2], ["22", 269, y2], ["25", 339, y2], ["2k", 382, y2], ["41", 456, y2], ["44", 511, y2], ["47", 565, y2], ["4k", 614, y2],
      ["16", 169, y3], ["23", 269, y3], ["26", 339, y3], ["43", 456, y3], ["45", 511, y3], ["jk", 561, y3]];
    const C = (s, x, y) => T(x, y, `C<tspan class="sb nm" dy="3">i${s}</tspan>`);
    const fam = (n, x, y, w, h, lx, ps, c) => G(`Família i${n}: um grupo de subclasses e/ou categorias de PA que entregam funções suficientemente próximas (similaridade funcional) e que podem ser montados a partir de uma ou de várias plataformas comuns. Aqui, as plataformas i${ps[0]} e i${ps[1]}.`, { c, lk: "p" + ps[0] + " p" + ps[1] },
      `<rect class="zona fm30" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>` + VT(lx, y + h / 2, ix("Família ", n), "rl"));
    const sub = (n, x, w, de, c) => G(`Subclasse i${n}: o segundo nível da ISO 9999, entre a classe e as categorias. Na figura, reúne as categorias ${de}.`, { c },
      `<rect class="zona sl sc30" x="${x}" y="42" width="${w}" height="289" rx="2"/>${HIT(x, 42, w, 37)}${HIT(x, 313, w, 18)}` + T(x + w / 2, 64, ix("Subclasse ", n), "", "middle"));
    const plat = (n, x, y, w, h, lx, curto, cs, obs, c) => ZN(x, y, w, h, `Plataforma i${n}: a base que permite montar os PA de uma família, ou de parte dela. O que une os produtos de uma plataforma é a estrutura (semelhança técnica). Reúne as categorias ${cs}${obs}.`, { c, k: "p" + n },
      T(lx, y + h + 13, ix(curto ? "Plataf. " : "Plataforma ", n), "zl"));
    return FG(30, 772, 370, "Uma classe de PA com três subclasses; as categorias se agrupam em três famílias, e cada família em duas plataformas", [
      ZN(30, 10, 712, 348, "Classe i: a ISO 9999 divide os produtos assistivos em três níveis: classes, subclasses e categorias. Num dado contexto de projeto, a orientação central leva os projetistas a uma classe de produtos.", { c: 2 }, T(40, 30, "Classe " + nm("i")), "sl"),
      fam("1", 49, 79, 258, 133, 75, ["11", "12"], 1), fam("2", 313, 79, 410, 133, 691, ["21", "22"], 3), fam("n", 153, 221, 570, 92, 691, ["31", "n"], 4),
      sub("1", 101, 148, "Ci11 a Ci1k", 2), sub("2", 258, 161, "Ci21 a Ci2k", 2), sub("j", 430, 228, "Ci40 a Cijk", 2),
      plat("11", 107, 88, 195, 36, 118, 0, "Ci11, Ci14 e Ci21", ", de duas subclasses", 1), plat("12", 107, 150, 195, 37, 118, 0, "Ci12, Ci15, Ci1k e Ci22", ", de duas subclasses", 1),
      plat("21", 319, 88, 176, 99, 352, 1, "Ci24, Ci25, Ci2k, Ci40 e Ci41", ", de duas subclasses", 3), plat("22", 503, 88, 151, 99, 513, 0, "Ci42, Ci44, Ci46, Ci47 e Ci4k", ", todas da mesma subclasse", 3),
      plat("31", 159, 241, 231, 32, 166, 1, "Ci16, Ci23 e Ci26", ", de duas subclasses", 4), plat("n", 448, 241, 152, 32, 458, 0, "Ci43, Ci45 e Cijk", ", todas da mesma subclasse", 4),
      G("Categoria Ci13: pertence à subclasse i1, mas, neste exemplo, não entrou em nenhuma família nem plataforma.", { c: 2 }, HIT(114, 248, 36, 22) + C("13", 122, y3)),
      `<g class="np">${cat.map(c => C(...c)).join("")}</g>`
    ].join(""), "Clique na classe, numa subclasse, numa família ou numa plataforma.", LEG("Figura", 30, "Definição de Famílias e Plataformas de PA", 139), " f30");
  };

  /* Figura 31 · Fatores de caracterização do usuário PCD */
  const f31 = () => {
    const esc = (xa, xb, y, p, o) => `<path class="ln gd" d="M${xa},${y + 3} H${xb}"/><rect class="mk${o ? " o" : ""}" x="${f1(xa + (xb - xa) * p - 3)}" y="${y - 10}" width="6" height="12"/>`;
    const ry = [204, 244, 284];
    return FG(31, 760, 332, "Os fatores a identificar levam a dois quadros: capacidades pessoais, preservadas e compensatórias, e preferências pessoais, por grupos culturais e grupos morfológicos", [
      `<path class="ln fl" d="M380,82 C380,106 196,92 196,117 M380,82 C380,106 564,92 564,117"/>`,
      G("Fatores a identificar: funções orgânicas e estruturas anatômicas, atividades e participação e fatores pessoais, os fatores da CIF. Com eles os projetistas organizam a análise das capacidades e das preferências das pessoas com deficiência em relação aos PA em projeto.", { c: 2 },
        `<rect class="z op" x="214" y="8" width="332" height="74" rx="2"/>` + T(380, 28, "Fatores a identificar", "hd", "middle") + T(380, 49, "Funções orgânicas e estruturas anatômicas", "", "middle") + T(380, 66, "Atividades e participação e fatores pessoais", "", "middle")),
      ZN(36, 120, 320, 202, "Capacidades pessoais: avaliadas em três grupos (sensoriais, cognitivas e motoras) e separadas entre as capacidades preservadas e as compensatórias.", { c: 1 },
        T(196, 142, "Capacidades pessoais", "hd", "middle") + `<path class="ln" d="M46,178 H346 M136,154 V312 M246,154 V312"/>` + ["Sensoriais", "Cognitivas", "Motoras"].map((s, i) => T(128, ry[i] + 4, s, "", "end")).join(""), "sl"),
      G("Capacidades preservadas: aquilo que a pessoa mantém, nos planos sensorial, cognitivo e motor.", { c: 1 }, HIT(138, 154, 106, 160) + T(191, 170, "Preserv.", "", "middle") + [.8, .45, .65].map((p, i) => esc(146, 236, ry[i], p)).join("")),
      G("Capacidades compensatórias: as que a pessoa com deficiência desenvolve devido à sua condição pessoal.", { c: 3 }, HIT(248, 154, 104, 160) + T(297, 170, "Compens.", "", "middle") + [.1, .15, .4].map((p, i) => esc(256, 342, ry[i], p, 1)).join("")),
      ZN(404, 120, 320, 202, "Preferências pessoais: ligadas aos grupos culturais de que a pessoa faz parte e às variáveis morfológicas, relacionadas ao corpo.", { c: 4 },
        T(564, 142, "Preferências pessoais", "hd", "middle") + `<path class="ln" d="M414,186 H714 M556,154 V312"/>`, "sl"),
      G("Grupos culturais: os grupos de que a pessoa faz parte, como estilos artísticos, gostos, causas defendidas, opiniões políticas etc.", { c: 2 },
        HIT(408, 154, 146, 160) + T(416, 166, "Grupos") + T(416, 180, "culturais") + `<ellipse cx="450" cy="250" rx="30" ry="24"/><ellipse cx="486" cy="244" rx="17" ry="30"/><ellipse cx="508" cy="256" rx="21" ry="19"/><ellipse cx="480" cy="284" rx="50" ry="13"/><ellipse cx="531" cy="260" rx="9" ry="34"/>`),
      G("Grupos morfológicos: as variáveis relacionadas ao corpo, como a faixa de tamanho, de peso e os biótipos dos indivíduos do público-alvo do produto em projeto.", { c: 4 },
        HIT(558, 154, 162, 160) + T(566, 166, "Grupos") + T(566, 180, "morfológicos") + ["α", "β", "γ"].map((s, i) => T(566, ry[i] + 12, "Var " + nm(s)) + esc(618, 708, ry[i] + 8, [.55, .7, .8][i])).join(""))
    ].join(""), "Clique num quadro ou numa das suas colunas.", LEG("Figura", 31, "Fatores de caracterização do usuário PCD", 141), " f31");
  };

  /* Figura 34 · Estrutura transversal para a plataforma de PA */
  const f34 = () => {
    const corpo = { 1: `<rect class="q1" x="-15" y="-15" width="30" height="15"/>`, 2: `<rect class="q1" x="-15" y="-15" width="30" height="10"/><rect class="q2" x="-15" y="5" width="30" height="10"/>`, x: `<rect class="q1" x="-15" y="-15" width="15" height="15"/><rect class="q1" x="0" y="0" width="15" height="15"/><rect class="q2" x="0" y="-15" width="15" height="15"/>` };
    const corte = { 1: "M-20,0 H20", 2: "M-20,-5 H20 M-20,5 H20", x: "M-20,0 H20 M0,-20 V20" };
    const gl = (x, y, tp, ang, l, s) => `<g transform="translate(${x},${y})">${T(0, -26, sbx(l, s), "nm", "middle")}<g transform="rotate(${ang})"><g clip-path="url(#cp34)"><rect class="q0" x="-15" y="-15" width="30" height="30"/>${corpo[tp]}</g><path class="ct34" d="${corte[tp]}"/></g></g>`;
    const grupo = (cx, l, P, d, c) => G(d, { c }, `<ellipse class="zona pt" cx="${cx}" cy="124" rx="118" ry="98"/>` + T(cx, 17, `C<tspan class="sb nm" dy="3">${l}</tspan>`, "", "middle") +
      [[-48, -40], [48, -40], [-48, 18], [48, 18], [0, 70]].map(([a, b], i) => gl(cx + a, 124 + b, P[i][0], P[i][1], P[i][2], P[i][3])).join(""));
    const cx = 380, cy = 394, R = 46, Q = [["a", -1, -1, 1], ["c", 1, -1, 3], ["b", -1, 1, 2], ["d", 1, 1, 4]];
    const EC = { a: [["t", -1], ["q", 1]], c: [["d", 1], ["q", -1]], b: [["t", 1], ["2", -1]], d: [["d", -1], ["2", 1]] };
    return FG(34, 760, 458, "Em cima, os produtos de duas categorias, cada um decomposto à sua maneira; embaixo, a estrutura transversal da plataforma, com quatro sistemas que se encaixam", [
      `<defs><clipPath id="cp34"><circle r="14"/></clipPath></defs>`,
      grupo(250, "i43", [["x", 0, "PA", "1"], ["1", 0, "PA", "2"], ["2", 0, "PA", "3"], ["2", 90, "PA", "4"], ["x", 45, "PA", "n"]],
        "Categoria Ci43: os PA desta categoria (PA1 a PAn), cada um decomposto à sua maneira. As linhas mostram onde cada produto foi dividido.", 1),
      grupo(510, "ijk", [["x", 45, "P", "1"], ["1", 45, "P", "2"], ["2", 20, "P", "3"], ["2", 45, "P", "4"], ["x", 0, "P", "n"]],
        "Categoria Cijk: os PA desta categoria (P1 a Pn), também decompostos um a um. As divisões não coincidem de um produto para outro.", 3),
      G("Decomposição dos PA da plataforma in: as decomposições dos PA das diferentes categorias (Ci43, …, Cijk) refinam a proposta de plataformas feita na Definição de funções (Figura 30).", { c: 2 },
        HIT(140, 228, 480, 58) + TL(380, 244, ["Decomposição do", `PA da plataforma ${ix("", "n")}`]) + `<path class="lc" d="M140,264 V274 H620 V264 M380,274 V286"/>`),
      G("Estrutura transversal para a plataforma in: uma análise transversal dos PA decompostos pode levar a uma estrutura que descreve todos os PA da plataforma por meio de um conjunto de sistemas. Aqui, os sistemas a, b, c e d.", { c: 4 },
        HIT(170, 292, 420, 160) + TL(380, 309, ["Estrutura transversal", `para a plataforma ${ix("", "n")}`], "hd") + `<path class="ln gd" d="M186,${cy} H574 M${cx},336 V452"/>` +
        Q.map(([k, sx, sy, c]) => pilha(cx + sx * 5, cy + sy * 5, -sx, -sy, peca(R, EC[k][0], EC[k][1]), c, 1) + T(cx + sx * (R + 22), cy + sy * 22 + 4, "Sistema " + nm(k), "", sx < 0 ? "end" : "start")).join(""))
    ].join(""), "Clique numa categoria, na decomposição ou na estrutura transversal.", LEG("Figura", 34, "Estrutura transversal para a plataforma de PA", 146), " f34");
  };

  /* Figura 54 · Sequência de fabricação e montagem do PA */
  const f54 = () => {
    const bw = 46, bh = 30;
    const op = (x, y, l, s) => `<rect class="z op" x="${x}" y="${y}" width="${bw}" height="${bh}" rx="2"/>` + T(x + bw / 2, y + 19, sbx(l, s), "nm", "middle");
    const rt = (x, y) => T(x, y, "…", "", "middle");
    const FX = [30, 118, 258, 304], MX = [430, 524, 641, 712];
    const dep = (n, y, h) => G(`Departamento ${n}: reúne setores e operações de fabricação. Quando o impacto do novo PA é mais profundo, as mudanças chegam ao departamento inteiro.`, { c: 4 },
      `<rect class="zona bd54" x="14" y="${y}" width="372" height="${h}" rx="2"/>` + T(378, y + h - 7, "Departamento " + (n === "p" ? nm("p") : n), "zl", "end"));
    const setor = (n, x, w) => ZN(x, 42, w, 62, `Setor ${n}: um grupo de operações dentro do Departamento 1. O impacto do novo PA pode passar das operações e pedir mudanças num setor.`, { c: 2 }, T(n === "11" ? 184 : x + w - 8, 98, "Setor " + (n === "1s" ? "1" + nm("s") : n), "zl", "end"));
    const linha = (n, y) => G(`Linha de montagem ${n}: recebe o que vem da fabricação e monta o PA, operação por operação. O novo PA pode pedir mudanças na linha ou, no limite, uma planta dedicada só a ele.`, { c: 3 },
      `<rect class="zona bd54" x="418" y="${y}" width="368" height="68" rx="2"/>` + T(778, y + 61, "Linha de montagem " + n, "zl", "end"));
    const seq = `M76,65 H116 M164,65 H190 V151 H302 M76,157 H116 M164,157 H178 V261 H302 M76,267 H116 M164,272 H302 M350,151 H428 M350,267 H410 V162 H428 M476,155 H522 M570,155 H622 M660,155 H710 M476,259 H522 M570,259 H622 M660,259 H710`;
    return FG(54, 800, 336, "À esquerda, a fabricação, com três departamentos e as suas operações; à direita, a montagem, com duas linhas; as setas ligam as operações na ordem em que acontecem", [
      T(200, 22, "Fabricação", "hd", "middle"), T(602, 22, "Montagem", "hd", "middle"), `<path class="ln gd" d="M400,6 V332"/>`,
      dep("1", 36, 88), dep("2", 134, 84), dep("p", 242, 84), setor("11", 22, 182), setor("1s", 214, 164), linha("1", 128), linha("2", 232),
      G("Sequência: a primeira tarefa é identificar as operações necessárias e a sua ordem, para saber como o PA será fabricado e montado. As setas mostram esse caminho, que atravessa setores e departamentos até chegar à linha de montagem.", { c: 2 },
        `<path class="hit h12" d="${seq}"/><path class="lc fl" d="${seq}"/>`),
      G("Operações de fabricação (F): o nível em que a chegada do novo PA aparece primeiro. O impacto pode ficar só nas operações, sem mexer em setores ou departamentos.", { c: 1 },
        op(FX[0], 50, "F", "11") + op(FX[1], 50, "F", "12") + op(FX[3], 50, "F", "1n") + op(FX[0], 142, "F", "21") + op(FX[1], 142, "F", "22") + op(FX[3], 142, "F", "2m") + op(FX[0], 252, "F", "p1") + op(FX[1], 252, "F", "p2") + op(FX[3], 252, "F", "pq")),
      G("Operações de montagem (M): como na fabricação, o impacto do novo PA pode ficar só no nível das operações, sem mexer na linha de montagem.", { c: 1 },
        op(MX[0], 140, "M", "11") + op(MX[1], 140, "M", "12") + op(MX[3], 140, "M", "1j") + op(MX[0], 244, "M", "k1") + op(MX[1], 244, "M", "k2") + op(MX[3], 244, "M", "kj")),
      `<g class="np">${rt(FX[2], 69) + rt(FX[2], 168) + rt(FX[2], 256) + [53, 141, 258, 327].map(x => rt(x, 198)).join("") + rt(MX[2], 159) + rt(MX[2], 263) + [453, 547, 641, 735].map(x => rt(x, 218)).join("")}</g>`
    ].join(""), "Clique num departamento, num setor, numa linha de montagem, numa operação ou nas setas.", LEG("Figura", 54, "Sequência de fabricação e montagem do PA", 181), " f54");
  };

  Object.assign(FIGS, { 3: f3, 9: f9, 12: f12, 14: f14, 15: f15, 16: f16, 17: f17, 30: f30, 31: f31, 34: f34, 54: f54 });

  /* Figura 9: a divisória anda quando se clica em Bem, em Serviço ou nela mesma */
  FIGS.init2 = root => {
    root.querySelectorAll('[data-fg="9"]').forEach(bx => {
      const bm = bx.querySelector(".bm9"), dv = bx.querySelector(".dv9");
      bx.querySelectorAll("g[data-m]").forEach(g => {
        const go = () => { const x = X9.xm + (+g.dataset.m) * X9.dx; bm.setAttribute("width", x - X9.x0); dv.setAttribute("transform", `translate(${x},0)`); };
        g.addEventListener("click", go);
        g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") go(); });
      });
    });
  };
})();
