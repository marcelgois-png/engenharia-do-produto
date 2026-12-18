/* Ícones próprios do site (desenhados aqui, grade 24 x 24, traço fino).
   Uso dentro do conteúdo das aulas: ${IC("nome")}.
   Regra visual: o ícone sempre vem numa caixinha retangular (classe ar-ic). */
const ICS = {
  /* valor para o usuário (aula 05) */
  gema: '<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M9.5 4 8 9l4 11 4-11-1.5-5"/>',
  olho: '<path d="M2 12c3-4.7 6.5-7 10-7s7 2.3 10 7c-3 4.7-6.5 7-10 7s-7-2.3-10-7z"/><circle cx="12" cy="12" r="3"/>',
  retrato: '<rect x="4" y="3" width="16" height="18"/><circle cx="12" cy="9.5" r="3"/><path d="M6.5 21c0-4 2.4-6 5.5-6s5.5 2 5.5 6"/>',
  alvo: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5"/>',
  cursor: '<path d="M6 3l12 9-5.5 1 3 6.5-2.5 1.2-3-6.5L6 18z"/>',
  iguais: '<circle cx="5" cy="8" r="2.2"/><circle cx="12" cy="8" r="2.2"/><circle cx="19" cy="8" r="2.2"/><path d="M2 20v-3.5c0-2 1.2-3 3-3s3 1 3 3V20M9 20v-3.5c0-2 1.2-3 3-3s3 1 3 3V20M16 20v-3.5c0-2 1.2-3 3-3s3 1 3 3V20"/>',
  /* contexto: ambiente e modificações (aula 09) */
  ampulheta: '<path d="M6 3h12M6 21h12M7.5 3v3.5l4.5 5.5 4.5-5.5V3M7.5 21v-3.5l4.5-5.5 4.5 5.5V21"/>',
  clima: '<circle cx="7.5" cy="7" r="2.8"/><path d="M7.5 1v1.5M1.5 7H3M3.3 2.8l1 1M11.7 2.8l-1 1"/><path d="M7.5 20.5H18a3.5 3.5 0 0 0 .6-6.9 5 5 0 0 0-9.5-1.3 4.1 4.1 0 0 0-1.6 8.2z"/>',
  raio: '<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>',
  folha: '<path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z"/><path d="M4 20 15 9"/>',
  montanha: '<path d="M2 20 9 6l4.2 8 2.3-4L22 20z"/><path d="M6.8 10.5 9 12l2.2-1.5"/>',
  ondas: '<rect x="3" y="10.5" width="3" height="3"/><path d="M9.5 8c1.4 2.5 1.4 5.5 0 8M13.5 5.5c2.3 4 2.3 9 0 13M17.5 3c3.2 5.5 3.2 12.5 0 18"/>',
  grupo: '<circle cx="12" cy="8" r="3"/><path d="M6 20c0-4 2.5-6.5 6-6.5s6 2.5 6 6.5"/><circle cx="4.5" cy="10" r="2"/><path d="M1.5 18c0-2.5 1.2-4.2 3.5-4.5"/><circle cx="19.5" cy="10" r="2"/><path d="M22.5 18c0-2.5-1.2-4.2-3.5-4.5"/>',
  /* contexto: produtos e tecnologia */
  planta: '<rect x="3" y="3" width="18" height="18"/><path d="M3 10h18M10 3v18M10 15.5h11M15.5 15.5V21"/>',
  predio: '<path d="M5 21V3h9v18M14 9h5v12M2 21h20"/><path d="M8 7h3M8 11h3M8 15h3"/>',
  balao: '<path d="M3 4h18v12h-9l-5 4v-4H3z"/><path d="M7 8.5h10M7 11.5h6"/>',
  sacola: '<path d="M5 8h14l1 13H4z"/><path d="M9 11V6.5a3 3 0 0 1 6 0V11"/>',
  ingresso: '<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z"/><path d="M15 6v2M15 11v2M15 16v2"/>',
  livro: '<path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>',
  onibus: '<rect x="4" y="3" width="16" height="15"/><path d="M4 11h16M7 18v3M17 18v3M7 14.5h2.5M14.5 14.5H17M4 6.5h16"/>',
  /* contexto: serviços e políticas */
  casa: '<path d="M3 11.5 12 3l9 8.5M5 9.7V21h14V9.7M10 21v-6h4v6"/>',
  maos: '<circle cx="7" cy="5" r="2.2"/><circle cx="17" cy="5" r="2.2"/><path d="M7 8.5v7.5M17 8.5v7.5M7 10.5l5 2.5 5-2.5M7 16l-2 6M7 16l2 6M17 16l-2 6M17 16l2 6"/>',
  megafone: '<path d="M3 9.5v5h4l9 5V4.5l-9 5zM7 14.5l1.5 6h3l-1.4-5.2"/><path d="M19.5 9c1.2 1.8 1.2 4.2 0 6"/>',
  barras: '<path d="M3 3v18h18M8 17v-5M12.5 17V8M17 17v-8"/>',
  arvore: '<path d="M12 2.5 5.5 11H9l-4.5 6.5h15L15 11h3.5zM12 17.5V22"/>',
  pino: '<path d="M12 22s7-7.3 7-12.5a7 7 0 0 0-14 0C5 14.7 12 22 12 22z"/><rect x="10" y="7.5" width="4" height="4"/>',
  cruz: '<path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z"/>',
  /* funções de interação e de estrutura (aula 10) */
  punho: '<path d="M10 22V8a4.5 4.5 0 0 1 9 0v2.5"/><path d="M7 12.5h6M7 15.5h6M7 18.5h6"/>',
  aderencia: '<path d="M12 2v9.5M9 11.5h6l2 7H7zM2 18.5h20"/><path d="M5 18.5l-2 3.5M10 18.5l-2 3.5M15 18.5l-2 3.5M20 18.5l-2 3.5"/>',
  ciclo: '<path d="M4 11V6h14M15 3l3 3-3 3M20 13v5H6M9 15l-3 3 3 3"/>',
  alcance: '<path d="M2 12h20M6 8l-4 4 4 4M18 8l4 4-4 4"/><path d="M12 8.5v7"/>',
  chassi: '<path d="M5 21V8l6-5h8v18M5 13.5h14"/><path d="M3 21h4M17 21h4"/>',
  caixa: '<path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
  grade: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  /* funções de interação: cognição e prazer (aula 11) */
  chip: '<rect x="6" y="6" width="12" height="12"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  passos: '<rect x="2" y="9" width="5" height="6"/><rect x="9.5" y="9" width="5" height="6"/><rect x="17" y="9" width="5" height="6"/><path d="M7 12h2.5M14.5 12H17"/>',
  bifurca: '<path d="M2 12h6l5-6h8M8 12l5 6h8"/><path d="M18 3l3 3-3 3M18 15l3 3-3 3"/>',
  sentidos: '<path d="M2 14.5c3-4.3 6.5-6.5 10-6.5s7 2.2 10 6.5c-3 4.3-6.5 6.5-10 6.5s-7-2.2-10-6.5z"/><circle cx="12" cy="14.5" r="2.5"/><path d="M12 2v3M5.5 3.5 7 6M18.5 3.5 17 6"/>',
  corpo: '<circle cx="12" cy="4.5" r="2.5"/><path d="M5 9.5h14M12 9.5V15M12 15l-4 7M12 15l4 7"/>',
  conversa: '<path d="M2 3h12v8H8l-3 3v-3H2z"/><path d="M17 9h5v9h-3v3l-3-3h-6v-4"/>',
  coracao: '<path d="M12 21 3.5 12.5a5 5 0 0 1 7-7.1L12 7l1.5-1.6a5 5 0 0 1 7 7.1z"/>',
  bandeira: '<path d="M5 22V3M5 4h14l-3 4.5 3 4.5H5"/>',
  /* arquitetura do produto (aula 13) */
  trelica: '<path d="M2 20h20M4 20 12 5l8 15M8 12.5h8M8 12.5l4 7.5 4-7.5"/>',
  assento: '<path d="M7 3v18M7 13h10v8M4 21h6M14 21h6"/>',
  roda: '<circle cx="12" cy="11" r="8.5"/><circle cx="12" cy="11" r="2"/><path d="M12 2.5V9M12 13v6.5M3.5 11H10M14 11h6.5M1.5 20.5h21"/>',
  porca: '<path d="M12 2l8.5 5v10L12 22l-8.5-5V7z"/><circle cx="12" cy="12" r="3.5"/>',
  encaixe: '<path d="M3 7h7v3.5h3v3h-3V17H3z"/><path d="M13 14.5V17h8V7h-8v3.5"/>',
  blocos: '<rect x="3" y="3" width="18" height="18"/><path d="M3 12h18M12 3v9M8 12v9M16 12v9"/>',
  /* distribuição (aula 14) */
  lapis: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4M5 15l4 4"/>',
  fabrica: '<path d="M2 21V10l6 4v-4l6 4V4h6v17zM2 21h20"/><path d="M6 17.5h2M11 17.5h2M16 17.5h2"/>',
  chave: '<path d="M20.5 6.5a5 5 0 0 1-6.7 6L7 19.5 4.5 17l6.8-6.8a5 5 0 0 1 6-6.7l-3 3 .7 2.5 2.5.7z"/>',
  pacote: '<path d="M3 8l9-5 9 5v9l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v9M7.5 5.5l9 5"/>',
  etiqueta: '<path d="M3 3h8l10 10-8 8L3 11z"/><rect x="6.3" y="6.3" width="2.6" height="2.6"/>',
  pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.5-7.5 8-7.5s8 2.5 8 7.5"/>',
  calendario: '<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 2v5M16 2v5M7.5 13.5h3v3h-3z"/>',
  quadro: '<path d="M2 4h20M4 4v11h16V4M12 15v3M8 21.5l4-3.5 4 3.5"/><path d="M8 11l3-3 2 2 3-3"/>',
  ajuste: '<path d="M5 3v9.5M5 16.5V21M12 3v3M12 10v11M19 3v8M19 15v6"/><rect x="3" y="12.5" width="4" height="4"/><rect x="10" y="6" width="4" height="4"/><rect x="17" y="11" width="4" height="4"/>',
  tomada: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
  soma: '<rect x="3" y="9" width="12" height="12"/><path d="M18.5 2v8M14.5 6h8"/>',
  brilho: '<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
  /* atividades das etapas (anéis do modelo) */
  maleta: '<rect x="3.5" y="8" width="17" height="11.5" rx="1"/><path d="M9 8V5h6v3M3.5 13.5h17M12 12v3"/>',
  cofre: '<rect x="4" y="4" width="16" height="14.5" rx="1"/><rect x="8.5" y="8.5" width="5.5" height="5.5"/><path d="M16.8 8.5v5.5M7 18.5v2M17 18.5v2"/>',
  pata: '<path d="M7.5 16c0-2.3 2-4.2 4.5-4.2s4.5 1.9 4.5 4.2c0 1.8-1.4 2.8-2.5 2.3-1.3-.6-2.7-.6-4 0-1.1.5-2.5-.5-2.5-2.3z"/><circle cx="5.5" cy="10.5" r="1.5"/><circle cx="9.5" cy="6.5" r="1.5"/><circle cx="14.5" cy="6.5" r="1.5"/><circle cx="18.5" cy="10.5" r="1.5"/>',
  globo: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3.5 3 3.5 14 0 17M12 3.5c-3.5 3-3.5 14 0 17"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
  documento: '<path d="M6 2.5h8.5L19 7v14.5H6z"/><path d="M14.5 2.5V7H19M9 12h7M9 15.5h7M9 19h4"/>',
  engrenagem: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.2"/><path stroke-width="3" d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'
};
const IC = n => `<span class="ar-ic" aria-hidden="true"><svg viewBox="0 0 24 24">${ICS[n] || ""}</svg></span>`;
