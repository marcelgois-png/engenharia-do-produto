/* Engenharia do Produto · controle das aulas pelo celular, lado do computador.
   Botão "Controle" nos ajustes de leitura, painel com o QR code, pareamento com um celular
   e execução dos comandos (avançar, voltar, rolar, tópico, aula, zoom, tema, casos, itens das figuras).
   A ligação fica em js/remoto.js, carregado só quando o controle é ligado. */
(function(){
"use strict";
const EP=window.EP;if(!EP||!document.getElementById("acMode"))return;
const {aread,actrl,anRows,modal}=EP;
const VQ=((document.currentScript&&document.currentScript.src||"").match(/\?v=\d+/)||[""])[0];
const LS="ep-controle",VALE=12*3600e3;
let st={k:"",on:0,par:null};try{Object.assign(st,JSON.parse(localStorage.getItem(LS)||"{}"))}catch(e){}
const salva=()=>{try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}};
let elo=null,ligando=false,erro="",visto=0,redeN=0,abertoEm=0,recusado=0,tPulso=0,ultimo="",hEnviado="",tinhaCel=false,tFecha=0;
const olaEm={};

/* ---------- botão e painel ---------- */
const btn=document.createElement("button");btn.type="button";btn.id="rcBtn";btn.className="rc-b";btn.setAttribute("aria-haspopup","dialog");btn.setAttribute("aria-expanded","false");btn.title="Passar a aula pelo celular";btn.innerHTML='<i aria-hidden="true"></i>Controle';
document.getElementById("acMode").appendChild(btn);
const pn=document.createElement("div");pn.className="rc-p";pn.id="rcP";pn.hidden=true;pn.setAttribute("role","dialog");pn.setAttribute("aria-label","Controle pelo celular");
pn.innerHTML='<div class="rc-h"><b>Controle pelo celular</b><button type="button" id="rcX">Fechar</button></div>'
  +'<div class="rc-m"><div class="rc-qr" id="rcQr"></div><div class="rc-t"><ol><li>Aponte a câmera do celular para o código.</li><li>Abra o endereço que aparecer.</li><li>Passe a aula pelo celular.</li></ol><p class="rc-n" id="rcN"></p></div></div>'
  +'<p class="rc-s" id="rcS" role="status"><i aria-hidden="true"></i><span></span></p>'
  +'<div class="rc-f"><button type="button" id="rcOff">Desligar</button><button type="button" id="rcNovo">Novo código</button></div>';
actrl.appendChild(pn);
const q=id=>pn.querySelector("#"+id);
const carregados={};
function carrega(src){return carregados[src]||(carregados[src]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=src+VQ;s.onload=ok;s.onerror=()=>{delete carregados[src];no(new Error(src))};document.head.appendChild(s)}))}
function endereco(){const u=new URL("controle.html",location.href);u.search="";u.hash="k="+st.k;return u.href}
async function qr(){const el=q("rcQr");if(!st.k){el.textContent="";return}if(el.dataset.k===st.k)return;
  try{await carrega("js/vendor/qrcode.js");const g=window.qrcode(0,"M");g.addData(endereco());g.make();const n=g.getModuleCount(),m=3;let d="";for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(g.isDark(r,c))d+="M"+(c+m)+" "+(r+m)+"h1v1h-1z";
    el.innerHTML='<svg viewBox="0 0 '+(n+2*m)+" "+(n+2*m)+'" shape-rendering="crispEdges" role="img" aria-label="QR code do controle pelo celular"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>';el.dataset.k=st.k}
  catch(e){el.textContent="";el.dataset.k=""}}
