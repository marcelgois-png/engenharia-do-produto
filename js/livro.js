/* Figuras e tabelas nomeadas como no livro "Concepção de Produtos Assistivos" (Marcel de Gois Pinto, Editora UFPB, 2022).
   Nada aqui copia a imagem do livro: cada figura é redesenhada no visual do site, com os mesmos elementos e rótulos.
   Página = página impressa do livro. Carrega depois de icones.js e antes de conteudo.js. */
const LEG = (tipo, n, tit, pag) => `<p class="ar-fl"><b>${tipo} ${n}</b><span>${tit}</span>${pag ? `<i>Livro, p. ${pag}</i>` : ""}</p>`;
const LEGA = (tipo, tit) => `<p class="ar-fl aula"><b>${tipo} da aula</b><span>${tit}</span></p>`;

/* as quatro etapas e as quatro atividades de cada uma (Figuras 28, 37, 45 e 52), no sentido horário a partir do alto */
const LV_ET = {
  des: { n: "Descoberta", cor: "var(--a2)", corte: "A", fig: 28, pag: 136, at: ["entregas", "usuarios", "conexos", "contexto"] },
  def: { n: "Definição", cor: "var(--a1)", corte: "B", fig: 37, pag: 151, at: ["funcional", "ergo", "altern", "arq"] },
  dev: { n: "Desenvolvimento", cor: "var(--a3)", corte: "C", fig: 45, pag: 167, at: ["detalhe", "fornec", "otim", "doc"] },
  dis: { n: "Distribuição", cor: "var(--a4)", corte: "D", fig: 52, pag: 178, at: ["fab", "emb", "vendas", "pos"] }
};
/* cada atividade: rótulo no anel, aula e tópico onde está, e o quadro de entradas, tarefas e saídas do livro.
   ent = [rótulo, de onde vem]; tar = [rótulo, tópico da aula ou null] */
