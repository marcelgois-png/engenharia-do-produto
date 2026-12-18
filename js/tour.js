/* Página inicial: percurso animado pelo modelo de concepção de produtos assistivos, sem nada escrito.
   Usa o mesmo desenho do modelo 3D da aula 05 (js/modelo3d.js, modo cine) e só comanda a câmera:
   figura de lado, 3D, corte de cada etapa, as quatro atividades (com um vídeo curto em cada uma),
   as passagens entre etapas e, no fim, a volta ao começo. Desenhado ao vivo no navegador. */
(function () {
"use strict";
const hero = document.getElementById("hero");
if (!hero || !window.M3D || typeof LV_ET === "undefined") return;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eio = t => .5 - .5 * Math.cos(Math.PI * t);
/* um vídeo por atividade, na ordem das etapas: VIDEOS_TOUR[etapa][atividade], em js/dados.js */
const CLIPES = (typeof VIDEOS_TOUR !== "undefined" && VIDEOS_TOUR) || [[], [], [], []];
const ETK = Object.keys(LV_ET), ATV = ETK.map(e => LV_ET[e].at);
const DUR = 3500;

let wrap, root, ctl, pop, vid, ln, cr, raf = 0, on = false, T = 0, last = 0, tw = [], aberto = null, vKey = "", ms = 0, frz = false, lento = 0, mdt = 16;
const S = { prog: 1, run: -1, f0: 0, f1: 0, f2: 0, f3: 0, amp: 0 };
const cam = { x: 48, y: 0, z: 0, yaw: 0, pitch: 0, pk: 0, s: 6, ax: .5, ay: .53 };

const painel = document.getElementById("panel");
function geo() { const r = wrap.getBoundingClientRect(), w = r.width || 1, h = r.height || 1, q = Math.min(w / ctl.W, h / ctl.H), port = h > w * 1.05 || w < 760;
  /* em tela estreita o menu ocupa o alto: a cena usa a área livre abaixo dele */
  const top = port && painel ? clamp(painel.getBoundingClientRect().bottom - r.top, 0, h * .5) : 0;
  return { w, h, q, ox: (w - ctl.W * q) / 2, oy: (h - ctl.H * q) / 2, port, Y: v => (top + v * (h - top)) / h }; }

/* enquadramentos */
const V = {
  lado: () => { const g = geo(); return { x: 48, y: 0, z: 0, yaw: 0, pitch: 0, pk: 0, s: Math.min(6, g.h / g.q * .5 / 51), ax: .5, ay: g.port ? g.Y(.45) : .54 }; },
  tres: () => { const g = geo(); return { x: 48, y: 0, z: 0, yaw: .52, pitch: .24, pk: 1, s: Math.min(6.4, g.h / g.q * .5 / 44), ax: .5, ay: g.port ? g.Y(.45) : .55 }; },
  corte: k => { const g = geo(), r = ctl.rad((k + (k < 2 ? 1 : 0)) * ctl.LE) + 5; return { x: k * ctl.LE + ctl.LE / 2, y: 0, z: 0, yaw: Math.PI / 2, pitch: 0, pk: .55, s: Math.min(18, g.h / g.q * .8 / (2 * r), 700 / (2 * r)), ax: g.port ? .5 : .58, ay: g.port ? g.Y(.45) : .53 }; },
  perto: (k, j) => { const g = geo(), m = ctl.hx(k, (j + .5) / 4); return { x: m[0], y: m[1], z: m[2], yaw: (k % 2 ? -.5 : .6) + (j - 1.5) * .07, pitch: .22 + (j % 2 ? .05 : 0), pk: 1, s: g.port ? 13 : 16, ax: g.port ? .5 : .4, ay: g.port ? g.Y(.24) : .52 }; },
  passa: k => { const g = geo(); return { x: (k + 1) * ctl.LE, y: 0, z: 0, yaw: k % 2 ? -.95 : .95, pitch: .2, pk: 1, s: g.port ? 9 : 12.5, ax: g.port ? .5 : .56, ay: g.port ? g.Y(.45) : .53 }; }
};

/* animações sobre um relógio próprio, que para quando a página inicial sai da tela */
function to(o, b, dur, ez) { return new Promise(res => { const a = {}; for (const k in b) a[k] = o[k]; tw.push({ o, a, b, t0: T, dur: Math.max(1, dur), ez: ez || ease, res }); }); }
const wait = ms => to({}, {}, ms);
const foco = k => { ctl.st.foco = k; ctl.marca(); };
const sel = (k, j) => { ctl.st.sel = k == null ? null : { t: "a", k, j }; aberto = k == null ? null : [k, j]; ctl.marca(); };

function aplica() {
  const g = geo(), c = ctl.c, d = calm ? 0 : cam.pk;
  c.yaw = cam.yaw + d * .04 * Math.sin(T / 2300); c.pitch = cam.pitch + d * .016 * Math.sin(T / 3100 + 1); c.pk = cam.pk; c.cx = cam.x; c.cy = cam.y; c.s = cam.s; c.zm = 1; c.px = c.py = c.ox = c.oy = 0;
  const p = ctl.P()(cam.x, cam.y, cam.z);
  c.ox = (cam.ax * g.w - g.ox) / g.q - p[0]; c.oy = (cam.ay * g.h - g.oy) / g.q - p[1];
  ctl.st.prog = S.prog; ctl.st.run = S.run < 0 ? null : S.run;
  for (let k = 0; k < 4; k++) ctl.fa[k] = S["f" + k];
  if (aberto) ctl.amp(aberto[0], aberto[1], S.amp);
  ctl.draw();
  if (aberto && pop) { /* a janela do vídeo nasce no marcador da atividade */
    const m = ctl.hx(aberto[0], (aberto[1] + .5) / 4), q = ctl.P()(m[0], m[1], m[2]), mx = g.ox + q[0] * g.q, my = g.oy + q[1] * g.q, gap = g.port ? 30 : 46;
    const w = g.port ? Math.min(g.w * .9, 520) : clamp(g.w * .34, 300, 600), h = w * 9 / 16;
    const x = g.port ? (g.w - w) / 2 : mx + gap, y = g.port ? my + gap : clamp(my - h / 2, 60, g.h - h - 40);
    pop.style.setProperty("--w", w.toFixed(0) + "px"); pop.style.setProperty("--x", x.toFixed(1) + "px"); pop.style.setProperty("--y", y.toFixed(1) + "px");
    pop.style.transformOrigin = g.port ? (mx - x).toFixed(0) + "px 0" : "0 " + (my - y).toFixed(0) + "px";
    const b = 17 * (1 + S.amp) * g.q / 2 + 3;
    if (g.port) { ln.style.left = mx.toFixed(1) + "px"; ln.style.top = (my + b).toFixed(1) + "px"; ln.style.width = "1px"; ln.style.height = Math.max(0, gap - b).toFixed(1) + "px"; }
    else { ln.style.left = (mx + b).toFixed(1) + "px"; ln.style.top = my.toFixed(1) + "px"; ln.style.height = "1px"; ln.style.width = Math.max(0, gap - b).toFixed(1) + "px"; }
  }
}
function quadro(now) {
  raf = 0; if (!on) return;
  const dt = last ? Math.min(50, now - last) : 16; last = now; if (!frz) T += dt;
  /* máquina lenta: tira as superfícies translúcidas e fica só o traço */
  mdt += (dt - mdt) * .04; if (mdt > 36) { if (++lento === 150) wrap.classList.add("leve"); } else if (lento < 150) lento = 0;
  for (let i = 0; i < tw.length; i++) { const t = tw[i], u = clamp((T - t.t0) / t.dur, 0, 1), e = t.ez(u); for (const k in t.b) t.o[k] = t.a[k] + (t.b[k] - t.a[k]) * e; if (u >= 1) { tw.splice(i--, 1); t.res(); } }
  const t0 = performance.now(); aplica(); ms += (performance.now() - t0 - ms) * .05; raf = requestAnimationFrame(quadro);
}

/* crédito do vídeo aberto, na linha do rodapé (o único texto que o percurso mostra) */
let cred = null;
function credito() { if (!cr) return; if (cred) { cr.textContent = "Vídeo: " + cred[0] + " / Pexels"; cr.href = cred[1]; } else { cr.textContent = ""; cr.removeAttribute("href"); } }
/* vídeo da atividade: carrega antes, abre no marcador, fecha e o percurso segue */
function prepara(k, j) { const cl = CLIPES[k] && CLIPES[k][j]; if (!cl || calm) return; const key = k + "." + j; if (vKey === key) return; vKey = key; vid.src = cl.src + "#t=" + (cl.t || 0); vid.load(); }
async function video(k, j) {
  const cl = CLIPES[k] && CLIPES[k][j], key = k + "." + j, A = LV_AT[ATV[k][j]], au = typeof AULAS !== "undefined" && AULAS.find(a => a.id === A.aula);
  sel(k, j); pop.style.setProperty("--sc", LV_ET[ETK[k]].cor); ln.style.background = LV_ET[ETK[k]].cor;
  pop.href = "#aula-" + A.aula; pop.setAttribute("aria-label", "Abrir a aula " + (au ? au.n + ", " + au.t : A.aula) + ": " + A.nome);
  await to(S, { amp: .8 }, 440);
  let ok = false;
  if (cl) for (let i = 0; i < 14 && !(ok = vKey === key && vid.readyState >= 2 && !vid.seeking); i++) await wait(150);
  if (ok) {
    if (Math.abs(vid.currentTime - (cl.t || 0)) > 1) try { vid.currentTime = cl.t || 0; } catch (e) {}
    const p = vid.play(); if (p) p.catch(() => {});
    cred = [cl.autor, cl.link]; credito();
    pop.classList.add("on"); ln.classList.add("on");
    await wait(DUR);
    pop.classList.remove("on"); ln.classList.remove("on"); cred = null; credito();
    await wait(520); vid.pause();
  } else await wait(1100);
  await to(S, { amp: 0 }, 360); ctl.amp(k, j, 0); sel(null);
}

async function percurso() {
  for (;;) {
    /* 1. a figura do livro, de lado: a espiral se desenha da entrada à saída */
    foco(-1); sel(null); Object.assign(cam, V.lado()); S.prog = 0; S.run = 0; S.f0 = S.f1 = S.f2 = S.f3 = 0;
    await wait(600);
    await to(S, { prog: 1, run: 4 }, 4400, eio); S.run = -1;
    await wait(900);
    /* 2. gira para o 3D */
    await to(cam, V.tres(), 3000);
    await wait(700);
    for (let k = 0; k < 4; k++) {
      /* 3. corte da etapa: as quatro atividades em anel */
      prepara(k, 0); foco(k); S.run = k + .001;
      await Promise.all([to(cam, V.corte(k), 2500), to(S, { ["f" + k]: 1 }, 1800)]);
      await to(S, { run: k + .125 }, 1700, eio);
      /* 4. de perto, atividade por atividade, seguindo a espiral */
      for (let j = 0; j < 4; j++) {
        prepara(k, j);
        await Promise.all([to(cam, V.perto(k, j), j ? 1700 : 2300), j ? to(S, { run: k + (j + .5) / 4 }, 1500, eio) : null]);
        await video(k, j);
      }
      /* 5. passagem para a etapa seguinte: os três planos de transição */
      if (k < 3) { foco(-1); await Promise.all([to(cam, V.passa(k), 2400), to(S, { run: k + 1.03 }, 2200, eio), to(S, { ["f" + k]: 0 }, 1500)]); await wait(500); }
    }
    /* 6. saída do processo e volta ao modelo inteiro */
    foco(-1);
    await Promise.all([to(cam, V.tres(), 3000), to(S, { run: 4.12, f3: 0 }, 2400, eio)]); S.run = -1;
    await wait(1200);
    await to(cam, V.lado(), 3000);
    await wait(1200);
    /* 7. o fim leva ao começo: a espiral se recolhe até a entrada */
    S.run = 4; await to(S, { prog: 0, run: 0 }, 2600, eio); S.run = -1;
  }
}

function monta() {
  if (wrap) return;
  wrap = document.createElement("div"); wrap.className = "tour";
  root = document.createElement("div"); root.className = "m3d"; root.setAttribute("data-m3d", ""); root.setAttribute("data-cine", ""); wrap.appendChild(root);
  ln = document.createElement("i"); ln.className = "tour-ln"; wrap.appendChild(ln);
  pop = document.createElement("a"); pop.className = "tour-pop";
  vid = document.createElement("video"); vid.muted = true; vid.loop = true; vid.playsInline = true; vid.setAttribute("playsinline", ""); vid.preload = "metadata"; vid.setAttribute("aria-hidden", "true"); pop.appendChild(vid); wrap.appendChild(pop);
  hero.insertBefore(wrap, hero.firstChild);
  cr = document.getElementById("heroCr");
  window.M3D.init(wrap); ctl = root.m3d;
  if (calm) { Object.assign(cam, V.tres()); S.prog = 1; aplica(); addEventListener("resize", () => { if (on) { Object.assign(cam, V.tres()); aplica(); } }); }
  else percurso();
}
function start() {
  monta(); if (!ctl || on) return; on = true; wrap.hidden = false;
  credito();
  if (calm) { aplica(); return; }
  last = 0; if (pop.classList.contains("on")) { const p = vid.play(); if (p) p.catch(() => {}); }
  if (!raf) raf = requestAnimationFrame(quadro);
}
function stop() { if (!on) return; on = false; if (raf) cancelAnimationFrame(raf); raf = 0; if (vid) vid.pause(); if (wrap) wrap.hidden = true; }
document.addEventListener("visibilitychange", () => { if (!wrap || wrap.hidden) return; if (document.hidden) { on = false; if (raf) cancelAnimationFrame(raf); raf = 0; vid.pause(); } else if (!on) { wrap.hidden = true; start(); } });
window.TOUR = { start, stop, estado: () => ({ T, ms, S: Object.assign({}, S), cam: Object.assign({}, cam), aberto, on }), pula: d => { T += d; }, congela: v => { frz = v; } };
})();