function pinta(){const on=!!elo||ligando,cel=!!elo&&Date.now()-visto<9000;
  btn.classList.toggle("lig",on);btn.classList.toggle("cel",cel);btn.setAttribute("aria-expanded",String(!pn.hidden));
  let s,c="";
  if(erro){s=erro;c="er"}
  else if(!on){s="Desligado"}
  else if(cel){s="Celular ligado";c="ok"}
  else if(!redeN){if(Date.now()-abertoEm>9000){s="Sem ligação. Confira a internet deste computador.";c="er"}else s="Ligando"}
  else if(st.par)s="Aguardando o celular pareado";
  else s="Aguardando o celular";
  if(on&&!cel&&Date.now()-recusado<20000){s="Outro celular tentou entrar e foi recusado.";c="er"}
  const ps=q("rcS");ps.className="rc-s"+(c?" "+c:"");ps.lastChild.textContent=s;
  q("rcN").textContent=st.par?"Este código já está pareado com um celular. Para trocar de aparelho, use Novo código.":"O primeiro celular que abrir o endereço fica pareado. Os outros são recusados.";
  q("rcOff").textContent=on?"Desligar":"Ligar";
  if(cel&&!tinhaCel&&!pn.hidden){clearTimeout(tFecha);tFecha=setTimeout(()=>abrePainel(false),1800)}
  tinhaCel=cel}
function abrePainel(v){clearTimeout(tFecha);pn.hidden=!v;if(v){pn.classList.remove("in");void pn.offsetWidth;pn.classList.add("in");qr()}pinta()}

/* ---------- ligação ---------- */
async function liga(){if(elo||ligando)return;ligando=true;erro="";abertoEm=Date.now();pinta();
  try{await carrega("js/remoto.js");if(!window.ELO||!ELO.ok)throw new Error("navegador");
    if(!st.k){st.k=ELO.novaChave();st.par=null}st.on=Date.now();salva();
    const e=await ELO.abre({k:st.k,lado:"h",aoReceber:recebe,aoRede:n=>{redeN=n;pinta()}});elo=e;
    if(st.par&&st.par.ks)await e.sessao(st.par.ks);
    clearInterval(tPulso);tPulso=setInterval(pulso,250)}
  catch(e){erro=/navegador/.test(String(e&&e.message))?"Este navegador não permite o controle.":"Não foi possível ligar o controle. Tente de novo.";st.on=0;salva()}
  ligando=false;if(!pn.hidden)qr();pinta()}
function desliga(){if(elo){elo.fecha();elo=null}clearInterval(tPulso);st.on=0;salva();visto=0;redeN=0;erro="";pinta()}
async function novoCodigo(){if(ligando)return;if(elo){elo.fecha();elo=null}clearInterval(tPulso);st.k="";st.par=null;st.on=0;salva();visto=0;redeN=0;recusado=0;ultimo="";hEnviado="";q("rcQr").dataset.k="";await liga();qr()}
btn.addEventListener("click",()=>{const v=pn.hidden;abrePainel(v);if(v&&!elo)liga()});
q("rcX").addEventListener("click",()=>abrePainel(false));
q("rcOff").addEventListener("click",()=>{if(elo||ligando){desliga();abrePainel(false)}else liga()});
q("rcNovo").addEventListener("click",novoCodigo);
addEventListener("keydown",e=>{if(e.key==="Escape"&&!pn.hidden&&!EP.modalBack)abrePainel(false)});

async function recebe(m,tipo,fresca){const E=elo;if(!E)return;
  if(tipo===1){if(m.t!=="oi"||typeof m.id!=="string"||typeof m.pub!=="string"||typeof m.r!=="string"||m.id.length>40||m.pub.length>130||m.r.length>40)return;const t=Date.now();
    if(!st.par){let kp,ks;try{kp=await ELO.parNovo();ks=await ELO.parChave(kp.priv,m.pub,st.k,m.r)}catch(e){return}
      st.par={id:m.id,pub:m.pub,r:m.r,hpub:kp.pub,ks};salva();await E.sessao(ks);olaEm[m.id]=t;await E.envia(1,{t:"ola",id:m.id,r:m.r,pub:kp.pub});pinta()}
    else if(st.par.id===m.id&&st.par.pub===m.pub&&st.par.r===m.r){if(t-(olaEm[m.id]||0)>900){olaEm[m.id]=t;await E.envia(1,{t:"ola",id:m.id,r:m.r,pub:st.par.hpub})}}
    else{recusado=t;if(t-(olaEm[m.id]||0)>1500){if(Object.keys(olaEm).length>300)for(const k in olaEm)delete olaEm[k];olaEm[m.id]=t;await E.envia(1,{t:"cheio",id:m.id,r:m.r})}pinta()}
    return}
  visto=Date.now();
  if(m.t==="p"){await manda(m.e,typeof m.f==="string"?m.f:"");pinta();return}
  if(m.t==="c"){if(!fresca){await manda(m.e,"");return}try{executa(m.c,m.v)}catch(e){}setTimeout(pulso,90);setTimeout(pulso,700)}}