const LV_AT = {
  entregas: { et: "des", anel: ["Determinação", "das entregas"], nome: "Determinar entregas", aula: "05", top: -1, ic: "alvo", fig: 29, pag: 137, tit: "Etapa de Descoberta: a determinação de entregas",
    d: "Decidir que apoio o produto deve dar a um grupo de usuários, a partir das classes da ISO 9999, e chegar às famílias e plataformas de produtos.",
    ent: [["Classificações de PA", "iso"], ["Caracterização das PCD", "cif"]],
    tar: [["Caracterizar a utilização", 1], ["Determinar famílias de PA", 0], ["Aspectos legais e normativos", 2], ["Determinar plataformas de PA", 3]],
    sai: ["Famílias de PA", "Plataformas de PA"] },
  usuarios: { et: "des", anel: ["Caracterização", "dos usuários"], nome: "Caracterizar usuários", aula: "06", top: -1, ic: "pessoa", fig: 32, pag: 142, tit: "Etapa de Descoberta: caracterização dos usuários",
    d: "Aprofundar o conhecimento sobre as pessoas com deficiência que vão usar o produto: necessidades, desejos e expectativas.",
    ent: [["Famílias de PA", "entregas"], ["Plataformas de PA", "entregas"]],
    tar: [["Identificar aspectos médicos", 0], ["Observar a PCD utilizando o PA", 1], ["Dialogar com usuários potenciais", 2], ["Identificar fatores pessoais", 3]],
    sai: ["Necessidades das PCD", "Desejos das PCD"] },
  conexos: { et: "des", anel: ["Análise de PA", "relacionados"], nome: "Análise de produtos conexos", aula: "07", top: -1, ic: "lupa", fig: 33, pag: 144, tit: "Etapa de Descoberta: análise de produtos conexos",
    d: "Pesquisar, organizar e decompor os produtos que já existem, para aprender com o que eles acertam e com o que erram.",
    ent: [["Famílias e plataformas de PA", "entregas"], ["Necessidades e desejos das PCD", "usuarios"], ["Bases de dados sobre PA", "ext"]],
    tar: [["Pesquisar PA e outros produtos", 0], ["Organizar produtos selecionados", 1], ["Decompor o produto em estrutura", 2], ["Analisar produtos selecionados", 3]],
    sai: ["Melhoria dos PA atuais", "Análise da arquitetura", "Personalização da oferta"] },
  contexto: { et: "des", anel: ["Contexto", "de utilização"], nome: "Contexto de utilização", aula: "08", top: -1, ic: "pino", fig: 36, pag: 149, tit: "Etapa de Descoberta: contexto de utilização",
    d: "Levantar o que cerca o uso do produto: o ambiente, as tecnologias, as relações entre as pessoas e os serviços e políticas.",
    ent: [["Famílias e plataformas de PA", "entregas"], ["Necessidades e desejos das PCD", "usuarios"]],
    tar: [["Ambiente e modificações", 0], ["Produtos e tecnologia", 1], ["Relações e atitudes", 2], ["Serviços e políticas", 3]],
    sai: ["Análise do contexto de utilização do PA"] },
  funcional: { et: "def", anel: ["Modelagem", "funcional"], nome: "Modelagem funcional", aula: "09", top: -1, ic: "engrenagem", fig: 38, pag: 153, tit: "Etapa de Definição: modelagem funcional",
    d: "Modelar o que o produto faz: funções de transformação, adicionais e estruturais.",
    ent: [["Famílias e plataformas de PA", "entregas"], ["Estrutura genérica", "conexos"], ["Dimensões de valor", "valor"], ["Contexto tangível", "contexto"]],
    tar: [["Análise detalhada das exigências das PCD", 0], ["Delimitação das funções de transformação", 1], ["Delimitação das funções adicionais", 2], ["Delimitação das funções estruturais", 3]],
    sai: ["Modelo técnico do PA"] },
  ergo: { et: "def", anel: ["Ergonomia", "e estética"], nome: "Ergonomia e estética", aula: "10", top: -1, ic: "corpo", fig: 40, pag: 156, tit: "Etapa de Definição: ergonomia e estética",
    d: "Modelar como a pessoa se relaciona com o produto: ergonomia física e cognitiva, estética e significado.",
    ent: [["Modelo técnico do PA", "funcional"], ["Dimensões de valor", "valor"], ["Contexto intangível", "contexto"]],
    tar: [["Análise detalhada das exigências das PCD", 0], ["Ergonomia física", 1], ["Ergonomia cognitiva", 2], ["Funções semânticas do PA", 3]],
    sai: ["Requisitos ergonômicos", "Diretrizes estéticas"] },
  altern: { et: "def", anel: ["Alternativas", "de solução"], nome: "Alternativas de solução", aula: "11", top: 0, ic: "bifurca", fig: 41, pag: 159, tit: "Etapa de Definição: alternativas de solução",
    d: "Cruzar as funções, estudar como os sistemas interagem e criar alternativas de solução que avançam juntas.",
    ent: [["Modelo técnico do PA", "funcional"], ["Requisitos ergonômicos", "ergo"], ["Diretrizes estéticas", "ergo"], ["Dimensões de valor", "valor"]],
    tar: [["Interseção entre tipos de função", 0], ["Interação entre diferentes sistemas", 1], ["Criação de alternativas de solução", 2], ["Compromisso entre as diferentes soluções", 2]],
    sai: ["Alternativas de solução para o PA"] },
  arq: { et: "def", anel: ["Arquiteturas", "para o produto"], nome: "Arquiteturas para o PA", aula: "11", top: 3, ic: "blocos", fig: 43, pag: 163, tit: "Etapa de Definição: arquitetura do produto",
    d: "Organizar os elementos do produto em conjuntos físicos: módulos, interfaces e posições relativas.",
    ent: [["Modelo técnico do PA", "funcional"], ["Requisitos ergonômicos", "ergo"], ["Diretrizes estéticas", "ergo"], ["Dimensões de valor", "valor"], ["Alternativas de solução", "altern"]],
    tar: [["Definição dos módulos", null], ["Definição das interfaces", null], ["Definição das localizações relativas dos módulos do PA", null], ["Fixar e comparar alternativas para a arquitetura do PA", null]],
    sai: ["Alternativas de solução para o PA"] },
  detalhe: { et: "dev", anel: ["Detalhamento", "dos sistemas"], nome: "Detalhamento dos sistemas", aula: "12", top: 0, ic: "lapis", fig: 46, pag: 169, tit: "Etapa de Desenvolvimento: detalhar os sistemas",
    d: "Definir os parâmetros de cada componente e decidir o que fabricar, comprar ou reutilizar.",
    ent: [["Alternativas de conceitos para o PA", "altern"], ["Arquiteturas propostas para o PA", "arq"], ["Dimensões de valor", "valor"]],
    tar: [["Análise da arquitetura, dos módulos e demais aspectos", null], ["Decisões sobre fabricação própria ou compra de componentes", null], ["Reutilização de componentes fabricados internamente", null], ["Projeto de componentes de fabricação interna", null]],
    sai: ["Projeto dos componentes", "Definição de peças a fabricar", "Definição de peças a comprar", "Convergência de alternativas"] },
  fornec: { et: "dev", anel: ["Envolver", "fornecedores"], nome: "Envolvimento de fornecedores", aula: "12", top: 1, ic: "maos", fig: 48, pag: 171, tit: "Etapa de Desenvolvimento: envolver fornecedores",
    d: "Trazer os fornecedores cedo para o projeto, porque eles respondem por várias partes da composição e do desempenho do produto.",
    ent: [["Alternativas de conceitos para o PA", "altern"], ["Arquiteturas propostas para o PA", "arq"], ["Dimensões de valor", "valor"], ["Definição de peças a comprar", "detalhe"]],
    tar: [["Análise da rede de fornecedores", null], ["Análise das alternativas para o PA", null], ["Reutilização do projeto de componentes", null], ["Projeto dos componentes comprados", null]],
    sai: ["Avaliação de fornecedores", "Reutilização de componentes", "Projeto de componentes", "Convergência de alternativas"] },
  otim: { et: "dev", anel: ["Otimização", "do produto"], nome: "Otimização do produto", aula: "12", top: 2, ic: "ciclo", fig: 50, pag: 175, tit: "Etapa de Desenvolvimento: otimização do produto",
    d: "Integrar as peças, prototipar, testar e refinar até o produto responder às exigências.",
    ent: [["Projeto de componentes", "detalhe"], ["Dimensões de valor", "valor"], ["Amostras de componentes", "forn"]],
    tar: [["Integração entre peças compradas e fabricadas", null], ["Prototipagem funcional e testes", null], ["Análise do PA relativamente à resposta às exigências", null], ["Refinamento final dos detalhes do PA", null]],
    sai: ["Características finais do PA", "Relatórios de avaliação do projeto"] },
  doc: { et: "dev", anel: ["Documentação", "do produto"], nome: "Documentação do produto", aula: "12", top: 3, ic: "documento", fig: 51, pag: 177, tit: "Etapa de Desenvolvimento: documentar o produto",
    d: "Reunir os documentos que a fabricação, os fornecedores, a certificação e os usuários vão usar.",
    ent: [["Características finais do PA", "otim"], ["Relatórios de avaliação do projeto", "otim"]],
    tar: [["Documentos para fabricação e montagem", null], ["Documentos para fornecedores", null], ["Documentos para certificação e patentes", null], ["Documentação para usuários", null]],
    sai: ["Documentação completa do PA"] },
  fab: { et: "dis", anel: ["Fabricação", "e montagem"], nome: "Fabricação e montagem", aula: "13", top: 0, ic: "fabrica", fig: 53, pag: 180, tit: "Etapa de fabricação: fabricação e montagem",
    d: "Definir as operações de fabricação e montagem, a tecnologia da planta e as pessoas que o processo exige.",
    ent: [["Documentação completa do PA", "doc"], ["Relatórios de avaliação", "otim"], ["Dimensões de valor", "valor"]],
    tar: [["Operações necessárias e sua sequência", null], ["Atualização tecnológica da planta fabril", null], ["Habilidades humanas necessárias", null], ["Reorganização do sistema sociotécnico", null]],
    sai: ["Processo de fabricação do PA", "Processo de montagem do PA"] },
  emb: { et: "dis", anel: ["Embalagem", "e logística"], nome: "Embalagem e logística", aula: "13", top: 1, ic: "pacote", fig: 55, pag: 183, tit: "Etapa de Distribuição: embalagem e logística",
    d: "Projetar a embalagem, o processo de embalar, os canais de distribuição e os procedimentos logísticos.",
    ent: [["Documentação completa do PA", "doc"], ["Relatórios de avaliação", "otim"], ["Dimensões de valor", "valor"], ["Fabricação e montagem", "fab"]],
    tar: [["Projeto das embalagens", null], ["Projeto do processo de embalagem do PA", null], ["Definição dos canais de distribuição", null], ["Definição dos procedimentos logísticos", null]],
    sai: ["Sistema de embalagem", "Sistema de distribuição"] },
  vendas: { et: "dis", anel: ["Abordagem", "de vendas"], nome: "Abordagem de vendas", aula: "13", top: 2, ic: "etiqueta", fig: 57, pag: 185, tit: "Etapa de Distribuição: abordagem de vendas",
    d: "Definir os canais de venda, os serviços ligados ao produto, a formação de quem vende e a publicidade.",
    ent: [["Fabricação e montagem", "fab"], ["Embalagem e distribuição", "emb"], ["Dimensões de valor", "valor"]],
    tar: [["Definir os canais de vendas", null], ["Serviços ligados ao PA", null], ["Formação dos atores da venda", null], ["Publicidade do produto", null]],
    sai: ["Processo de vendas", "Serviços ligados ao PA"] },
  pos: { et: "dis", anel: ["Monitorar", "o pós-venda"], nome: "Monitoramento pós-venda", aula: "13", top: 3, ic: "conversa", fig: 58, pag: 187, tit: "Etapa de Distribuição: monitoramento pós-venda",
    d: "Acompanhar o produto em uso e a manutenção, e trazer o que se aprende para os próximos projetos.",
    ent: [["Fabricação e montagem", "fab"], ["Embalagem e distribuição", "emb"], ["Dados de vendas", "vendas"], ["Documentação completa do PA", "doc"]],
    tar: [["Criação de canais de comunicação", null], ["Processo de manutenção de PA", null], ["Oficinas de co-design e bricolagem", null], ["Propostas a serem incorporadas em novos PA", null]],
    sai: ["Melhoria contínua"] }
};
/* origens que não são atividades do modelo */
const LV_OR = {
  iso: ["da classificação da ISO 9999, vista na aula 01.", "Abrir a aula 01|#aula-01"],
  cif: ["da CIF e dos modelos de deficiência, vistos na aula 03.", "Abrir a aula 03|#aula-02"],
  valor: ["do princípio 1, a concepção centrada no valor para o usuário (aula 05).", "Abrir a aula 05|#aula-04"],
  ext: ["de fora do projeto: catálogos, bases de patentes e o mercado.", ""],
  forn: ["dos fornecedores, que enviam amostras para os testes.", ""]
};
const LV_NA = id => { const a = (typeof AULAS !== "undefined") && AULAS.find(x => x.id === id); return a ? a.n : id; };
/* para onde aponta uma atividade, vista da aula em que o leitor está */
const LV_IR = (k, aula) => { const A = LV_AT[k]; return A.aula === aula && A.top >= 0 ? `Ir ao tópico ${LV_NA(aula)}.${A.top + 1}|k:${A.top}` : (A.aula === aula ? "" : `Abrir a aula ${LV_NA(A.aula)}|#aula-${A.aula}`); };
const LV_E = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/* Entradas, tarefas e saídas de uma atividade (16 figuras do livro, uma por atividade) */
const ETS = k => {
  const A = LV_AT[k], E = LV_ET[A.et], n = LV_NA(A.aula);
  const ent = A.ent.map(([t, o]) => {
    const txt = LV_AT[o] ? `${t}: vem da atividade ${LV_AT[o].nome}, da etapa de ${LV_ET[LV_AT[o].et].n}.` : `${t}: vem ${LV_OR[o][0]}`;
    const l = LV_AT[o] ? LV_IR(o, A.aula) : LV_OR[o][1];
    return `<li><button type="button" data-i="${LV_E(txt)}" data-l="${LV_E(l)}">${t}</button></li>`;
  }).join("");
  const tar = A.tar.map(([t, g]) => g == null ? `<li><span>${t}</span></li>` : `<li><button type="button" data-go="${g}"><small>${n}.${g + 1}</small>${t}</button></li>`).join("");
  const usa = Object.keys(LV_AT).filter(x => x !== k && LV_AT[x].ent.some(e => e[1] === k));
  const sai = A.sai.map(t => {
    const txt = usa.length ? `${t}: é entrada para ${usa.map(x => LV_AT[x].nome + " (aula " + LV_NA(LV_AT[x].aula) + ")").join(", ")}.` : `${t}: o que se aprende com o produto em uso volta para a Descoberta dos próximos projetos.`;
    const l = usa.map(x => LV_IR(x, A.aula)).filter((v, i, a) => v && a.indexOf(v) === i).slice(0, 3).join(";");
    return `<li><button type="button" data-i="${LV_E(txt)}" data-l="${LV_E(l)}">${t}</button></li>`;
  }).join("");
  const dica = A.tar.some(t => t[1] != null) ? "Clique numa entrada para ver de onde ela vem, numa tarefa para ir ao tópico e numa saída para ver quem a usa." : "Clique numa entrada para ver de onde ela vem e numa saída para ver quem a usa.";
  return `<figure class="ar-liv ar-ets" data-liv style="--gc:${E.cor}"><div class="ets-g"><div class="ets-c ets-e"><h6>Entradas</h6><ul>${ent}</ul></div><i class="ets-s" aria-hidden="true"><b></b></i><div class="ets-c ets-t"><h6>${A.nome}</h6><ol>${tar}</ol></div><i class="ets-s" aria-hidden="true"><b></b></i><div class="ets-c ets-o"><h6>Saídas</h6><ul>${sai}</ul></div></div><p class="ar-out" aria-live="polite">${dica}</p>${LEG("Figura", A.fig, A.tit, A.pag)}</figure>`;
};

