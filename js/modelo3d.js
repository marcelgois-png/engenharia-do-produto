/* Modelo de concepção de produtos assistivos em 3D.
   Desenho próprio em SVG, sem bibliotecas: quatro funis (etapas), espiral de atividades,
   atividades de transição, casulo dos princípios, entradas e saídas. Tudo clicável. */
(function () {
"use strict";
const NS = "http://www.w3.org/2000/svg", TAU = Math.PI * 2;
const S = (t, a, p) => { const e = document.createElementNS(NS, t); if (a) for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
const Hm = (t, c, p, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (p) p.appendChild(e); return e; };
const W = 1000, H = 404, DP = 300, LE = 24, NV = 5, RH = .62, OV = .12, GAP = .35, NSG = 32, NL = 5, CH = 6.1;
const LX = -.42, LY = .62, LZ = .66;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const sm = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const f = n => n.toFixed(1);

/* perfil do funil: raio ao longo do processo */
const PROF = [[0, 5], [24, 7.5], [48, 13], [72, 8], [96, 5]];
function rad(x) { if (x <= 0) return PROF[0][1]; for (let i = 0; i < 4; i++) { const a = PROF[i], b = PROF[i + 1]; if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return PROF[4][1]; }
/* espiral: nasce no eixo, cresce, e nas passagens encolhe enquanto a da etapa seguinte já cresce */
function hx(k, t) {
  let m = 1;
  if (t < OV) m = k > 0 ? .34 + .66 * sm((t + OV) / (2 * OV)) : sm(t / OV);
  else if (t > 1 - OV) m = k < 3 ? 1 - .66 * sm((t - 1 + OV) / (2 * OV)) : 1 - sm((t - 1 + OV) / OV);
  const x = k * LE + t * LE, R = rad(x) * RH * m, an = TAU * (.375 + NV * t);
  return [x, R * Math.cos(an), R * Math.sin(an)];
}

const ET = [
  { n: "Descoberta", c: "var(--a2)", tipo: "Etapa 1 · divergente",
    x: "A equipe busca uma compreensão ampla e profunda da situação para a qual o produto será projetado: o que ele deve entregar, quem vai usar, o que já existe e onde será usado. O funil se abre porque aqui se reúne informação, sem escolher ainda.",
    at: [["Definição de funções", "05", "06", "Decidir que apoio o produto deve dar, a partir das famílias de produtos assistivos e das plataformas possíveis."],
         ["Caracterização dos usuários", "06", "07", "Aprofundar o conhecimento sobre as pessoas com deficiência: necessidades, desejos e expectativas."],
         ["Produtos concorrentes", "07", "08", "Pesquisar, organizar e decompor os produtos que já existem para aprender com eles."],
         ["Contexto de utilização", "08", "09", "Levantar o ambiente, as tecnologias, as relações e os serviços que cercam o uso."]] },
  { n: "Definição", c: "var(--a1)", tipo: "Etapa 2 · divergente",
    x: "O que foi descoberto vira funções do produto, e a equipe gera o maior número possível de alternativas de solução antes de fechar o conceito e a arquitetura. É o ponto mais largo do modelo.",
    at: [["Funções técnicas", "09", "10", "Modelar o que o produto faz: funções de transformação, adicionais e estruturais."],
         ["Funções de interação", "10", "11", "Modelar como a pessoa se relaciona com o produto: ergonomia física e cognitiva, estética e significado."],
         ["Alternativas de solução", "11", "12", "Cruzar as funções, buscar princípios de solução e montar alternativas que avançam juntas."],
         ["Arquitetura do produto", "11", "12", "Definir módulos, interfaces e o posicionamento relativo entre eles."]] },
  { n: "Desenvolvimento", c: "var(--a3)", tipo: "Etapa 3 · convergente",
    x: "As alternativas são comparadas e eliminadas. Os sistemas são detalhados, os fornecedores entram, os protótipos são testados e o produto é documentado. O funil começa a se fechar.",
    at: [["Detalhamento dos sistemas", "12", "13", "Definir os parâmetros de cada componente e decidir o que comprar, fabricar ou reusar."],
         ["Envolvimento dos fornecedores", "12", "13", "Trazer os fornecedores cedo para o projeto de peças, submontagens e módulos."],
         ["Otimização com protótipos", "12", "13", "Integrar, prototipar, testar com usuários e refinar até atender aos requisitos."],
         ["Documentação do produto", "12", "13", "Reunir o dossiê que a fabricação, a logística, a certificação e as vendas vão usar."]] },
  { n: "Distribuição", c: "var(--a4)", tipo: "Etapa 4 · convergente",
    x: "A equipe projeta como o produto será fabricado, embalado, vendido e acompanhado depois da venda. O funil se fecha numa oferta pronta para chegar a quem vai usar.",
    at: [["Fabricação e montagem", "13", "14", "Definir processos, sequência e o ponto em que o produto passa a ser diferente para cada pessoa."],
         ["Embalagem e logística", "13", "14", "Projetar a embalagem, onde embalar e por quais canais o produto chega."],
         ["Abordagens de vendas", "13", "14", "Escolher canais, serviços associados e a formação de quem vende."],
         ["Acompanhamento das vendas", "13", "14", "Colher informação do uso e da manutenção para alimentar os próximos produtos."]] }
];
const PR = [
  { l: ["Concepção centrada", "no valor para o usuário"], x: 12, t: "Princípio 1 · Concepção centrada no valor para o usuário", d: "Em todas as etapas, as decisões são julgadas pelo valor que o usuário vai perceber: no produto em si, no uso e diante das outras pessoas." },
  { l: ["Exploração simultânea", "de alternativas de solução"], x: 48, t: "Princípio 2 · Exploração simultânea de alternativas de solução", d: "Várias soluções avançam juntas e convergem aos poucos, em vez de uma escolha feita cedo demais. É o que dá a forma de funil às etapas." },
  { l: ["Padronização de", "produto e processo"], x: 84, t: "Princípio 3 · Padronização de produto e processo", d: "Busca-se o que pode ser comum entre produtos e entre processos, para ganhar escala sem perder a personalização." }
];
const TRL = ["Documentar e comunicar os resultados da etapa que termina.",
  "Avaliar os resultados e verificar se os princípios foram seguidos.",
  "Registrar as lições aprendidas na avaliação.",
  "Estudar os documentos da etapa anterior.",
  "Planejar a etapa que começa."];
const IO = [
  { n: "Entradas", t: "Entradas do processo", d: "Oportunidades de mercado para um novo produto e as restrições e oportunidades tecnológicas identificadas." },
  { n: "Saídas", t: "Saídas do processo", d: "Produtos que podem ser avaliados, selecionados, comprados e utilizados pelas pessoas." }
];
const VIEWS = { lateral: { yaw: 0, pitch: 0, pk: 0 }, tres: { yaw: .5, pitch: .23, pk: 1 }, corte: { yaw: 1.22, pitch: .12, pk: .8 } };
/* casulo dos princípios: um cilindro no eixo do processo; TH = quanto os planos de transição passam do funil */
const CZ = { x0: -7.5, x1: 103.5, r: 25.5 }, TH = 4.2, TDX = [-1.35, 0, 1.35];
const IOX = [-18.5, -8.5, 104.5, 114.5];

function hull(p) { /* cadeia monotônica */
  p = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  lo.pop(); up.pop(); return lo.concat(up);
}
/* projeção: pk = 0 é vista plana (a figura do livro), pk = 1 é perspectiva */
function mkP(c) {
  const cw = Math.cos(c.yaw), sw = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch), zm = c.zm || 1, px = c.px || 0, py = c.py || 0;
  const P = (x, y, z) => { const X = x - c.cx, Y = y - c.cy, x1 = X * cw + z * sw, z1 = -X * sw + z * cw, y2 = Y * cp - z1 * sp, z2 = Y * sp + z1 * cp, k = DP / (DP - c.pk * z2); return [W / 2 + (c.ox + c.s * x1 * k) * zm + px, H / 2 + (c.oy - c.s * y2 * k) * zm + py, z2]; };
  P.cw = cw; P.sw = sw; P.cp = cp; P.sp = sp; return P;
}
/* enquadra o modelo inteiro (foco < 0) ou uma etapa na cena, para qualquer ângulo */
function box(pts, m, cap) {
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
  for (const p of pts) { u0 = Math.min(u0, p[0]); u1 = Math.max(u1, p[0]); v0 = Math.min(v0, p[1]); v1 = Math.max(v1, p[1]); }
  u0 -= W / 2; u1 -= W / 2; v0 -= H / 2; v1 -= H / 2;
  const s = Math.min((W - m[0] - m[1]) / (u1 - u0), (H - m[2] - m[3]) / (v1 - v0), cap);
  return { s, ox: (m[0] - m[1]) / 2 - s * (u0 + u1) / 2, oy: (m[2] - m[3]) / 2 - s * (v0 + v1) / 2 };
}
function fit(yaw, pitch, pk, foco) {
  const k = foco, cam = { yaw, pitch, pk, s: 1, ox: 0, oy: 0, cx: k < 0 ? 48 : k * LE + LE / 2, cy: 0 }, P = mkP(cam), ax = Math.abs(P.sw);
  const anel = (x, n, pts) => { const r = rad(x); for (let j = 0; j < n; j++) { const a = TAU * j / n; pts.push(P(x, r * Math.cos(a), r * Math.sin(a))); } };
  const plano = (x, pts) => { const h = rad(x) + TH; for (const y of [-h, h]) for (const z of [-h, h]) pts.push(P(x, y, z)); };
  let r;
  if (k < 0) { /* de lado, o casulo inteiro; quase de frente, só os funis (o casulo passa a envolver a cena) */
    const t = sm((ax - .55) / .35), io = [P(IOX[0], 0, 0), P(IOX[3], 0, 0)], pa = io.slice(), pb = io.slice();
    for (const x of [CZ.x0, CZ.x1]) for (let j = 0; j < 20; j++) { const a = TAU * j / 20; pa.push(P(x, CZ.r * Math.cos(a), CZ.r * Math.sin(a))); }
    for (let i = 0; i <= 4; i++) anel(i * LE, 12, pb);
    for (let i = 1; i <= 3; i++) plano(i * LE, pb);
    const A = box(pa, [66, 52, 10, 10], 99), B = box(pb, [70, 60, 58, 30], 99);
    r = { s: A.s + (B.s - A.s) * t, ox: A.ox + (B.ox - A.ox) * t, oy: A.oy + (B.oy - A.oy) * t };
  } else { const pts = []; for (const x of [k * LE, (k + 1) * LE]) { anel(x, 16, pts); if (x > 0 && x < 4 * LE) plano(x, pts); else pts.push(P(x, -(rad(x) + TH), 0), P(x, rad(x) + TH, 0)); }
    r = box(pts, ax > .8 ? [215, 215, 66, 16] : [150, 196, 66, 18], 20); }
  cam.s = r.s; cam.ox = r.ox; cam.oy = r.oy; return cam;
}

function init(root) {
  if (root.dataset.ok) return; root.dataset.ok = "1";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, cine = root.hasAttribute("data-cine");
  const ICN = cine && typeof ICS !== "undefined" ? ICS : null, ATK = typeof LV_ET !== "undefined" ? Object.keys(LV_ET).map(k => LV_ET[k].at.map(a => LV_AT[a].ic)) : [];
  const st = { view: "lateral", foco: -1, sel: null, prog: calm ? 1 : 0, run: null, vis: { pr: true, e: [true, true, true, true], esp: true, tr: true, io: true } };
  const fa = [0, 0, 0, 0];
  const c = fit(0, 0, 0, -1); c.zm = 1; c.px = 0; c.py = 0;
  let tour = 0, intro = 0, tw = null, raf = 0, last = 0, pkGo = false, lastOrd = "", zT = 1, zA = null;

  /* controles de cima */
  const bar = Hm("div", "m3d-bar", root);
  const gV = Hm("div", "ar-modos", bar), bV = {};
  [["lateral", "Lateral"], ["tres", "3D"], ["corte", "Corte"]].forEach(([k, t]) => { const b = Hm("button", null, gV, t); b.type = "button"; bV[k] = b; b.addEventListener("click", () => { st.view = k; pkGo = false; vai(1300); marca(); }); });
  const gN = Hm("div", "ar-modos", bar);
  const bPrev = Hm("button", null, gN, "‹ Etapa anterior"), bAll = Hm("button", null, gN, "Modelo inteiro"), bNext = Hm("button", null, gN, "Próxima etapa ›"), bTour = Hm("button", null, gN, "Percorrer");
  [bPrev, bAll, bNext, bTour].forEach(b => b.type = "button");
  bPrev.addEventListener("click", () => { tourOff(); passo(-1); }); bNext.addEventListener("click", () => { tourOff(); passo(1); });
  bAll.addEventListener("click", () => { tourOff(); inteiro(); });
  bTour.addEventListener("click", () => { if (tour) { tourOff(); return; } tudo(true); tour = performance.now(); bTour.textContent = "Parar"; bTour.classList.add("on"); if (st.view === "lateral" || !st.view) st.view = "tres"; selEtapa(0, true); req(); });
  const gX = Hm("div", "ar-modos", bar), bAmp = Hm("button", null, gX, "Ampliar"); bAmp.type = "button";
  bAmp.addEventListener("click", () => { if (!window.arModal) return; if (root.closest(".ar-modal")) window.arModal.close(); else window.arModal.open(root, "Modelo", "Modelo de concepção de produtos assistivos"); });
  document.addEventListener("armodal", e => { if (e.detail.node === root) bAmp.textContent = e.detail.open ? "Reduzir" : "Ampliar"; });

  /* cena */
  const wrap = Hm("div", "m3d-cena", root);
  const svg = S("svg", { viewBox: "0 0 " + W + " " + H, role: "group", "aria-label": "Modelo de concepção de produtos assistivos, em três dimensões. Arraste para girar e use a roda do mouse para aproximar." }, wrap);
  Hm("span", "m3d-dica", wrap, "Arraste para girar · roda do mouse aproxima · clique em qualquer elemento");
  const hit = (g, lab, fn, semTab) => { if (cine) return; if (!semTab) { g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", lab); } S("title", null, g).textContent = lab; const h = e => { tourOff(); fn(e); }; g.addEventListener("click", h); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); h(e); } }); };
  /* casulo dos princípios */
  const gCz = S("g", { class: "cz" }, svg), pCzF = S("path", { class: "czf" }, gCz), pCzH = S("path", { class: "cxh" }, gCz), pCz = S("path", { class: "cx" }, gCz);
  hit(gCz, "Casulo dos princípios de concepção, em forma de cilindro", () => { st.sel = { t: "c" }; info({ t: "Princípios de concepção", x: "Os três princípios envolvem o processo inteiro como um casulo: valem para todas as etapas e servem de critério nas avaliações entre elas. Clique em cada princípio no alto do modelo.", bs: PR.map((p, i) => ({ t: "Princípio " + (i + 1), f: () => selPr(i) })) }); marca(); });
  /* sombra dos funis no fundo do casulo */
  const gSh = S("g", { class: "shs" }, svg), pSh = ET.map(e => { const p = S("path", { class: "sh" }, gSh); p.style.setProperty("--sc", e.c); return p; });
  /* entradas e saídas */
  const gIO = IO.map((o, i) => { const g = S("g", { class: "io" }, svg); S("rect", { class: "hh" }, g); S("path", { class: "ln" }, g); S("path", { class: "pt" }, g); S("text", { class: "halo", "text-anchor": i ? "start" : "end" }, g).textContent = o.n; hit(g, o.t, () => { st.sel = { t: "io", k: i }; info({ t: o.t, x: o.d }); marca(); }); return g; });
  /* transições */
  const gT = [0, 1, 2].map(i => { const g = S("g", { class: "gt" }, svg); const o = { g, p: [S("path", { class: "pl" }, g), S("path", { class: "pl" }, g), S("path", { class: "pl" }, g)], c: S("path", { class: "sc" }, g), h: S("path", { class: "gh" }, g) }; hit(g, "Atividades de transição entre " + ET[i].n + " e " + ET[i + 1].n, () => { st.sel = { t: "t", k: i }; info({ t: "Transição · " + ET[i].n + " e " + ET[i + 1].n, x: "Marco de controle entre as duas etapas: três planos que cortam o processo inteiro. As três primeiras atividades são da equipe que termina; as duas últimas, da equipe que começa. As equipes se encontram nas atividades 2, 3 e 4, e as espirais das duas etapas se sobrepõem aqui.", l: TRL, bs: [{ t: "‹ " + ET[i].n, f: () => selEtapa(i) }, { t: ET[i + 1].n + " ›", f: () => selEtapa(i + 1) }] }); marca(); }); return o; });
  /* etapas */
  const gEs = S("g", null, svg); gT.forEach(o => gEs.appendChild(o.g));
  const gE = ET.map((e, k) => {
    const g = S("g", { class: "st" }, gEs); g.style.setProperty("--sc", e.c);
    const o = { g, at: [], rc: [], sb: [], sf: [] };
    o.b = S("path", { class: "b" }, g);
    for (let i = 0; i < NL; i++) o.sb.push(S("path", { class: "sp", "fill-opacity": (.04 + .14 * (i + .5) / NL).toFixed(3) }, g));
    o.rb = S("path", { class: "rb" }, g); o.hb = S("path", { class: "hb esp" }, g);
    for (let i = 0; i < NL; i++) o.sf.push(S("path", { class: "sp", "fill-opacity": (.05 + .27 * (i + .5) / NL).toFixed(3) }, g));
    o.rf = S("path", { class: "rf" }, g); o.re = S("path", { class: "re" }, g);
    o.hh = S("path", { class: "hx esp" }, g); o.hf = S("path", { class: "hf esp" }, g); o.rg = cine ? S("path", { class: "rg esp" }, g) : null; o.rn = S("path", { class: "rn esp" }, g);
    hit(o.b, "Etapa " + (k + 1) + ": " + e.n, () => selEtapa(k));
    hit(o.hh, "Espiral de atividades da etapa " + e.n, () => { if (st.foco !== k) selEtapa(k); else selEsp(k); });
    e.at.forEach((a, j) => { const p = S("path", { class: "rc esp" }, g); hit(p, "Atividade: " + a[0], ev => { ev.stopPropagation(); selAtiv(k, j); }, true); o.rc.push(p); });
    e.at.forEach((a, j) => {
      const ga = S("g", { class: "at esp" }, g), w = a[0].length * CH;
      const tb = S("rect", { class: "tgb", y: -8.5, height: 17, rx: 2, width: f(w + 13) }, ga); S("rect", { class: "hh", x: -9.5, y: -9.5, width: 19, height: 19 }, ga);
      const bx = S("rect", { class: "bx", rx: 1.6 }, ga), nu = S("text", { class: "nu", "text-anchor": "middle", y: 3.8 }, ga); nu.textContent = j + 1;
      const an = S("text", { class: "an", y: 3.8, textLength: f(w), lengthAdjust: "spacing" }, ga); an.textContent = a[0];
      hit(ga, "Atividade: " + a[0], ev => { ev.stopPropagation(); selAtiv(k, j); });
      const ig = ICN && ATK[k] && ICN[ATK[k][j]] ? S("g", { class: "ig" }, ga) : null; if (ig) ig.innerHTML = ICN[ATK[k][j]];
      o.at.push({ g: ga, tb, bx, nu, an, w, ig, amp: 0 });
    });
    o.nm = S("text", { class: "nm halo", "text-anchor": "middle" }, g); o.nm.textContent = e.n;
    return o;
  });
  /* princípios */
  const gP = PR.map((p, i) => { const g = S("g", { class: "pr" }, svg); S("rect", { class: "hh", x: -98, y: -15, width: 196, height: 34 }, g); const t = S("text", { class: "halo", "text-anchor": "middle" }, g); S("tspan", { x: 0, y: 0 }, t).textContent = p.l[0]; S("tspan", { x: 0, y: 13 }, t).textContent = p.l[1]; hit(g, p.t, () => selPr(i));
    if (ICN) { S("rect", { class: "pb", x: -11, y: -11, width: 22, height: 22, rx: 2 }, g); const ig = S("g", { class: "ig", transform: "translate(-7.5,-7.5) scale(.625)" }, g); ig.innerHTML = ICN[["gema", "bifurca", "blocos"][i]] || ""; }
    return g; });

  /* camadas: apagar e trazer de volta cada elemento */
  const lay = Hm("div", "ar-modos m3d-cam", root); Hm("span", "m3d-rot", lay, "Apagar ou voltar");
  const bL = [];
  const cam = (t, get, set, cor) => { const b = Hm("button", null, lay, t); b.type = "button"; if (cor) b.style.setProperty("--bc", cor); b.addEventListener("click", () => { set(!get()); marca(); req(); }); bL.push([b, get]); };
  cam("Princípios", () => st.vis.pr, v => st.vis.pr = v);
  ET.forEach((e, k) => cam(e.n, () => st.vis.e[k], v => st.vis.e[k] = v, e.c));
  cam("Espiral", () => st.vis.esp, v => st.vis.esp = v);
  cam("Transições", () => st.vis.tr, v => st.vis.tr = v);
  cam("Entradas e saídas", () => st.vis.io, v => st.vis.io = v);
  function tudo(v) { st.vis.pr = st.vis.esp = st.vis.tr = st.vis.io = v; st.vis.e = [v, v, v, v]; marca(); req(); }
  const bT = Hm("button", "m3d-aux", lay, "Tudo"), bNd = Hm("button", "m3d-aux", lay, "Nada"); bT.type = bNd.type = "button";
  bT.addEventListener("click", () => tudo(true)); bNd.addEventListener("click", () => tudo(false));
  const out = Hm("div", "ar-out m3d-out", root); out.setAttribute("aria-live", "polite");

  function info(o) {
    out.textContent = ""; out.style.setProperty("--ic", o.c || "#d9d9d9"); out.classList.add("tem");
    Hm("strong", "m3d-t", out, o.t); Hm("span", "m3d-x", out, o.x);
    if (o.l) { const ol = Hm("ol", "m3d-l", out); o.l.forEach(t => Hm("li", null, ol, t)); }
    if (o.bs) { const d = Hm("div", "m3d-bs", out); o.bs.forEach(b => { const bt = Hm("button", null, d, b.t); bt.type = "button"; if (b.on) bt.classList.add("on"); bt.addEventListener("click", () => { tourOff(); b.f(); }); }); }
    if (o.a) { const a = Hm("a", "ar-ir", out, "Abrir a aula " + o.a[1] + " →"); a.href = "#aula-" + o.a[0]; }
  }
  function geral() { info({ t: "Modelo de concepção de produtos assistivos", x: "Quatro etapas em funil, as duas primeiras abrindo e as duas últimas fechando, atravessadas por uma espiral de atividades e separadas por atividades de transição. Em volta de tudo, o casulo dos três princípios. Comece por uma etapa.", bs: ET.map((e, k) => ({ t: e.n, f: () => selEtapa(k) })) }); }
  function inteiro() { st.sel = null; focar(-1); geral(); marca(); }
  function selPr(i) { st.sel = { t: "p", k: i }; st.vis.pr = true; info({ t: PR[i].t, x: PR[i].d, bs: PR.map((p, j) => ({ t: "Princípio " + (j + 1), on: j === i, f: () => selPr(j) })) }); marca(); }
  function selEtapa(k, auto) { const e = ET[k]; st.sel = { t: "e", k }; if (!st.vis.e[k]) st.vis.e[k] = true; focar(k); info({ c: e.c, t: e.tipo + " · " + e.n, x: e.x, bs: e.at.map((a, j) => ({ t: (j + 1) + " " + a[0], f: () => selAtiv(k, j) })).concat([{ t: "A espiral", f: () => selEsp(k) }]) }); marca(); }
  function selEsp(k) { const e = ET[k]; st.sel = { t: "h", k }; st.vis.esp = true; if (st.foco !== k) focar(k); info({ c: e.c, t: "Espiral de atividades · " + e.n, x: "Dentro da etapa, as atividades específicas não acontecem uma vez só: elas se repetem em ciclos até o resultado ser satisfatório. Vistas em corte, as voltas são círculos que passam pelas quatro atividades; com o tempo, viram uma espiral. Nas pontas, a espiral encolhe enquanto a da etapa vizinha já cresce: essa sobreposição é a engenharia simultânea.", bs: [{ t: "Ver em corte", f: () => { st.view = "corte"; vai(1300); marca(); } }, { t: "Ver de lado", f: () => { st.view = "lateral"; vai(1300); marca(); } }, { t: "Ver em 3D", f: () => { st.view = "tres"; vai(1300); marca(); } }, { t: "‹ Voltar à etapa", f: () => selEtapa(k) }] }); marca(); req(); }
  function selAtiv(k, j) { const e = ET[k], a = e.at[j]; st.sel = { t: "a", k, j }; st.vis.esp = true; st.vis.e[k] = true; if (st.foco !== k) focar(k); info({ c: e.c, t: e.n + " · atividade " + (j + 1) + " · " + a[0], x: a[3] + " A atividade volta a cada volta da espiral: os pontos marcados mostram onde ela se repete.", a: [a[1], a[2]], bs: e.at.map((b, i) => ({ t: (i + 1) + " " + b[0], on: i === j, f: () => selAtiv(k, i) })) }); marca(); req(); }
  function passo(d) { const o = [-1, 0, 1, 2, 3], i = (o.indexOf(st.foco) + d + 5) % 5; if (o[i] < 0) inteiro(); else selEtapa(o[i]); }
  function tourOff() { if (!tour) return; tour = 0; st.run = null; bTour.textContent = "Percorrer"; bTour.classList.remove("on"); req(); }
  function marca() {
    const s = st.sel, fk = st.foco;
    for (const k in bV) bV[k].classList.toggle("on", st.view === k);
    bAll.classList.toggle("on", fk < 0);
    bL.forEach(([b, g]) => { const v = g(); b.classList.toggle("on", v); b.setAttribute("aria-pressed", v); });
    svg.classList.toggle("sem-esp", !st.vis.esp);
    gCz.classList.toggle("off", !st.vis.pr); gCz.classList.toggle("on", !!s && s.t === "c"); gCz.classList.toggle("dim", fk >= 0);
    gP.forEach((g, i) => { g.classList.toggle("off", !st.vis.pr); g.classList.toggle("on", !!s && s.t === "p" && s.k === i); g.classList.toggle("dim", fk >= 0); });
    gIO.forEach((g, i) => { g.classList.toggle("off", !st.vis.io); g.classList.toggle("on", !!s && s.t === "io" && s.k === i); g.classList.toggle("dim", fk >= 0 && !(i ? fk === 3 : fk === 0)); });
    gE.forEach((o, k) => { o.g.classList.toggle("off", !st.vis.e[k]); o.g.classList.toggle("on", !!s && (s.t === "e" || s.t === "a" || s.t === "h") && s.k === k); o.g.classList.toggle("dim", fk >= 0 && fk !== k); o.g.classList.toggle("foco", fk === k);
      pSh[k].classList.toggle("off", !st.vis.e[k]); pSh[k].classList.toggle("dim", fk >= 0 && fk !== k);
      o.at.forEach((m, j) => m.g.classList.toggle("on", !!s && s.t === "a" && s.k === k && s.j === j)); o.rc.forEach((p, j) => p.classList.toggle("on", !!s && s.t === "a" && s.k === k && s.j === j)); });
    gT.forEach((o, i) => { o.g.classList.toggle("off", !st.vis.tr); o.g.classList.toggle("on", !!s && s.t === "t" && s.k === i); o.g.classList.toggle("dim", fk >= 0 && i !== fk && i !== fk - 1); });
  }

  /* câmera */
  function alvo() {
    const v = VIEWS[st.view] || c; let yaw = v.yaw, pitch = v.pitch, pk = v.pk;
    if (st.view === "corte" && st.foco >= 0) { yaw = Math.PI / 2; pitch = 0; pk = .55; }
    return Object.assign(fit(yaw, pitch, pk, st.foco), { zm: 1, px: 0, py: 0 });
  }
  function vai(dur, extra) {
    const a = Object.assign({}, c), b = alvo(); zT = 1; zA = null;
    if (calm || !dur) { Object.assign(c, b); if (extra) extra(1); tw = null; req(); return; }
    tw = { t0: performance.now(), dur, a, b, extra }; req();
  }
  function focar(k) {
    const prev = st.foco; st.foco = k;
    let extra = null, dur = 1250;
    if (!tour && prev >= 0 && k >= 0 && prev !== k) { const g0 = prev + .5, g1 = k + .5; dur = 1400 + 350 * Math.abs(k - prev); extra = u => { if (!tour) st.run = u >= 1 ? null : g0 + (g1 - g0) * u; }; }
    else if (!tour) st.run = null;
    if (tour) dur = 1700;
    vai(dur, extra);
  }
  function req() { if (!raf) raf = requestAnimationFrame(frame); }
  function refit() { const t = fit(c.yaw, c.pitch, c.pk, st.foco); c.s = t.s; c.ox = t.ox; c.oy = t.oy; c.cx = t.cx; c.cy = t.cy; }
  function frame(now) {
    raf = 0; let more = false; const dt = last ? Math.min(60, now - last) : 16; last = now;
    if (tw) { const u = clamp((now - tw.t0) / tw.dur, 0, 1), e = ease(u); for (const k in tw.b) c[k] = tw.a[k] + (tw.b[k] - tw.a[k]) * e; if (tw.extra) tw.extra(e); if (u < 1) more = true; else tw = null; }
    if (pkGo) { if (c.pk < 1) { c.pk = Math.min(1, c.pk + dt / 380); more = true; } else if (!dn) pkGo = false; }
    if ((dn && moved) || pkGo) refit();
    /* aproximação pedida pela roda do mouse: desliza até o alvo, com o ponto sob o cursor parado */
    if (!(tw && "zm" in tw.b) && Math.abs(zT - c.zm) > 1e-4) { const z0 = c.zm, z1 = Math.abs(zT - z0) < .004 ? zT : z0 + (zT - z0) * (1 - Math.exp(-dt / 80)), a = zA || [W / 2, H / 2], mx = W / 2 * (z1 - 1), my = H / 2 * (z1 - 1);
      c.px = clamp(a[0] - W / 2 - (a[0] - W / 2 - c.px) * z1 / z0, -mx, mx); c.py = clamp(a[1] - H / 2 - (a[1] - H / 2 - c.py) * z1 / z0, -my, my); c.zm = z1; more = true; }
    if (intro) { const u = clamp((now - intro) / 2600, 0, 1); st.prog = ease(u); if (u < 1) more = true; else intro = 0; }
    if (tour) {
      if (!root.isConnected || !svg.getClientRects().length) tourOff();
      else { const g = (now - tour - 1100) / 3900; st.run = g < 0 ? null : Math.min(g, 4); if (g >= 4.12) { tourOff(); inteiro(); } else { const k = clamp(Math.floor(g), 0, 3); if (k !== st.foco) selEtapa(k, true); more = true; } }
    }
    for (let k = 0; k < 4; k++) { const tg = st.foco === k ? 1 : 0, d = tg - fa[k]; if (Math.abs(d) < .004) fa[k] = tg; else { fa[k] += d * (1 - Math.exp(-dt / 170)); more = true; } }
    draw(); if (more) req(); else last = 0;
  }

  /* desenho */
  const sq = (q, h) => "M" + f(q[0] - h) + "," + f(q[1] - h) + "h" + f(2 * h) + "v" + f(2 * h) + "h" + f(-2 * h) + "Z";
  function draw() {
    const P = mkP(c), cw = P.cw, sw = P.sw, cp = P.cp, sp = P.sp;
    const zax = x => (-c.cy) * sp + (-(x - c.cx) * sw) * cp;
    const axial = Math.abs(sw) > .8, F = Math.max(fa[0], fa[1], fa[2], fa[3]); svg.classList.toggle("axial", axial); svg.classList.toggle("afoco", axial && st.foco >= 0);
    /* casulo: cilindro no eixo do processo (de lado, vira o retângulo da figura do livro) */
    { const N = 56, r0 = [], r1 = []; for (let j = 0; j <= N; j++) { const an = TAU * j / N, y = CZ.r * Math.cos(an), z = CZ.r * Math.sin(an); r0.push(P(CZ.x0, y, z)); r1.push(P(CZ.x1, y, z)); }
      const ln = r => "M" + r.map(p => f(p[0]) + "," + f(p[1])).join("L"), dH = ln(hull(r0.concat(r1))) + "Z", d = dH + ln(r0) + ln(r1);
      pCz.setAttribute("d", d); pCzH.setAttribute("d", d); pCzF.setAttribute("d", dH); gSh.style.opacity = clamp(c.pk * 1.5 - .25, 0, 1).toFixed(2); }
    /* entradas e saídas */
    gIO.forEach((g, i) => { const a = P(IOX[i * 2], 0, 0), b = P(IOX[i * 2 + 1], 0, 0), t = P(i ? IOX[3] + 1.6 : IOX[0] - 1.6, 0, 0), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
      g.children[1].setAttribute("d", "M" + f(a[0]) + "," + f(a[1]) + "L" + f(b[0]) + "," + f(b[1]));
      g.children[2].setAttribute("d", "M" + f(b[0]) + "," + f(b[1]) + "L" + f(b[0] - ux * 9 - uy * 4.5) + "," + f(b[1] - uy * 9 + ux * 4.5) + "L" + f(b[0] - ux * 9 + uy * 4.5) + "," + f(b[1] - uy * 9 - ux * 4.5) + "Z M" + f(a[0] - 3) + "," + f(a[1] - 3) + "h6v6h-6Z");
      const tx = g.children[3]; tx.setAttribute("x", f(t[0])); tx.style.opacity = (i ? t[0] > W - 34 : t[0] < 46) ? 0 : 1; tx.setAttribute("y", f(t[1] + 4));
      const x0 = Math.min(a[0], t[0]) - (i ? 4 : 62), x1 = Math.max(b[0], t[0]) + (i ? 50 : 4), yy = Math.min(a[1], b[1], t[1]) - 14, y1 = Math.max(a[1], b[1], t[1]) + 14; const r = g.children[0]; r.setAttribute("x", f(x0)); r.setAttribute("y", f(yy)); r.setAttribute("width", f(x1 - x0)); r.setAttribute("height", f(y1 - yy)); });
    /* etapas, da mais distante para a mais próxima */
    const ord = gE.map((o, k) => [zax(k * LE + LE / 2), o.g, "e" + k]).concat(gT.map((o, i) => [zax((i + 1) * LE) + 1e-3, o.g, "t" + i])).sort((a, b) => a[0] - b[0]), key = ord.map(o => o[2]).join("");
    if (key !== lastOrd) { lastOrd = key; ord.forEach(o => gEs.appendChild(o[1])); }
    gE.forEach((o, k) => {
      const xa = k * LE + GAP, xb = (k + 1) * LE - GAP, ra = rad(xa), rb = rad(xb), NR = 5, NG = 44, fk = fa[k], sel = st.sel;
      /* anéis e contorno */
      const hp = []; let dF = "", dB = "", dE = "";
      for (let i = 0; i < NR; i++) { const x = xa + (xb - xa) * i / (NR - 1), r = rad(x), zc = zax(x), end = i === 0 || i === NR - 1; let pv = P(x, r, 0);
        for (let j = 1; j <= NG; j++) { const an = TAU * j / NG, q = P(x, r * Math.cos(an), r * Math.sin(an)), sg = "M" + f(pv[0]) + "," + f(pv[1]) + "L" + f(q[0]) + "," + f(q[1]); if (end) { dE += sg; hp.push(q); } else if ((pv[2] + q[2]) / 2 >= zc) dF += sg; else dB += sg; pv = q; } }
      const hu = hull(hp); o.b.setAttribute("d", "M" + hu.map(p => f(p[0]) + "," + f(p[1])).join("L") + "Z"); o.rf.setAttribute("d", dF); o.rb.setAttribute("d", dB); o.re.setAttribute("d", dE);
      /* superfície em faixas, com luz: metade de trás antes da espiral, metade da frente depois */
      const dr = (rb - ra) / (xb - xa), nn = Math.hypot(dr, 1), dS = []; for (let i = 0; i < 2 * NL; i++) dS.push("");
      for (let j = 0; j < NSG; j++) { const a0 = TAU * j / NSG - .006, a1 = TAU * (j + 1) / NSG + .006, am = TAU * (j + .5) / NSG, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        const p0 = P(xa, ra * c0, ra * s0), p1 = P(xb, rb * c0, rb * s0), p2 = P(xb, rb * c1, rb * s1), p3 = P(xa, ra * c1, ra * s1);
        const nX = -dr / nn, nY = Math.cos(am) / nn, nZ = Math.sin(am) / nn, vx = nX * cw + nZ * sw, vz1 = -nX * sw + nZ * cw, vy = nY * cp - vz1 * sp, vz = nY * sp + vz1 * cp;
        const lit = vx * LX + vy * LY + vz * LZ, fr = vz > 0, lv = Math.min(NL - 1, Math.floor(Math.max(0, fr ? lit : -lit) * NL));
        dS[(fr ? NL : 0) + lv] += "M" + f(p0[0]) + "," + f(p0[1]) + "L" + f(p1[0]) + "," + f(p1[1]) + "L" + f(p2[0]) + "," + f(p2[1]) + "L" + f(p3[0]) + "," + f(p3[1]) + "Z"; }
      for (let i = 0; i < NL; i++) { o.sb[i].setAttribute("d", dS[i]); o.sf[i].setAttribute("d", dS[NL + i]); }
      /* espiral */
      const ta = k > 0 ? -OV : 0, tb0 = k < 3 ? 1 + OV : 1, lp = clamp(st.prog * 4 - k, 0, 1), tb = ta + (tb0 - ta) * lp, NH = 260; let hF = "", hB = "", hA = "", pv = null, pvf = false;
      if (lp > 0) for (let i = 0; i <= NH; i++) { const t = ta + (tb - ta) * i / NH, h3 = hx(k, t), q = P(h3[0], h3[1], h3[2]), fr = q[2] >= zax(h3[0]);
        if (pv) { const sg = "M" + f(pv[0]) + "," + f(pv[1]) + "L" + f(q[0]) + "," + f(q[1]); if (fr || pvf) hF += sg; else hB += sg; hA += (i === 1 ? "M" + f(pv[0]) + "," + f(pv[1]) : "") + "L" + f(q[0]) + "," + f(q[1]); } pv = q; pvf = fr; }
      o.hf.setAttribute("d", hF); o.hb.setAttribute("d", hB); o.hh.setAttribute("d", hA);
      /* destaque que corre pela espiral na passagem entre etapas */
      let dR = ""; if (st.run != null) { const t1 = clamp(st.run - k, ta, tb0), t0 = clamp(st.run - k - .2, ta, tb0); if (t1 > t0) for (let i = 0; i <= 44; i++) { const h3 = hx(k, t0 + (t1 - t0) * i / 44), q = P(h3[0], h3[1], h3[2]); dR += (i ? "L" : "M") + f(q[0]) + "," + f(q[1]); } }
      o.rn.setAttribute("d", dR); if (o.rg) o.rg.setAttribute("d", dR);
      /* atividades: a cada volta da espiral elas se repetem */
      const cen = P(k * LE + LE / 2, 0, 0);
      o.rc.forEach((p, j) => { let d = ""; if (fk > .02) { const on = sel && sel.t === "a" && sel.k === k && sel.j === j; for (let m = 0; m <= NV; m++) { const t = (j / 4 - .375 + m) / NV; if (t < .01 || t > Math.min(tb, .995)) continue; const h3 = hx(k, t); d += sq(P(h3[0], h3[1], h3[2]), on ? 3.6 : 2.1); } } p.setAttribute("d", d); p.style.opacity = f(fk); });
      const mk = o.at.map((m, j) => { const t = (j + .5) / 4, h3 = hx(k, t); return { m, t, h3, q: P(h3[0], h3[1], h3[2]), lf: false }; });
      if (fk > .5) { /* rótulo à direita; passa para a esquerda se bater em outro */
        const pl = mk.map(a => [a.q[0] - 9.5, a.q[1] - 9.5, a.q[0] + 9.5, a.q[1] + 9.5]), bate = r => pl.some(p => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1]);
        mk.slice().sort((a, b) => b.q[0] - a.q[0]).forEach(a => { const w = a.m.w + 13, R = [a.q[0] + 11.5, a.q[1] - 9, a.q[0] + 11.5 + w, a.q[1] + 9], L = [a.q[0] - 11.5 - w, a.q[1] - 9, a.q[0] - 11.5, a.q[1] + 9], pf = axial && a.q[0] < cen[0] - 30 ? [L, R] : [R, L];
          const ch = bate(pf[0]) && !bate(pf[1]) ? pf[1] : pf[0]; a.lf = ch === L; pl.push(ch); }); }
      mk.forEach(a => { const m = a.m, q = a.q, sz = (6 + 11 * fk) * (1 + m.amp), lo = clamp((fk - .5) / .5, 0, 1);
        if (m.ig) { const e = sz * .7 / 24; m.ig.setAttribute("transform", "translate(" + (-12 * e).toFixed(2) + "," + (-12 * e).toFixed(2) + ") scale(" + e.toFixed(3) + ")"); m.ig.style.opacity = f(clamp((fk - .45) / .4, 0, 1)); }
        m.g.setAttribute("transform", "translate(" + f(q[0]) + "," + f(q[1]) + ")"); m.g.classList.toggle("tras", q[2] < zax(a.h3[0]) - .01); m.g.classList.toggle("nao", a.t > tb); m.g.classList.toggle("mini", fk < .5);
        m.bx.setAttribute("x", f(-sz / 2)); m.bx.setAttribute("y", f(-sz / 2)); m.bx.setAttribute("width", f(sz)); m.bx.setAttribute("height", f(sz)); m.bx.setAttribute("rx", f(.5 + 1.2 * fk));
        m.nu.style.opacity = f(clamp((fk - .45) / .4, 0, 1)); m.tb.style.opacity = m.an.style.opacity = f(lo);
        m.tb.setAttribute("x", f(a.lf ? -(11.5 + m.w + 13) : 11.5)); m.an.setAttribute("x", f(a.lf ? -(18 + m.w) : 18)); });
      { let hx0 = 1e9, hx1 = -1e9, hy0 = 1e9; for (const p of hu) { hx0 = Math.min(hx0, p[0]); hx1 = Math.max(hx1, p[0]); hy0 = Math.min(hy0, p[1]); }
        const nx = (hx0 + hx1) / 2, ny = Math.max(56, hy0 - 9);
        o.nm.setAttribute("x", f(cen[0] + (nx - cen[0]) * fk)); o.nm.setAttribute("y", f(cen[1] + 4.5 + (ny - cen[1] - 4.5) * fk)); }
      /* sombra no fundo curvo do casulo */
      { const q = [], M = 6, yb = z => -Math.sqrt(Math.max(0, CZ.r * CZ.r - z * z));
        for (let i = 0; i <= M; i++) { const x = xa + (xb - xa) * i / M, r = rad(x); q.push(P(x, yb(r), r)); }
        for (let i = 1; i < M; i++) { const z = rb * (1 - 2 * i / M); q.push(P(xb, yb(z), z)); }
        for (let i = M; i >= 0; i--) { const x = xa + (xb - xa) * i / M, r = rad(x); q.push(P(x, yb(r), -r)); }
        for (let i = 1; i < M; i++) { const z = -ra * (1 - 2 * i / M); q.push(P(xa, yb(z), z)); }
        pSh[k].setAttribute("d", "M" + q.map(p => f(p[0]) + "," + f(p[1])).join("L") + "Z"); }
    });
    /* transições: três planos iguais em cada passagem, que cortam o funil inteiro */
    gT.forEach((o, i) => { const xb = (i + 1) * LE, h = rad(xb) + TH, NC = 40; let dO = "", dC = "";
      TDX.forEach((dx, n) => { const x = xb + dx, q = [P(x, -h, -h), P(x, -h, h), P(x, h, h), P(x, h, -h)], d = "M" + q.map(p => f(p[0]) + "," + f(p[1])).join("L") + "Z"; o.p[n].setAttribute("d", d); dO += d;
        const r = rad(x); for (let j = 0; j <= NC; j++) { const an = TAU * j / NC, p = P(x, r * Math.cos(an), r * Math.sin(an)); dC += (j ? "L" : "M") + f(p[0]) + "," + f(p[1]); } });
      o.h.setAttribute("d", dO); o.c.setAttribute("d", dC); });
    /* princípios: afastados entre si quando a vista os aproxima; presos no alto com foco ou em corte */
    { const q = PR.map(p => P(p.x, CZ.r - 3.4, 0)), xs = q.map(p => p[0]), mid = (xs[0] + xs[1] + xs[2]) / 3, MG = 204, pin = Math.max(F, sm((Math.abs(sw) - .55) / .35), sm((c.zm - 1.04) / .4)); const g = Math.min(Math.abs(xs[1] - xs[0]), Math.abs(xs[2] - xs[1]));
      if (g < MG) { if (g < 1) { xs[0] = mid - MG; xs[1] = mid; xs[2] = mid + MG; } else { const k = MG / g; for (let i = 0; i < 3; i++) xs[i] = mid + (xs[i] - mid) * k; } }
      const lo = Math.min(xs[0], xs[1], xs[2]), hi = Math.max(xs[0], xs[1], xs[2]), sh = lo < 102 ? 102 - lo : hi > W - 102 ? W - 102 - hi : 0;
      if (cine) gP.forEach((gp, i) => gp.setAttribute("transform", "translate(" + f(q[i][0]) + "," + f(q[i][1]) + ")"));
      else gP.forEach((gp, i) => { const x = xs[i] + sh, y = Math.max(20, q[i][1]), px = W * (.17 + .33 * i); gp.setAttribute("transform", "translate(" + f(x + (px - x) * pin) + "," + f(y + (20 - y) * pin) + ")"); }); }
  }

  /* girar arrastando */
  let dn = null, moved = false;
  svg.addEventListener("pointerdown", e => { if (e.button) return; dn = { x: e.clientX, y: e.clientY, yaw: c.yaw, pitch: c.pitch }; moved = false; });
  addEventListener("pointermove", e => { if (!dn) return; const dx = e.clientX - dn.x, dy = e.clientY - dn.y; if (!moved && Math.hypot(dx, dy) < 5) return;
    if (!moved) { moved = true; svg.classList.add("drag"); tw = null; pkGo = true; if (!tour) st.run = null; if (st.view) { st.view = ""; marca(); } }
    c.yaw = clamp(dn.yaw + dx * .006, -Math.PI / 2, Math.PI / 2); c.pitch = clamp(dn.pitch + dy * .005, -.6, 1.1); req(); });
  const solta = () => { if (!dn) return; dn = null; svg.classList.remove("drag"); if (moved) setTimeout(() => { moved = false; }, 0); };
  addEventListener("pointerup", solta); addEventListener("pointercancel", solta);
  svg.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
  svg.addEventListener("dblclick", () => { st.view = "tres"; vai(900); marca(); });

  /* roda do mouse: aproxima e afasta em torno do cursor; com Shift (ou rolagem lateral), gira.
     Se a página já vinha rolando, ou se o modelo já está inteiro e o pedido é afastar, a rolagem fica com a página. */
  let wOut = 0, wIn = 0;
  addEventListener("wheel", e => { if (!svg.contains(e.target)) wOut = performance.now(); }, { capture: true, passive: true });
  svg.addEventListener("wheel", e => {
    const now = performance.now(), un = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1, lat = Math.abs(e.deltaX) > Math.abs(e.deltaY), d = (lat ? e.deltaX : e.deltaY) * un, gira = lat || e.shiftKey;
    if (!d) return;
    if (!e.ctrlKey && now - wOut < 380) { wOut = now; return; }
    const fim = !gira && d > 0 && zT <= 1.001;
    if (fim && !e.ctrlKey && now - wIn > 320) { wOut = now; return; }
    e.preventDefault(); e.stopPropagation(); wIn = now; if (fim) return;
    tourOff(); if (tw && "zm" in tw.b) { delete tw.b.zm; delete tw.b.px; delete tw.b.py; zT = c.zm; }
    if (gira) { tw = null; if (st.view) { st.view = ""; marca(); } if (!tour) st.run = null; pkGo = true; c.yaw = clamp(c.yaw + clamp(d, -160, 160) * .0022, -Math.PI / 2, Math.PI / 2); refit(); req(); return; }
    const m = svg.getScreenCTM(); if (m) { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); zA = [clamp(q.x, 0, W), clamp(q.y, 0, H)]; }
    zT = clamp(zT * Math.exp(-clamp(d, -240, 240) * (e.ctrlKey ? .012 : .0017)), 1, 6); req();
  }, { passive: false });

  /* entrada: da figura clássica para o 3D, com a espiral se desenhando */
  geral(); marca(); draw();
  if (cine) { svg.setAttribute("aria-hidden", "true"); st.prog = 1; root.m3d = { c, st, fa, W, H, LE, svg, draw, marca, hx, rad, fit, P: () => mkP(c), amp: (k, j, v) => { gE[k].at[j].amp = v; } }; return; }
  if (calm) { st.view = "tres"; Object.assign(c, alvo()); marca(); draw(); }
  else if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting && e.intersectionRatio > .35)) { io.disconnect(); setTimeout(() => { intro = performance.now(); if (st.view === "lateral" && st.foco < 0) { st.view = "tres"; vai(2400); marca(); } else req(); }, 500); } }, { threshold: [.35, .6] }); io.observe(svg); }
  else { st.prog = 1; st.view = "tres"; Object.assign(c, alvo()); marca(); draw(); }
}
window.M3D = { init: root => (root || document).querySelectorAll("[data-m3d]").forEach(init) };
})();