/* ---------- estado enviado ao celular ---------- */
const BLOCOS="[data-svg],[data-abas],[data-modo],[data-filtro],[data-fluxo],[data-venn],[data-sps],[data-modelo],[data-liv],[data-tl]";
function itens(b){let s="[data-i]";if(b.matches("[data-svg]"))s="g[data-i]";else if(b.matches("[data-abas]"))s=".ar-abas button";else if(b.matches("[data-modo],[data-filtro]"))s=".ar-modos button";else if(b.matches("[data-fluxo]"))s="button";else if(b.matches("[data-venn]"))s="g[data-g]";else if(b.matches("[data-sps]"))s=".sps-c";else if(b.matches("[data-tl]"))s=".tl-f button";
  return [...b.querySelectorAll(s)].filter(x=>!x.closest("[hidden]"))}
const secao=()=>aread.hidden?null:aread.querySelector(".ar-aula:not([hidden])");
const rolador=()=>EP.modalBack?modal.querySelector(".ar-modal-sc"):aread;
const topo=()=>EP.modalBack?0:(parseFloat(aread.style.paddingTop)||0);
function bloco(){const root=EP.modalBack?modal:secao();if(!root)return null;const vr=rolador().getBoundingClientRect(),t=vr.top+topo(),b=vr.bottom,mid=(t+b)/2;let melhor=null,md=1e9,ma=1e12;
  root.querySelectorAll(BLOCOS).forEach(x=>{if(x.closest("[hidden]"))return;const r=x.getBoundingClientRect();if(r.height<8)return;const vis=Math.min(r.bottom,b)-Math.max(r.top,t);if(vis<Math.min(r.height*.5,150))return;if(itens(x).length<2)return;
    const d=r.top>mid?r.top-mid:r.bottom<mid?mid-r.bottom:0,a=r.width*r.height;if(d<md-1||(Math.abs(d-md)<=1&&a<ma)){melhor=x;md=d;ma=a}});return melhor}
const casos=()=>{const s=secao();return s?[...s.querySelectorAll(".ar-caso")]:[]};
function leve(){const a=EP.rota==="aula"&&EP.aula&&!aread.hidden?EP.aula:null,p=EP.pref;
  const o={t:"e",ro:EP.rota,a:a?a.id:"",k:-1,z:Math.round((+p.zf||1)*100),m:p.m,p:p.p,c:-1,fim:0,ini:1,it:null};if(!a)return o;
  o.k=[...anRows.querySelectorAll("li.sub")].findIndex(li=>li.classList.contains("cur"));
  if(EP.modalBack){o.c=casos().indexOf(EP.modalBack.ph.parentNode);if(o.c<0)o.c=-2}
  const sc=rolador(),max=sc.scrollHeight-sc.clientHeight;o.fim=sc.scrollTop>=max-3?1:0;o.ini=sc.scrollTop<=3?1:0;
  const b=bloco();if(b){const L=itens(b);o.it=[L.findIndex(x=>x.classList.contains("on"))+1,L.length]}
  return o}
let cF={id:null,h:"",d:null};
function completo(){const a=EP.rota==="aula"?EP.aula:null,id=a?a.id:"";if(cF.id===id&&cF.d&&(!a||cF.nc===casos().length))return cF;
  const d={au:EP.arAulas().map(x=>({id:x.id,n:x.n,t:x.t})),n:a?a.n:"",tit:a?a.t:"",tp:a?(a.topicos||[]).slice():[],cs:[]};
  const L=casos();L.forEach(el=>{const s=el.closest(".ar-sec"),b=el.querySelector(".ar-caso-b");d.cs.push({k:s?+s.dataset.k:-1,t:b?b.querySelector(".ar-caso-t").textContent:"",s:b?b.querySelector(".ar-caso-s").textContent:""})});
  const j=JSON.stringify(d);let h=5381;for(let i=0;i<j.length;i++)h=((h<<5)+h+j.charCodeAt(i))|0;cF={id,nc:L.length,h:id+"."+(h>>>0).toString(36),d};return cF}
