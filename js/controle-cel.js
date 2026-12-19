/* Engenharia do Produto · controle das aulas pelo celular, lado do celular (controle.html).
   A chave vem no endereço do QR code, depois do sinal #, e por isso não é enviada a servidor nenhum. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const cc=$("cc"),lista=$("lista"),LS="ep-cel";
const PAL={menta:["#a8e6d6","#8FD1B1","#f2e86d","#ff8fb8","#8FD1B1","Menta"],mar:["#B4C79C","#85CED1","#5487A4","#E6DAC4","#85CED1","Mar"],galaxia:["#85CED1","#2A4B7C","#944E87","#D28FB0","#85CED1","Galáxia"],deserto:["#AC6B29","#B95B3F","#2E6E9A","#AFAF5E","#85CED1","Deserto"],verao:["#EDE04F","#FF7420","#7EC845","#5F6DB0","#7EC845","Verão"],neutra:["#fff","#9a9a9a","#000","#5a5a5a","#d9d9d9","Preto e branco"]};
let sv={ult:"",ps:{}};try{const x=JSON.parse(localStorage.getItem(LS)||"{}");if(x&&typeof x.ps==="object"&&x.ps)sv=x}catch(e){}
const salva=()=>{try{const ks=Object.keys(sv.ps);while(ks.length>6)delete sv.ps[ks.shift()];localStorage.setItem(LS,JSON.stringify(sv))}catch(e){}};
const mk=/[#&]k=([A-Za-z0-9_-]{20,32})/.exec(location.hash||"");
const K=mk?mk[1]:(sv.ult||"");
let elo=null,kp=null,id="",r="",tOi=0,tPing=0,rede=0,visto=0,cheio=false,espera=false,inicio=Date.now(),hostE="";
/* número de dois algarismos deste aparelho; o computador mostra o mesmo quando pede a autorização */
const numero=pub=>{let h=5381;for(let i=0;i<pub.length;i++)h=((h<<5)+h+pub.charCodeAt(i))|0;return 10+(h>>>0)%90};
let E=null,F=null,aba="top",ultA=null,assin="",ultK=null;

function msg(t,p){$("msgT").textContent=t;$("msgP").textContent=p;$("msg").hidden=false}
const ligado=()=>!!E&&Date.now()-visto<7000;
function vibra(){try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}}
function cmd(c,v,quieto){if(!elo||!ligado())return;if(!quieto)vibra();elo.envia(2,{t:"c",c,v})}

async function inicia(){
  if(!window.ELO||!ELO.ok){msg("Navegador sem suporte","Este navegador não permite o controle. Use o Chrome ou o Safari atualizados.");return}
  if(!K){msg("Falta o código","No computador, abra uma aula, clique em Controle e aponte a câmera do celular para o QR code.");return}
  try{elo=await ELO.abre({k:K,lado:"c",aoReceber:recebe,aoRede:n=>{const era=rede;rede=n;if(n>era)bate(true);pinta()}})}
  catch(e){msg("Código inválido","Aponte a câmera de novo para o QR code que aparece no computador.");return}
  if(sv.ps[K])await elo.sessao(sv.ps[K]);else{kp=await ELO.parNovo();id=ELO.nome(12);r=ELO.nome(12)}
  sv.ult=K;salva();setInterval(bate,500);bate(true)}
function bate(ja){if(!elo||document.hidden)return;const t=Date.now();
  if(!elo.temSessao()){if(!cheio&&rede&&(ja===true||t-tOi>1800)){tOi=t;elo.envia(1,{t:"oi",id,pub:kp.pub,r})}}
  else if(rede&&(ja===true||t-tPing>2400)){tPing=t;elo.envia(2,{t:"p",f:F?F.h:""})}
  pinta()}
async function recebe(m,tipo,fresca){
  if(tipo===1){if(elo.temSessao()||m.id!==id||m.r!==r)return;
    if(m.t==="ola"&&typeof m.pub==="string"){let ks;try{ks=await ELO.parChave(kp.priv,m.pub,K,r)}catch(e){return}await elo.sessao(ks);sv.ps[K]=ks;salva();espera=false;cheio=false;$("msg").hidden=true;bate(true)}
    else if(m.t==="espera"){if(!espera){espera=true;msg("Autorize no computador","Este aparelho é o número "+numero(kp.pub)+".\n\nJá existe outro aparelho pareado com este código. No computador, clique em Controle e depois em Aceitar.")}pinta()}
    else if(m.t==="cheio"){cheio=true;espera=false;msg("Entrada recusada","O computador recusou este aparelho, ou o código já tem o máximo de aparelhos.\n\nNo computador, clique em Controle, depois em Novo código, e aponte a câmera de novo. Os outros aparelhos também precisarão apontar de novo.");pinta()}
    return}
  if(m.t!=="e"||!fresca)return;
  visto=Date.now();if(m.F&&typeof m.F==="object"){F=m.F;F.h=m.h;delete m.F}E=m;
  if(m.e!==hostE){hostE=m.e;bate(true)}else if(!F||F.h!==E.h){if(Date.now()-tPing>500)bate(true)}
  desenha();pinta()}