/* Anel das quatro atividades de uma etapa, com o corte do modelo à esquerda (Figuras 28, 37, 45 e 52) */
let LV_N = 0;
const ANEL = (ek, cur, aula) => {
  const E = LV_ET[ek], id = "lvS" + (++LV_N), ki = Object.keys(LV_ET).indexOf(ek), cy = 140;
  const hs = [[10, 15], [16, 27], [27, 15], [14, 9]];
  const mini = hs.map((h, i) => { const x0 = 22 + i * 45, x1 = x0 + 41; return `<path class="mm${i === ki ? " on" : ""}" d="M${x0} ${cy - h[0]}L${x1} ${cy - h[1]}V${cy + h[1]}L${x0} ${cy + h[0]}z"/>`; }).join("");
  const sx = 22 + ki * 45 + 20.5;
  const P = [[430, 6], [566, 104], [430, 216], [294, 104]];
  const at = E.at.map((k, i) => {
    const A = LV_AT[k], [x, y] = P[i], l = LV_IR(k, aula);
    const txt = `${A.nome}: ${A.d[0].toLowerCase() + A.d.slice(1)}`;
    return `<g data-i="${LV_E(txt)}" data-l="${LV_E(l)}"${k === cur ? ' class="cur on"' : ""}><rect class="hit" x="${x - 62}" y="${y - 4}" width="124" height="66"/><rect class="ib" x="${x - 14}" y="${y}" width="28" height="28" rx="2.1"/><g class="ig" transform="translate(${x - 9} ${y + 5}) scale(.75)">${ICS[A.ic] || ""}</g><text x="${x}" y="${y + 44}" text-anchor="middle">${A.anel[0]}</text><text x="${x}" y="${y + 57}" text-anchor="middle">${A.anel[1]}</text></g>`;
  }).join("");
  const R = 92, pt = a => { const r = a * Math.PI / 180; return [(430 + R * Math.cos(r)).toFixed(1), (cy + R * Math.sin(r)).toFixed(1)]; };
  const arcos = [[-60, -24], [24, 60], [120, 156], [204, 240]].map(([a, b]) => { const p = pt(a), q = pt(b); return `<path class="ln" d="M${p[0]} ${p[1]}A${R} ${R} 0 0 1 ${q[0]} ${q[1]}" marker-start="url(#${id})" marker-end="url(#${id})"/>`; }).join("");
  const c0 = LV_AT[cur];
  const ini = c0 ? `${c0.nome}: ${c0.d[0].toLowerCase() + c0.d.slice(1)}` : "Clique numa atividade.";
  return `<figure class="ar-liv ar-anel" data-liv style="--gc:${E.cor}"><svg viewBox="0 0 640 282" role="img" aria-label="As quatro atividades da etapa de ${E.n}, ligadas entre si, e o corte ${E.corte} do modelo"><defs><marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="mk" d="M0 1 9 5 0 9z"/></marker></defs>${mini}<path class="ln ct" d="M${sx} ${cy - 46}V${cy + 46}"/><text class="sm" x="${sx}" y="${cy - 53}" text-anchor="middle">${E.corte}</text><text class="sm" x="${sx}" y="${cy + 63}" text-anchor="middle">${E.corte}</text><path class="ln" d="M222 14V268"/><text class="sm" x="234" y="26">${E.corte} – ${E.corte}</text><path class="ln" d="M430 ${cy - 62}V${cy + 62}" marker-start="url(#${id})" marker-end="url(#${id})"/><path class="ln" d="M352 ${cy}H508" marker-start="url(#${id})" marker-end="url(#${id})"/>${arcos}${at}</svg><p class="ar-out tem vn" aria-live="polite" style="--ic:color-mix(in srgb,var(--gc) 45%,transparent)">${ini}</p>${LEG("Figura", E.fig, "Atividades específicas da Etapa de " + E.n, E.pag)}</figure>`;
};