async function manda(pe,hCel){const E=elo;if(!E||!E.temSessao())return;const L=leve(),F=completo();const j=JSON.stringify(L);L.h=F.h;
  if(pe){if(hCel!==F.h)L.F=F.d}else{if(hEnviado!==F.h)L.F=F.d;ultimo=j;hEnviado=F.h}
  await E.envia(2,L,pe)}
function pulso(){if(!elo||!elo.temSessao()||Date.now()-visto>12000||!elo.par())return;const j=JSON.stringify(leve());if(j!==ultimo||completo().h!==hEnviado)manda(null,"")}
setInterval(()=>{if(elo||ligando||!pn.hidden)pinta()},1000);

/* ---------- comandos ---------- */
let an=0,alvo=null,alvoEl=null,fA=0,fT=0,fP=0,fEl=null;
function para(){EP.arStopAnim();if(an){cancelAnimationFrame(an);an=0}if(fA){cancelAnimationFrame(fA);fA=0}alvo=null}
function rolaPara(el,y){para();const y0=el.scrollTop,t0=performance.now(),D=EP.calm?0:Math.min(900,300+Math.abs(y-y0)*.55);alvo=y;alvoEl=el;
  const f=t=>{const p=D?Math.min(1,Math.max(0,(t-t0)/D)):1,e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;el.scrollTop=y0+(y-y0)*e;if(p<1)an=requestAnimationFrame(f);else{an=0;alvo=null}};an=requestAnimationFrame(f)}
function segue(el,dy){if(an){cancelAnimationFrame(an);an=0;alvo=null}EP.arStopAnim();const max=el.scrollHeight-el.clientHeight;if(!fA||fEl!==el){fEl=el;fP=el.scrollTop;fT=fP}fT=Math.max(0,Math.min(max,fT+dy));
  if(!fA)fA=requestAnimationFrame(function f(){const d=fT-fP;if(Math.abs(d)<.5){fP=fT;fEl.scrollTop=fP;fA=0;return}fP+=d*(EP.calm?1:.24);fEl.scrollTop=fP;fA=requestAnimationFrame(f)})}
["wheel","pointerdown","keydown"].forEach(ev=>addEventListener(ev,e=>{if(e.isTrusted&&(an||fA))para()},{passive:true,capture:true}));
function paradas(){const s=secao();if(!s)return[];const rb=aread.getBoundingClientRect().top,pt=topo(),sc=aread.scrollTop,max=aread.scrollHeight-aread.clientHeight,perto=(aread.clientHeight-pt)*.3,lim=y=>Math.round(Math.max(0,Math.min(max,y))),L=[0];
  s.querySelectorAll(".ar-sec").forEach(x=>{const y0=lim(sc+x.getBoundingClientRect().top-rb-pt);if(y0>L[L.length-1])L.push(y0);const h3=x.querySelector("h3"),hh=h3?h3.offsetHeight+18:0;
    /* títulos de slide dentro do tópico: só viram parada se não ficarem colados na parada anterior */
    x.querySelectorAll(":scope > .ar-txt > h5").forEach(h=>{const y=lim(sc+h.getBoundingClientRect().top-rb-pt-hh);if(y-L[L.length-1]>=perto)L.push(y)})});
  return L}
function passo(d){if(EP.modalBack){const sc=rolador(),max=sc.scrollHeight-sc.clientHeight,cur=an&&alvoEl===sc&&alvo!==null?alvo:sc.scrollTop;rolaPara(sc,Math.max(0,Math.min(max,cur+d*sc.clientHeight*.8)));return}
  if(aread.hidden)return;const max=aread.scrollHeight-aread.clientHeight,cur=an&&alvoEl===aread&&alvo!==null?alvo:aread.scrollTop,vis=Math.max(200,aread.clientHeight-topo()-50),lim=vis*.9,P=paradas();let fim,y;
  /* vai até a próxima parada (tópico ou título de slide); se ela estiver a mais de uma tela, anda uma tela e para no começo de um bloco (parágrafo, figura, tabela) */
  if(d>0){fim=P.find(p=>p>cur+8);if(fim===undefined)fim=max;if(fim-cur<=vis*.98)y=fim;else{const teto=Math.min(cur+lim,fim-lim*.25),piso=cur+lim*.4;y=null;for(const b of blocos())if(b>=piso&&b<=teto&&(y===null||b>y))y=b;if(y===null)y=teto}}
  else{for(const p of P)if(p<cur-8)fim=p;if(fim===undefined)fim=0;if(cur-fim<=vis*.98)y=fim;else{const piso=Math.max(cur-lim,fim+lim*.25),teto=cur-lim*.4;y=null;for(const b of blocos())if(b>=piso&&b<=teto&&(y===null||b<y))y=b;if(y===null)y=piso}}
  y=Math.max(0,Math.min(max,Math.round(y)));if(Math.abs(y-cur)<1)return;rolaPara(aread,y)}