function pinta(){const on=ligado(),t=Date.now();let s;
  if(cheio)s="Entrada recusada";else if(!elo)s="Parado";
  else if(!rede)s=t-inicio>7000?"Sem ligação com a internet":"Ligando";
  else if(!elo.temSessao())s=espera?"Aguardando autorização":"Pareando com o computador";
  else if(!on)s="Procurando o computador";
  else s="Ligado ao computador";
  $("stT").textContent=s;cc.classList.toggle("on",on);cc.classList.toggle("busca",!on&&!!elo&&!cheio);cc.classList.toggle("off",!elo||cheio);cc.classList.toggle("fora",on&&!E.a);
  if(!on&&elo&&!cheio){const demora=t-Math.max(inicio,visto)>9000;const h=demora?(rede?"O computador não respondeu.\n\nNo computador, abra o site da disciplina, entre em uma aula e ligue o Controle. Se o código mudou, aponte a câmera para o novo QR code.":"Este celular está sem ligação com a internet, ou a rede bloqueia o controle. Tente os dados móveis."):"";
    if(h&&assin!=="espera"+h.length){assin="espera"+h.length;lista.textContent="";const d=document.createElement("p");d.className="vz";d.style.whiteSpace="pre-line";d.textContent=h;lista.appendChild(d)}
    travas()}
  else if(on&&assin.indexOf("espera")===0)desenha()}
function travas(){const on=ligado(),na=on&&!!E.a;$("vo").disabled=!na||!!E.ini;$("av").disabled=!na||!!E.fim;const it=na&&E.it;$("itA").disabled=$("itP").disabled=!it;
  $("itT").parentNode.classList.toggle("tem",!!it);$("itT").textContent=it?(it[0]?"Item "+it[0]+" de "+it[1]:it[1]+" itens"):"Sem figura"}

function linha(a,b,c,cur,fn){const el=document.createElement("button");el.type="button";el.className="li"+(cur?" cur":"");const s1=document.createElement("span");s1.textContent=a;const s2=document.createElement("span");s2.textContent=b;el.append(s1,s2);if(c!==null){const e=document.createElement("em");e.textContent=c;el.appendChild(e)}el.addEventListener("click",fn);lista.appendChild(el);return el}
function vazio(t){const d=document.createElement("p");d.className="vz";d.textContent=t;lista.appendChild(d)}
function ajuste(rot){const d=document.createElement("div");d.className="aj";const s=document.createElement("span");s.textContent=rot;const c=document.createElement("div");d.append(s,c);lista.appendChild(d);return c}
function bt(par,txt,fn,cls){const b=document.createElement("button");b.type="button";b.textContent=txt;if(cls)b.className=cls;b.addEventListener("click",fn);par.appendChild(b);return b}
function desenha(){if(!E)return;const temF=!!F&&F.h===E.h,na=!!E.a;
  if(E.a!==ultA){if(!na)aba="aul";else if(ultA===""||ultA===null||aba==="aul")aba="top";ultA=E.a}
  document.documentElement.style.setProperty("--ac",(PAL[E.p]||PAL.menta)[4]);
  $("auN").textContent=na&&temF?F.n:"";$("auT").textContent=na?(temF?F.tit:""):"Nenhuma aula aberta";
  let tp="";if(na&&temF){if(E.c!==-1)tp=E.c>=0&&F.cs[E.c]?"Caso prático aberto: "+F.cs[E.c].t:"Janela aberta";else tp=E.k>=0?F.n+"."+(E.k+1)+" "+(F.tp[E.k]||""):"Abertura da aula"}else if(!na)tp="Escolha uma aula na lista";
  $("tpT").textContent=tp;
  document.querySelectorAll("#abas button").forEach(b=>{b.classList.toggle("on",b.dataset.a===aba);if(b.dataset.a==="cas"){const n=na&&temF?F.cs.length:0;b.innerHTML="Casos"+(n?"<i>"+n+"</i>":"")}});
  const a2=aba+"|"+(temF?F.h:"")+"|"+E.a;
  if(a2!==assin){assin=a2;lista.textContent="";lista.scrollTop=0;
    if(!temF)vazio("Carregando");
    else if(aba==="aul")F.au.forEach(x=>linha(x.n,x.t,null,false,()=>{if(x.id!==E.a)aba="top";cmd("aula",x.id)}).dataset.id=x.id);
    else if(!na)vazio("Abra uma aula para usar esta lista. Toque em Aulas.");
    else if(aba==="top"){linha(F.n,"Abertura da aula",null,false,()=>cmd("top",-1)).dataset.k=-1;F.tp.forEach((t,k)=>{const n=F.cs.filter(c=>c.k===k).length;linha(F.n+"."+(k+1),t,n?(n>1?n+" casos":"1 caso"):null,false,()=>cmd("top",k)).dataset.k=k})}
    else if(aba==="cas"){if(!F.cs.length)vazio("Esta aula não tem casos práticos.");F.cs.forEach((c,i)=>{const el=linha(F.n+"."+(c.k+1),c.t,"Abrir",false,()=>{if(E.c===i)cmd("fecha");else cmd("caso",i)});el.dataset.c=i;if(c.s){const sm=document.createElement("small");sm.textContent=c.s;el.children[1].appendChild(sm)}})}
    else{const z=ajuste("Zoom");bt(z,"A−",()=>cmd("zoom",-1));const o=document.createElement("output");o.id="zV";z.appendChild(o);bt(z,"A+",()=>cmd("zoom",1));
      const m=ajuste("Tema");bt(m,"Escuro",()=>cmd("tema","escuro")).dataset.m="escuro";bt(m,"Claro",()=>cmd("tema","claro")).dataset.m="claro";
      const p=ajuste("Paleta");Object.keys(PAL).forEach(n=>{const b=bt(p,"",()=>cmd("pal",n),"sw");b.dataset.p=n;b.setAttribute("aria-label","Paleta "+PAL[n][5].toLowerCase());PAL[n].slice(0,4).forEach((c,i)=>b.style.setProperty("--c"+(i+1),c))});
      vazio("Zoom, tema e paleta mudam a tela do computador.")}}
  if(aba==="top"){lista.querySelectorAll("button.li").forEach(b=>b.classList.toggle("cur",+b.dataset.k===E.k));if(E.k!==ultK){ultK=E.k;const c=lista.querySelector("button.li.cur");if(c&&c.scrollIntoView)c.scrollIntoView({block:"nearest"})}}
  else if(aba==="cas")lista.querySelectorAll("button.li").forEach(b=>{const ab=+b.dataset.c===E.c;b.classList.toggle("cur",ab);const e=b.querySelector("em");if(e)e.textContent=ab?"Fechar":"Abrir"});
  else if(aba==="aul")lista.querySelectorAll("button.li").forEach(b=>b.classList.toggle("cur",b.dataset.id===E.a));
  else{const o=$("zV");if(o)o.textContent=E.z+"%";lista.querySelectorAll("[data-m]").forEach(b=>b.classList.toggle("on",b.dataset.m===E.m));lista.querySelectorAll("[data-p]").forEach(b=>b.classList.toggle("on",b.dataset.p===E.p));lista.querySelectorAll(".aj button").forEach(b=>{b.disabled=!na})}
  const cb=$("caso");let ct=null;
  if(na&&temF){if(E.c!==-1)ct={ab:true,t:E.c>=0&&F.cs[E.c]?F.cs[E.c].t:"Janela aberta",e:"Fechar",fn:()=>cmd("fecha")};else{const i=F.cs.findIndex(c=>c.k===E.k);if(i>=0)ct={ab:false,t:"Caso prático: "+F.cs[i].t,e:"Abrir",fn:()=>cmd("caso",i)}}}
  cb.hidden=!ct;if(ct){cb.classList.toggle("ab",ct.ab);cb.textContent="";const s=document.createElement("span");s.textContent=ct.t;const e=document.createElement("em");e.textContent=ct.e;cb.append(s,e);cb.onclick=ct.fn}
  travas()}