/* põe o anel e os quadros no começo dos tópicos certos; chamado depois de carregado todo o conteúdo */
const LV_APLICA = () => {
  if (typeof CONTEUDO === "undefined" || LV_APLICA.ok) return; LV_APLICA.ok = true;
  const ini = (id, k, html) => { if (CONTEUDO[id] && CONTEUDO[id][k] != null) CONTEUDO[id][k] = html + CONTEUDO[id][k]; };
  const lead = (ek, k) => `<p>Esta aula trata da atividade <b>${LV_AT[k].nome.toLowerCase()}</b>, da etapa de <b>${LV_ET[ek].n}</b>. As quatro atividades da etapa se alimentam umas das outras. Clique nas outras para ver do que tratam.</p>`;
  [["05", "entregas"], ["06", "usuarios"], ["07", "conexos"], ["08", "contexto"], ["09", "funcional"], ["10", "ergo"]].forEach(([id, k]) => ini(id, 0, lead(LV_AT[k].et, k) + ANEL(LV_AT[k].et, k, id) + ETS(k)));
  ini("11", 0, `<p>Esta aula trata de duas atividades da etapa de <b>Definição</b>: as <b>alternativas de solução</b>, nos três primeiros tópicos, e as <b>arquiteturas para o produto</b>, no último.</p>` + ANEL("def", "altern", "11") + ETS("altern"));
  ini("11", 3, ETS("arq"));
  [["12", "dev"], ["13", "dis"]].forEach(([id, ek]) => {
    LV_ET[ek].at.forEach((k, i) => ini(id, i, (i ? "" : `<p>A etapa de <b>${LV_ET[ek].n}</b> tem quatro atividades, uma por tópico desta aula. Clique em cada uma.</p>` + ANEL(ek, k, id)) + ETS(k)));
  });
};