function blocos(){const s=secao();if(!s)return[];const rb=aread.getBoundingClientRect().top,pt=topo(),sc=aread.scrollTop,L=[];
  s.querySelectorAll(".ar-sec").forEach(x=>{const h3=x.querySelector("h3"),hh=h3?h3.offsetHeight+18:0,t=x.querySelector(":scope > .ar-txt");if(!t)return;for(const c of t.children){if(c.hidden)continue;const r=c.getBoundingClientRect();if(r.height>=4)L.push(Math.round(sc+r.top-rb-pt-hh))}});return L}
function abreCaso(i){const el=casos()[i];if(!el)return;if(EP.modalBack){if(EP.modalBack.ph.parentNode===el)return;EP.modalClose()}para();const b=el.querySelector(".ar-caso-b");if(!b)return;
  const pt=topo();aread.scrollTop=Math.max(0,aread.scrollTop+el.getBoundingClientRect().top-aread.getBoundingClientRect().top-pt-(aread.clientHeight-pt)*.3);b.click()}
function item(d){const b=bloco();if(!b)return;const L=itens(b);if(!L.length)return;let i=L.findIndex(x=>x.classList.contains("on"));i=i<0?(d>0?0:L.length-1):(i+d+L.length)%L.length;
  L[i].dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true,view:window}));b.classList.add("rc-foco");clearTimeout(b._rc);b._rc=setTimeout(()=>b.classList.remove("rc-foco"),1100)}
function executa(c,v){const lendo=!aread.hidden&&EP.rota==="aula"&&EP.aula,p=EP.pref;
  if(c==="aula"){const a=typeof v==="string"?EP.byId(v):null;if(!a||!EP.temTexto(a))return;if(EP.modalBack)EP.modalClose();para();if(lendo&&EP.aula===a)EP.arGo(a,-1);else location.hash="#aula-"+a.id;return}
  if(!lendo)return;
  if(c==="av")passo(1);else if(c==="vo")passo(-1);
  else if(c==="rol"){if(typeof v==="number"&&isFinite(v))segue(rolador(),Math.max(-1600,Math.min(1600,v)))}
  else if(c==="top"){const k=v|0;if(k<-1||k>=(EP.aula.topicos||[]).length)return;if(EP.modalBack)EP.modalClose();para();EP.arGo(EP.aula,k)}
  else if(c==="zoom"){p.zf=(+p.zf||1)+(v>0?.05:-.05);EP.acApply(true)}
  else if(c==="tema"){if(v==="claro"||v==="escuro"){p.m=v;EP.acApply(true)}}
  else if(c==="pal"){const n=String(v).replace(/[^a-z]/g,"");if(n&&actrl.querySelector('[data-p="'+n+'"]')){p.p=n;EP.acApply(true)}}
  else if(c==="caso")abreCaso(v|0);
  else if(c==="fecha")EP.modalClose();
  else if(c==="item")item(v>0?1:-1)}

/* volta a ligar sozinho se o controle ficou ligado nesta máquina nas últimas horas */
if(st.on&&Date.now()-st.on<VALE&&!EP.small.matches)setTimeout(liga,900);else if(st.on){st.on=0;salva()}
window.EP_CONTROLE={get estado(){return{on:!!elo,rede:redeN,cel:!!elo&&Date.now()-visto<9000,par:!!st.par}},endereco:()=>st.k?endereco():"",_x:executa,_e:leve,_p:paradas};
})();