document.querySelectorAll("#abas button").forEach(b=>b.addEventListener("click",()=>{aba=b.dataset.a;vibra();if(E&&ligado())desenha();else document.querySelectorAll("#abas button").forEach(x=>x.classList.toggle("on",x===b))}));
$("av").addEventListener("click",()=>cmd("av"));$("vo").addEventListener("click",()=>cmd("vo"));
$("itA").addEventListener("click",()=>cmd("item",-1));$("itP").addEventListener("click",()=>cmd("item",1));
{const pad=$("pad");let y0=null,acc=0,tm=0;
  pad.addEventListener("pointerdown",e=>{y0=e.clientY;acc=0;try{pad.setPointerCapture(e.pointerId)}catch(x){}pad.classList.add("ar");e.preventDefault()});
  pad.addEventListener("pointermove",e=>{if(y0===null)return;acc+=(y0-e.clientY)*2.6;y0=e.clientY;if(!tm)tm=setTimeout(()=>{tm=0;const v=Math.round(acc);acc=0;if(v)cmd("rol",v,true)},70)});
  const fim=()=>{y0=null;pad.classList.remove("ar")};pad.addEventListener("pointerup",fim);pad.addEventListener("pointercancel",fim)}
let wl=null;async function tela(){try{if("wakeLock"in navigator&&!document.hidden&&!wl){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null})}}catch(e){}}
addEventListener("pointerdown",tela,{passive:true});
const volta=()=>{if(document.hidden)return;tela();if(elo){elo.acorda();bate(true)}};
document.addEventListener("visibilitychange",volta);addEventListener("pageshow",volta);addEventListener("online",volta);
document.addEventListener("contextmenu",e=>e.preventDefault());
window.EP_CEL={get estado(){return{rede,ligado:ligado(),sessao:!!elo&&elo.temSessao(),cheio,espera,num:kp?numero(kp.pub):0,E,F}}};
inicia();
})();
