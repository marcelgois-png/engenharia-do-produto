(function(){
"use strict";
const $=id=>document.getElementById(id);
const app=$("app"),ring=$("ring"),stage=$("stage"),page=$("page"),pgText=$("pgText"),pgSide=$("pgSide"),extra=$("extra"),panel=$("panel"),expand=$("expand"),list=$("list"),bg=$("bg");
const R=900,box=$("box");let items=[],els=[],pos=0,acc=0,route="aulas",aula=null;
const byId=id=>AULAS.find(a=>a.id===id);
const pad=n=>String(n).padStart(2,"0");
const img=(id,k)=>"img/"+id+"/"+pad(k)+".jpg";

/* ---------- contatos ---------- */
function contact(el,href,label){if(href){el.href=href;el.textContent=label;if(/^https?:/.test(href)){el.target="_blank";el.rel="noopener"}}else{el.removeAttribute("href");el.textContent=label;el.classList.add("dim")}}
contact($("mail"),SITE.email?"mailto:"+SITE.email:"",SITE.email||"e-mail a informar");
contact($("insta"),SITE.instagram,"Instagram");contact($("linkedin"),SITE.linkedin,"LinkedIn");

/* ---------- relógio de João Pessoa ---------- */
function tick(){let t;try{t=new Date().toLocaleTimeString("pt-BR",{timeZone:"America/Fortaleza",hour12:false})}catch(e){t=new Date().toLocaleTimeString("pt-BR",{hour12:false})}$("clock").textContent=t+" BR"}
tick();setInterval(tick,1000);

/* ---------- fita curva ---------- */
function build(list_,start){items=list_;ring.textContent="";els=items.map((it,i)=>{const b=document.createElement(it.href?"a":"button");if(it.href)b.href=it.href;else b.type="button";b.className="it"+(it.href?" go":"");
    if(it.loop){b.setAttribute("aria-label",it.cap+", "+(it.meta||""));const v=document.createElement("video");v.muted=true;v.loop=true;v.playsInline=true;v.preload="metadata";v.src=it.loop.src+"#t=0.1";v.setAttribute("aria-hidden","true");b.appendChild(v);
      const cr=document.createElement("span");cr.className="it-cr";cr.textContent="Vídeo: "+it.loop.autor+" / Pexels";b.appendChild(cr)}
    else{const im=document.createElement("img");im.alt=it.alt;im.dataset.src=it.src;im.decoding="async";b.appendChild(im)}
    b.addEventListener("click",e=>{if(moved){e.preventDefault();return}if(i!==Math.round(tgt)||i!==pos){e.preventDefault();go(i)}else if(it.video)openVid(it);else if(!it.href)openBox(i)});
    ring.appendChild(b);return b});
  jump(start||0);fillList()}
/* A fita fica reta quando parada e se curva enquanto anda; o item ativo ancora logo à direita do painel. */
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,small=matchMedia("(max-width:860px)");
let cur=0,tgt=0,kk=0,raf=0,wake=0,ax=0,aw=300,snapT=0;
function measure(){const W=app.clientWidth;if(small.matches){aw=Math.min(260,W-90);ax=(W-aw)/2}else{aw=Math.max(220,W*.2333);ax=((app.classList.contains("reading")&&!page.hidden?page:panel).getBoundingClientRect().right)-app.getBoundingClientRect().left+30}
  app.style.setProperty("--ax",ax+"px");app.style.setProperty("--aw",aw+"px")}
function paint(){const step=aw+8,W=app.clientWidth,k=kk<.02?0:kk,Rk=k?R/k:0,th=k?step/Rk*180/Math.PI:0;
  els.forEach((el,i)=>{const d=i-cur,x=ax+d*step,vis=k?Math.abs(d*th)<=80:(x<W+step&&x>-2*step);
    /* Deformação enquanto a fita anda (ideia de artemiilebedev.com): perto do centro a miniatura avança para o
       observador e estica na vertical; nas pontas recua. Intensidade = curvatura atual (k). */
    let wp="";if(k){const n=Math.max(-1,Math.min(1,d*step/(W*.5))),roll=Math.exp(-n*n*6),edge=n*n;wp=" translateZ("+((roll*.8-edge*.4)*k*aw*.32).toFixed(1)+"px) scaleY("+(1+roll*k*.15).toFixed(3)+")"}
    el.style.transform=k?"translateX("+ax+"px) translateZ("+Rk+"px) rotateY("+(-d*th)+"deg) translateZ("+(-Rk)+"px)"+wp:"translateX("+x+"px)";
    el.style.opacity=vis?1:0;el.style.visibility=vis?"visible":"hidden"})}
function mark(){els.forEach((el,i)=>{el.classList.toggle("on",i===pos);el.tabIndex=i===pos?0:-1;const im=el.firstChild,isV=im.tagName==="VIDEO";if(Math.abs(i-pos)<=(isV?2:6)){if(!im.getAttribute("src")&&im.dataset.src)im.src=im.dataset.src}
    if(isV){if(i===pos&&!app.classList.contains("playing")){const p=im.play();if(p)p.catch(()=>{})}else im.pause()}});
  const it=items[pos];if(it){rollCap($("capT"),it.cap,0);rollCap($("capM"),it.meta||"",.04)}}
/* Legenda que rola: o texto antigo sobe e some pela máscara enquanto o novo sobe de baixo, um campo depois do outro */
function rollCap(el,txt,delay){if(el.dataset.t===txt&&el.childElementCount)return;el.dataset.t=txt;el.classList.add("roll");
  [...el.children].slice(0,-1).forEach(o=>o.remove());const old=el.firstElementChild,nw=document.createElement("span");nw.textContent=txt;
  if(calm){el.textContent="";el.appendChild(nw);return}
  nw.style.transitionDelay=delay+"s";nw.className="in";el.appendChild(nw);
  if(old){old.className="out";old.style.transitionDelay=delay+"s"}
  void nw.offsetWidth;requestAnimationFrame(()=>{nw.className="";if(old)old.classList.add("go")});
  if(old)setTimeout(()=>{if(old.parentNode)old.remove()},800+delay*1000)}
function frame(){raf=0;const now=performance.now();if(now<wake)measure();
  if(calm){cur=tgt;kk=0}else{const gap=tgt-cur;cur+=gap*.11;kk+=(Math.min(1,Math.abs(gap)*1.1)-kk)*.14;if(Math.abs(gap)<.0015)cur=tgt}
  const p=Math.max(0,Math.min(items.length-1,Math.round(cur)));if(p!==pos){pos=p;mark()}
  paint();if(cur!==tgt||kk>=.02||now<wake)raf=requestAnimationFrame(frame);else{kk=0;paint()}}
function kick(ms){if(ms)wake=performance.now()+ms;if(!raf)raf=requestAnimationFrame(frame)}
function lay(){if(!els.length)return;measure();paint();mark()}
function move(t){tgt=Math.max(0,Math.min(items.length-1,t));kick()}
function go(n){move(Math.round(n))}
function jump(n){tgt=cur=pos=Math.max(0,Math.min(items.length-1,n));kk=0;lay()}
$("prev").addEventListener("click",()=>go(pos-1));$("next").addEventListener("click",()=>go(pos+1));
stage.addEventListener("keydown",e=>{const k=e.key,t=Math.round(tgt);if(k==="ArrowLeft"){go(t-1);e.preventDefault()}else if(k==="ArrowRight"){go(t+1);e.preventDefault()}else if(k==="Home"){go(0);e.preventDefault()}else if(k==="End"){go(items.length-1);e.preventDefault()}});
function wheel(e){if(app.classList.contains("modo-lista")||!list.hidden||!box.hidden||app.classList.contains("playing")||e.target.closest(".panel,.page"))return;e.preventDefault();const dl=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===1?32:1);
  move(tgt+Math.max(-1.2,Math.min(1.2,dl/260)));clearTimeout(snapT);snapT=setTimeout(()=>go(tgt),140)}
app.addEventListener("wheel",wheel,{passive:false});
let sx=null,sp=0,moved=false;
stage.addEventListener("pointerdown",e=>{sx=e.clientX;sp=tgt;moved=false});
addEventListener("pointermove",e=>{if(sx===null)return;const dx=e.clientX-sx;if(Math.abs(dx)>8){moved=true;move(sp-dx/(aw+6))}});
addEventListener("pointerup",()=>{if(sx!==null&&moved)go(tgt);sx=null;setTimeout(()=>{moved=false},0)});
addEventListener("pointercancel",()=>{if(sx!==null)go(tgt);sx=null});
addEventListener("resize",lay);

/* ---------- lista (botão redondo) ---------- */
function fillList(){list.textContent="";items.forEach((it,i)=>{const a=document.createElement("a");a.href=it.href||"#";[it.cap,it.l2||"",it.l3||""].forEach(t=>{const s=document.createElement("span");s.textContent=t;a.appendChild(s)});
    if(it.umaLinha)a.classList.add("uma");
    const show=()=>{if(it.loop){bg.style.backgroundImage="none";bgVid(it.loop.src)}else{bgVid(null);bg.style.backgroundImage="url("+it.src+")"}bg.classList.add("on")};a.addEventListener("mouseenter",show);a.addEventListener("focus",show);
    a.addEventListener("click",e=>{if(!it.href){e.preventDefault();setList(false);go(i)}});list.appendChild(a)})}
function bgVid(src){let v=bg.querySelector("video");if(!src){if(v){v.pause();v.remove()}return}if(!v){v=document.createElement("video");v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute("aria-hidden","true");bg.appendChild(v)}
  if(v.dataset.s!==src){v.dataset.s=src;v.src=src}const p=v.play();if(p)p.catch(()=>{})}
function setList(on){app.classList.toggle("listing",on);list.hidden=!on;$("listBtn").setAttribute("aria-pressed",on);$("listLbl").textContent=on?"Fita":"Lista";if(!on){bg.classList.remove("on");bgVid(null)}}
$("listBtn").addEventListener("click",()=>setList(list.hidden));

/* ---------- seção aberta ---------- */
let curP=null;
const menuBtn=$("menuBtn");
function setMenu(on){panel.classList.toggle("showmenu",on);menuBtn.setAttribute("aria-expanded",on)}
menuBtn.addEventListener("click",()=>{setMenu(true);const a=$("menu").querySelector("a");if(a)a.focus()});
/* Estilo "information": o painel rola por inteiro, o topo fica preso e o menu recolhe ao rolar. */
let info=false;
panel.addEventListener("scroll",()=>{return;const was=panel.classList.contains("compact"),y=panel.scrollTop,c=was?y>2:y>140;if(c!==was){panel.classList.toggle("compact",c);menuBtn.hidden=!c;if(!c)setMenu(false)}},{passive:true});
/* Livro: o topo da capa e do bloco "Livro" acompanha o topo da 1ª caixa da esquerda, também enquanto o menu abre ou fecha */
function alinhaCt(){page.style.top="";if(page.hidden||!info||innerWidth<=860)return;if(!page.classList.contains("escuro")){page.style.top=Math.round(extra.getBoundingClientRect().top-app.getBoundingClientRect().top)+"px";return}page.style.setProperty("--ct",Math.max(0,Math.round(extra.getBoundingClientRect().top-page.getBoundingClientRect().top))+"px")}
if(window.ResizeObserver){const ro=new ResizeObserver(()=>{alinhaCt();if(typeof alTop==="function")alTop()});panel.querySelectorAll(".p-top,.p-bot").forEach(e=>ro.observe(e))}
addEventListener("resize",alinhaCt);panel.addEventListener("transitionend",()=>{alinhaCt();if(typeof alTop==="function")alTop()});
function setPage(open,p){page.hidden=!open;info=open&&!!(p&&p.info);panel.classList.toggle("info",info);panel.scrollTop=0;panel.classList.toggle("compact",open);menuBtn.hidden=!open;setMenu(false);{const cur=document.querySelector("#menu a[aria-current]");menuBtn.textContent=cur?cur.textContent:"Menu"}app.classList.toggle("reading",open);const full=open&&!!(p&&p.lado),hasX=open&&!!(p&&p.esq);
  page.classList.toggle("solo",open&&!full);page.classList.toggle("escuro",open&&!!(p&&p.escuro));app.classList.toggle("full",full);extra.hidden=!hasX;panel.classList.toggle("open",hasX);
  requestAnimationFrame(alinhaCt);setTimeout(alinhaCt,120);expand.hidden=!(open||route==="aula");expand.textContent=open?"Fechar":"Sobre a aula";expand.setAttribute("aria-expanded",open);kick(900)}
function closePage(){if(route==="aula")setPage(false);else location.hash="#inicio"}
expand.addEventListener("click",()=>{if(!vp.hidden){closeVid();return}if(route==="videos"||route==="aulas"){location.hash="#inicio";return}if(route==="aula"){location.hash="#aulas";return}if(!page.hidden)closePage();else if(aula){fillPage(aulaHtml(aula),null);setPage(true,null);$("pgMid").scrollTop=0}});
function mk(tag,txt,cls){const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e}
function fillPage(src,p){pgText.textContent="";pgSide.textContent="";extra.textContent="";let root=src;if(typeof src==="string"){root=document.createElement("div");root.innerHTML=src}
  let sec=null;[...root.children].forEach(n=>{if(n.tagName==="H2"||!sec){sec=mk("section");pgText.appendChild(sec)}sec.appendChild(n)});
  const pr=pgText.querySelector("[data-programa]");if(pr)rowsPrograma(pr);const vd=pgText.querySelector("[data-videos]");if(vd)rowsVideos(vd);
  if(p&&p.lado){if(p.lado.rotulo)pgSide.appendChild(mk("h3",p.lado.rotulo));const box_=p.lado.grade?mk("div",null,"grade"):pgSide;if(p.lado.grade)pgSide.appendChild(box_);p.lado.fotos.forEach(f=>{const fg=mk("figure");if(f.src){const im=mk("img");im.loading="lazy";im.src=f.src;im.alt=f.alt||"";if(f.href){const a=mk("a");a.href=f.href;a.target="_blank";a.rel="noopener";a.title=f.title||"";a.className="foto-link";a.appendChild(im);fg.appendChild(a)}else fg.appendChild(im)}else fg.appendChild(mk("div",f.falta,"ph"));
      if(f.cap){const fc=mk("figcaption");f.cap.forEach(t=>{if(typeof t==="string")fc.appendChild(mk("span",t));else{const a=mk("a",t.t);a.href=t.href;a.target="_blank";a.rel="noopener";a.className="credit";fc.appendChild(a)}});fg.appendChild(fc)}box_.appendChild(fg)});if(p.lado.legenda){const lg=mk("div",null,"grade-cap");p.lado.legenda.forEach(t=>lg.appendChild(mk("span",t)));pgSide.appendChild(lg)}}
  if(p&&p.esq)p.esq.forEach(row=>{const r=mk("div",null,"x-row");if(row[0]&&row[0].sep)r.classList.add("sep");row.forEach(col=>{const d=mk("div");if(col.full)d.className="full";d.appendChild(mk("h3",col.t));if(col.p){const box=mk("div");[].concat(col.p).forEach(t=>box.appendChild(mk("p",t)));d.appendChild(box);r.appendChild(d);return}const ul=mk("ul");col.l.forEach(it=>{const li=mk("li");
      if(typeof it==="string")li.textContent=it;else if(it.href){const a=mk("a",it.t);a.href=it.href;if(!it.href.startsWith("#")){a.target="_blank";a.rel="noopener"}li.appendChild(a)}else li.appendChild(mk("span",it.falta,"todo"));ul.appendChild(li)});d.appendChild(ul);r.appendChild(d)});extra.appendChild(r)})}

/* ---------- frases que se alternam ---------- */
const FR=typeof FRASES!=="undefined"?FRASES:{};let frT=0,frI=0,frSet=[];
function scramble(el,text){el.setAttribute("aria-label",text);clearInterval(el._s);if(calm){el.textContent=text;return}const A="ABCDEFGHIJKLMNOPQRSTUVWXYZ/_+",t0=performance.now(),D=1000;
  el._s=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/D),n=Math.floor(k*text.length);let s=text.slice(0,n);for(let i=n;i<text.length;i++)s+=text[i]===" "?" ":A[Math.random()*A.length|0];el.textContent=s;if(k>=1)clearInterval(el._s)},45)}
function nextPhrase(){if(!frSet.length)return;const t=frSet[frI++%frSet.length];scramble($("phrase"),t)}
function phrases(r){frSet=FR[r]||FR.aulas||[];frI=0;clearInterval(frT);nextPhrase();if(frSet.length>1)frT=setInterval(nextPhrase,7000)}
function rowsPrograma(ul){AULAS.forEach(a=>{const li=document.createElement("li");li.innerHTML="<span></span><a></a>";li.children[0].textContent=a.n;li.children[1].textContent=a.t;li.children[1].href="#aula-"+a.id;ul.appendChild(li)})}
function rowsVideos(ul){AULAS.filter(a=>a.id!=="00").forEach(a=>{const li=document.createElement("li");li.innerHTML="<span></span><span></span><span></span>";li.children[0].textContent=a.n;li.children[1].textContent=a.t+": "+a.topicos.join("; ")+".";li.children[2].textContent="";ul.appendChild(li)})}
function aulaHtml(a){const i=AULAS.indexOf(a),h=document.createElement("div");
  const add=(tag,txt)=>{const e=document.createElement(tag);e.textContent=txt;h.appendChild(e);return e};
  add("h2","Aula "+a.n+" · "+a.e);add("p",a.t+". "+a.s+" slides.");
  add("h2","Nesta aula");const ol=document.createElement("ol");a.topicos.forEach(t=>{const li=document.createElement("li");li.textContent=t;ol.appendChild(li)});h.appendChild(ol);
  if(a.livro){add("h2","No livro");add("p",a.livro+".")}
  add("h2","Como ver os slides");add("p","Gire a fita com as setas, a roda do mouse ou arrastando. Clique no slide do centro para ampliar.");
  return h}

/* ---------- rotas ---------- */
function crumbs(){const c=$("crumbs");c.textContent="";const add=(t,h)=>{const a=document.createElement("a");a.textContent=t;a.href=h;c.appendChild(a)};
  if(aula){const i=AULAS.indexOf(aula);add("← Todas as aulas","#aulas");if(!aread.hidden&&temTexto(aula))return;if(i>0)add("‹ "+AULAS[i-1].n+" "+AULAS[i-1].t,"#aula-"+AULAS[i-1].id);if(i<AULAS.length-1)add(AULAS[i+1].n+" "+AULAS[i+1].t+" ›","#aula-"+AULAS[i+1].id)}}
function slidesOf(a){return Array.from({length:a.s},(_,k)=>({src:img(a.id,k+1),alt:"Aula "+a.n+", "+a.t+": slide "+(k+1)+" de "+a.s,cap:a.n+" "+a.t,meta:"Slide "+pad(k+1)+"/"+pad(a.s),l2:"Slide "+pad(k+1),l3:a.e}))}
function lessons(){return AULAS.map(a=>({src:img(a.id,1),alt:"Capa da aula "+a.n+": "+a.t,href:"#aula-"+a.id,cap:a.n+" "+a.t,meta:a.e+"   "+a.s+" slides",l2:a.e,l3:a.s+" slides"}))}
/* ---------- página inicial: vídeos em sequência ---------- */
const hero=$("hero"),vA=$("heroA"),vB=$("heroB"),heroCr=$("heroCr");let hv=0,hOn=false,hCur=vA;
function heroLoad(v,i){const c=VIDEOS_INICIO[i];v.src=c.src;v.load()}
function heroShow(i){const c=VIDEOS_INICIO[i];heroCr.textContent=c.tema+"  ·  Vídeo: "+c.autor+" / Pexels";heroCr.href=c.link}
function heroNext(){if(!hOn)return;const nx=(hv+1)%VIDEOS_INICIO.length,other=hCur===vA?vB:vA;if(!other.src.endsWith(VIDEOS_INICIO[nx].src.split("/").pop()))heroLoad(other,nx);other.currentTime=0;const p=other.play();if(p)p.catch(()=>{});other.classList.add("on");hCur.classList.remove("on");const old=hCur;setTimeout(()=>old.pause(),900);hCur=other;hv=nx;heroShow(hv);const nn=(hv+1)%VIDEOS_INICIO.length,o2=hCur===vA?vB:vA;setTimeout(()=>{if(hOn)heroLoad(o2,nn)},1200)}
[vA,vB].forEach(v=>{v.addEventListener("timeupdate",()=>{if(v===hCur&&v.duration&&v.currentTime>Math.min(v.duration-0.9,11))heroNext()});v.addEventListener("error",()=>{if(v===hCur)heroNext()})});
function setHero(on,home){hOn=on;hero.hidden=!on;const hm=on&&home!==false,tr=hm&&!!window.TOUR;app.classList.toggle("home",hm);app.classList.toggle("tour",tr);if(window.TOUR){if(tr)window.TOUR.start();else window.TOUR.stop()}if(tr){vA.pause();vB.pause();return}if(on){if(!vA.src){heroLoad(vA,0);vA.classList.add("on");hCur=vA;hv=0;heroLoad(vB,1)}heroShow(hv);const p=hCur.play();if(p)p.catch(()=>{})}else{vA.pause();vB.pause()}}
/* ---------- aulas: lista à esquerda e capas em coluna à direita (como a página Work de artemiilebedev.com) ---------- */
const alist=$("alist"),alRows=$("alRows"),aview=$("aview");let alAct=-1,alBuilt=false;
function alBuild(){if(alBuilt)return;alBuilt=true;AULAS.forEach((a,i)=>{const li=document.createElement("li");const b=document.createElement("a");b.href="#aula-"+a.id;
    [a.n,a.t].forEach(t=>{const sp=document.createElement("span");sp.textContent=t;b.appendChild(sp)});
    b.addEventListener("click",e=>{if(small.matches)return;e.preventDefault();alOpen(a.id)});li.appendChild(b);alRows.appendChild(li);
    const f=document.createElement("div");f.className="av";const go=document.createElement("a");go.href="#aula-"+a.id;go.setAttribute("aria-label","Abrir a aula "+a.n+": "+a.t);go.addEventListener("click",e=>{e.preventDefault();alOpen(a.id)});
    const vd=(typeof VIDEOS_AULAS!=="undefined")&&VIDEOS_AULAS[a.n];
    if(vd){const v=document.createElement("video");v.muted=true;v.loop=true;v.playsInline=true;v.preload="none";v.dataset.src=vd.src;v.setAttribute("aria-hidden","true");go.appendChild(v)}
    else{const im=document.createElement("img");im.loading="lazy";im.src=img(a.id,1);im.alt="";go.appendChild(im)}
    const c=document.createElement("span");c.className="av-c";c.textContent=a.n+" · "+a.t+" · "+a.s+" slides";go.appendChild(c);f.appendChild(go);
    if(vd){const cr=document.createElement("a");cr.className="av-cr";cr.href=vd.link;cr.target="_blank";cr.rel="noopener";cr.textContent="Vídeo: "+vd.autor+" / Pexels";f.appendChild(cr)}
    aview.appendChild(f)});
  aview.addEventListener("scroll",()=>{alSync();alGrow()},{passive:true});addEventListener("resize",alGrow);
  alist.addEventListener("wheel",alWheel,{passive:false});aview.addEventListener("wheel",alWheel,{passive:false})}
/* rolagem suave: a roda anda menos e o movimento desliza até parar */
let alTgt=0,alCur=0,alAnim=0;
function alWheel(e){if(small.matches)return;e.preventDefault();const max=aview.scrollHeight-aview.clientHeight;if(!alAnim){alCur=aview.scrollTop;alTgt=alCur}
  alTgt=Math.max(0,Math.min(max,alTgt+(e.deltaMode===1?32:1)*e.deltaY*.5));if(!alAnim)alAnim=requestAnimationFrame(alStep)}
function alStep(){const d=alTgt-alCur;if(Math.abs(d)<.4){alCur=alTgt;aview.scrollTop=alCur;alAnim=0;return}alCur+=d*(calm?1:.07);aview.scrollTop=alCur;alAnim=requestAnimationFrame(alStep)}
/* como na referência: lista e vídeos somem num esmaecer com desfoque e a aula surge em fade in */
let alBusy=false,alQuiet=false;function alOpen(id){if(alBusy)return;alBusy=true;app.classList.add("saindo");
  setTimeout(()=>{location.hash="#aula-"+id;app.classList.remove("saindo");app.classList.add("entrando");alBusy=false;setTimeout(()=>app.classList.remove("entrando"),1100)},480)}
function alStop(){if(alAnim){cancelAnimationFrame(alAnim);alAnim=0}}
function alSet(i){if(i===alAct)return;alAct=i;[...alRows.children].forEach((li,k)=>li.classList.toggle("on",k===i));const li=alRows.children[i];if(li){const r=li.getBoundingClientRect(),b=alist.getBoundingClientRect();if(r.top<b.top||r.bottom>b.bottom)alist.scrollTo({top:li.offsetTop-b.height/2,behavior:(calm||alQuiet)?"auto":"smooth"})}alPlay()}
/* Só o vídeo da aula ativa toca; os vizinhos já vão carregando */
function alPlay(){[...aview.querySelectorAll("video")].forEach(v=>{const k=[...aview.children].indexOf(v.closest(".av"));if(Math.abs(k-alAct)<=1&&!v.src&&v.dataset.src){v.src=v.dataset.src;v.preload="auto"}
  if(k===alAct&&!aview.hidden&&!calm){const p=v.play();if(p)p.catch(()=>{})}else v.pause()})}
function alSync(){const items=aview.children,top=aview.getBoundingClientRect().top+40;let best=0,bd=1e9;for(let k=0;k<items.length;k++){const d=Math.abs(items[k].getBoundingClientRect().top-top);if(d<bd){bd=d;best=k}}
  if(aview.scrollTop+aview.clientHeight>=aview.scrollHeight-2)best=items.length-1;alSet(best)}
/* como em artemiilebedev.com/work: o vídeo entra pequeno no canto inferior direito e cresce até a largura toda ao subir */
let alRaf=0;function alGrow(){if(alRaf)return;alRaf=requestAnimationFrame(()=>{alRaf=0;if(aview.hidden)return;const vb=aview.getBoundingClientRect(),H=vb.height,a=H*.78,b=H*.13;
  for(const it of aview.children){const t=it.getBoundingClientRect().top-vb.top;let p=(a-t)/(a-b);p=p<0?0:p>1?1:p;const f=.28+.72*(1-(1-p)*(1-p));it.style.width=(f*100).toFixed(3)+"%"}})}
function alFull(i){return i*(aview.clientWidth*6/7+12)}
function alGo(i){alStop();const el=aview.children[i];if(el)aview.scrollTo({top:alFull(i),behavior:calm?"auto":"smooth"});alSet(i)}
/* Aula aberta: menu recolhido e, sob ele, a aula e seus tópicos (00.1, 00.2…) e o capítulo do livro, no estilo da lista de Aulas */
const anav=$("anav"),anRows=$("anRows");
let anAula=null;
function anMark(now){const mk=anRows.querySelector(".an-mk");if(!mk)return;const li=anRows.querySelector("li.sub.cur")||anRows.querySelector("li.on");if(!li){mk.style.opacity=0;return}if(now)mk.style.transition="none";mk.style.opacity=1;let x=null,y=li.offsetTop+li.offsetHeight/2;if(li.classList.contains("sub")){const sp=li.querySelector("a span:last-child");if(sp&&sp.firstChild){const rg=document.createRange();rg.selectNodeContents(sp);const rs=rg.getClientRects(),r=rs[rs.length-1],o=anRows.getBoundingClientRect();if(r){x=Math.round(r.right-o.left+8);y=Math.round(r.top+r.height/2-o.top)}}}mk.style.left=x===null?"":x+"px";mk.style.right=x===null?"":"auto";mk.style.transform="translateY("+y+"px)";if(now){mk.offsetWidth;mk.style.transition=""}}
function anFill(a){anAula=a;anRows.textContent="";const tem=temTexto(a);const row=(cls,cols,href,k)=>{const li=document.createElement("li");if(cls)li.className=cls;const b=document.createElement("a");if(href)b.href=href;cols.forEach(t=>{const sp=document.createElement("span");sp.textContent=t;b.appendChild(sp)});
    if(tem&&k!==undefined){b.href="#aula-"+a.id;b.addEventListener("click",e=>{e.preventDefault();arGo(a,k)})}li.appendChild(b);anRows.appendChild(li)};
  row("on",[a.n,a.t],null,-1);(a.topicos||[]).forEach((t,k)=>row("sub"+(tem?" lk":""),[a.n+"."+(k+1),t],null,k));if(a.livro)row("liv",["Livro",a.livro],"#livro");
  {const mk=document.createElement("i");mk.className="an-mk";mk.setAttribute("aria-hidden","true");anRows.appendChild(mk);anMark(true);requestAnimationFrame(()=>anMark(true))}
  anav.hidden=false;anav.scrollTop=0;alTop();setTimeout(alTop,900)}
/* ---------- aula como página: rola de um tópico a outro e de uma aula para a seguinte ---------- */
const aread=$("aread");let arBuilt=false,arCur=-1;
function temTexto(a){return typeof CONTEUDO!=="undefined"&&!!CONTEUDO[a.id]}
function arAulas(){return AULAS.filter(temTexto)}
/* casos práticos: saem do fluxo da teoria e abrem numa tela por cima (marcados no conteúdo com <!--caso:Título|Série--> … <!--/caso-->) */
const CASO_FAM={"Dispositivos de auxílio à marcha":"A família do estudo de caso: dispositivos de auxílio à marcha manipulados por um ou dois braços, e seus acessórios. Os mais comuns são bengalas, muletas e andadores.","Veículos não motorizados":"A família deste estudo de caso: veículos não motorizados, como cadeiras de rodas, bicicletas e triciclos adaptados e outros veículos de propulsão humana."};
function arCasos(html){return html.replace(/<!--caso:([^|]*)\|(.*?)-->([\s\S]*?)<!--\/caso-->/g,(m,t,s,c)=>'<div class="ar-caso" data-caso><button type="button" class="ar-caso-b" aria-haspopup="dialog"><span class="ar-caso-k">Caso prático</span><span class="ar-caso-s">'+s+'</span><span class="ar-caso-t">'+t+'</span><span class="ar-caso-go" aria-hidden="true">Abrir</span></button><div class="ar-caso-c" hidden>'+(CASO_FAM[s]?'<div class="ar-caso-fam"><b>'+s+'</b><span>'+CASO_FAM[s]+'</span></div>':'')+c+'</div></div>')}
function arBuild(){if(arBuilt)return;arBuilt=true;const L=arAulas();{const cp=document.createElement("div");cp.className="ar-capa";cp.setAttribute("aria-hidden","true");aread.appendChild(cp)}L.forEach((a,j)=>{const sec=document.createElement("section");sec.className="ar-aula";sec.dataset.id=a.id;
    const hd=document.createElement("header");hd.className="ar-hd";const n=document.createElement("span");n.textContent=a.n;const t=document.createElement("h2");t.textContent=a.t;hd.append(n,t);
    const vd=(typeof VIDEOS_AULAS!=="undefined")&&VIDEOS_AULAS[a.n];if(vd){const v=document.createElement("video");v.muted=true;v.loop=true;v.playsInline=true;v.preload="none";v.dataset.src=vd.src;v.setAttribute("aria-hidden","true");const f=document.createElement("div");f.className="ar-cover";f.appendChild(v);const cr=document.createElement("a");cr.className="av-cr";cr.href=vd.link;cr.target="_blank";cr.rel="noopener";cr.textContent="Vídeo: "+vd.autor+" / Pexels";f.appendChild(cr);hd.appendChild(f)}
    sec.appendChild(hd);
    CONTEUDO[a.id].forEach((html,k)=>{const b=document.createElement("div");b.className="ar-sec";b.dataset.k=k;const h=document.createElement("h3");const sn=document.createElement("span");sn.textContent=a.n+"."+(k+1);h.append(sn,document.createTextNode(a.topicos[k]||""));b.appendChild(h);const c=document.createElement("div");c.className="ar-txt";c.innerHTML=arCasos(html);b.appendChild(c);sec.appendChild(b)});
    aread.appendChild(sec)});
    arInter(aread);arInter2(aread);if(typeof FIG_INIT==="function")FIG_INIT(aread);if(window.M3D)M3D.init(aread);aread.addEventListener("scroll",arSync,{passive:true});aread.addEventListener("wheel",arWheel,{passive:false});anav.addEventListener("wheel",e=>{if(!aread.hidden)arWheel(e)},{passive:false})}
/* figuras interativas das aulas */
function arInter(root){
  root.querySelectorAll("[data-tl]").forEach(tl=>{tl.querySelectorAll(".tl-f button").forEach(b=>b.addEventListener("click",()=>{tl.querySelectorAll(".tl-f button").forEach(x=>x.classList.toggle("on",x===b));const f=b.dataset.f;
    tl.querySelectorAll("ol>li").forEach(li=>li.classList.toggle("dim",!!f&&!((li.dataset.t||"").split(" ").includes(f))))}))});
  root.querySelectorAll("[data-fluxo]").forEach(fx=>{const out=fx.querySelector(".ar-fluxo-i");fx.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{fx.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));out.textContent=b.dataset.i;out.style.setProperty("--ic","var(--a1)");out.classList.add("tem")}));{const b=fx.querySelector("button.on");if(b){out.style.setProperty("--ic","var(--a1)");out.classList.add("tem")}}});
  root.querySelectorAll("[data-sps]").forEach(sp=>{const out=sp.querySelector(".sps-i"),dot=sp.querySelector(".sps-dot");const set=b=>{sp.querySelectorAll(".sps-c").forEach(x=>x.classList.toggle("on",x===b));out.textContent=b.dataset.i;dot.style.left=b.dataset.x+"%";out.style.setProperty("--ic","color-mix(in srgb,var(--g3) "+b.dataset.x+"%,var(--g1))");out.classList.add("tem","esc")};
    sp.querySelectorAll(".sps-c").forEach(b=>{b.addEventListener("click",()=>set(b));b.addEventListener("mouseenter",()=>set(b))});set(sp.querySelector(".sps-c.on"))});
  root.querySelectorAll("[data-venn]").forEach(vn=>{const out=vn.querySelector(".venn-i");vn.querySelectorAll("g[data-g]").forEach(g=>{g.setAttribute("tabindex","0");g.setAttribute("role","button");const go=()=>{vn.querySelectorAll("g[data-g]").forEach(x=>x.classList.toggle("on",x===g));out.textContent=g.dataset.i;out.style.setProperty("--ic","color-mix(in srgb,var(--a1) 40%,transparent)");out.classList.add("tem","vn")};g.addEventListener("click",go);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})})});
  root.querySelectorAll("[data-und]").forEach(u=>{const out=u.querySelector(".ar-und-i"),d=out.textContent;u.querySelectorAll(".bar span").forEach(sp=>{sp.addEventListener("mouseenter",()=>{out.textContent=sp.dataset.i;sp.classList.add("on");out.style.setProperty("--ic",getComputedStyle(sp).backgroundColor);out.classList.add("tem","esc")});sp.addEventListener("mouseleave",()=>{out.textContent=d;sp.classList.remove("on");out.classList.remove("tem","esc")})})})}
function arInter2(root){
  const setOut=(box,txt,cor)=>{const out=box.querySelector(":scope > .ar-out, :scope .ar-out");if(!out)return;out.textContent=txt;out.style.setProperty("--ic",cor||"var(--a1)");out.classList.add("tem")};
  const abaFoto=(bx,b)=>{const fg=bx.querySelector(".ar-abaf");if(!fg)return;const v=(b.dataset.f||"").split("|"),im=fg.querySelector("img"),lk=fg.querySelector("a");fg.hidden=!v[0];if(!v[0])return;const src="https://images.pexels.com/photos/"+v[0]+"/"+(v[3]||"pexels-photo-"+v[0]+".jpeg")+"?auto=compress&cs=tinysrgb&w=900";if(im.getAttribute("src")===src)return;fg.classList.add("tr");const fim=()=>fg.classList.remove("tr");im.onload=fim;im.onerror=fim;im.src=src;im.alt=v[2]||"";lk.href="https://www.pexels.com/photo/"+v[0]+"/";lk.textContent="Foto: "+(v[1]||"")+" / Pexels"};
  root.querySelectorAll("[data-abas]").forEach(bx=>{const bs=[...bx.querySelectorAll(".ar-abas button")];const go=b=>{bs.forEach(x=>x.classList.toggle("on",x===b));setOut(bx,b.dataset.i);abaFoto(bx,b);if(bx.hasAttribute("data-mat")){const cs=(b.dataset.c||"").split(" ");bx.querySelectorAll(".ar-mat [data-c],.ar-passos [data-c]").forEach(c=>c.classList.toggle("on",cs.includes(c.dataset.c)))}};bs.forEach(b=>b.addEventListener("click",()=>go(b)));const f=bx.querySelector(".ar-abas button.on");if(f)go(f)});
  root.querySelectorAll("[data-modo]").forEach(bx=>{const bs=[...bx.querySelectorAll(".ar-modos button")];const go=b=>{bs.forEach(x=>x.classList.toggle("on",x===b));const m=b.dataset.m;bx.dataset.m=m;bx.querySelectorAll("[data-"+m+"]").forEach(el=>{const v=el.getAttribute("data-"+m).split(",");el.style.left=v[0]+"%";el.style.width=v[1]+"%"});if(b.dataset.i)setOut(bx,b.dataset.i)};bs.forEach(b=>b.addEventListener("click",()=>go(b)));go(bx.querySelector(".ar-modos button.on")||bs[0])});
  const NS="http://www.w3.org/2000/svg";root.querySelectorAll(".ar-svg svg").forEach((sv,si)=>{const mid="arS"+si,fl=[...sv.querySelectorAll(".fl")];if(!fl.length)return;const df=document.createElementNS(NS,"defs");df.innerHTML='<marker id="'+mid+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 Z" fill="context-stroke"/></marker>';sv.insertBefore(df,sv.firstChild);
    fl.forEach(el=>{if(el.tagName==="path"){const ps=el.getAttribute("d").split(/(?=M)/).map(x=>x.trim()).filter(Boolean);ps.forEach((d,i)=>{const n=i?el.cloneNode(false):el;n.setAttribute("d",d);n.setAttribute("marker-end","url(#"+mid+")");if(el.classList.contains("fl2"))n.setAttribute("marker-start","url(#"+mid+")");if(i)el.parentNode.insertBefore(n,el.nextSibling)})}else el.setAttribute("marker-end","url(#"+mid+")")})});
  root.querySelectorAll("[data-svg]").forEach(bx=>{bx.querySelectorAll("g[data-i]").forEach((g,gi)=>{const cor="var(--a"+(g.dataset.c||gi%4+1)+")";g.style.setProperty("--gc",cor);const z=g.querySelector("rect.z");if(z&&+z.getAttribute("width")>=60&&+z.getAttribute("height")>=22&&!g.querySelector(".zona")){const t=document.createElementNS(NS,"rect");t.setAttribute("class","tg");t.setAttribute("x",z.getAttribute("x"));t.setAttribute("y",z.getAttribute("y"));t.setAttribute("width","5");t.setAttribute("height",z.getAttribute("height"));z.after(t)}g.setAttribute("tabindex","0");g.setAttribute("role","button");const go=()=>{bx.querySelectorAll("g[data-i]").forEach(x=>x.classList.toggle("on",x===g));const lk=(g.dataset.lk||"").split(" ").filter(Boolean);bx.querySelectorAll("[data-k]").forEach(x=>x.classList.toggle("lk",lk.includes(x.dataset.k)));bx.classList.toggle("tlk",lk.length>0);setOut(bx,g.dataset.i,"color-mix(in srgb,"+cor+" 45%,transparent)");const o=bx.querySelector(".ar-out");if(o)o.classList.add("vn")};g.addEventListener("click",go);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})})});
  root.querySelectorAll("[data-filtro]").forEach(bx=>{const bs=[...bx.querySelectorAll(".ar-modos button[data-f]")];bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.classList.toggle("on",x===b));const f=b.dataset.f;bx.querySelectorAll("[data-t]").forEach(el=>el.classList.toggle("dim",!!f&&!(el.dataset.t||"").split(" ").includes(f)));if(b.dataset.i)setOut(bx,b.dataset.i)}))});
  root.querySelectorAll("[data-cruz]").forEach(t=>{t.querySelectorAll("[data-col]").forEach(h=>{if(h.tagName!=="TH")return;h.setAttribute("tabindex","0");const go=()=>{const k=h.dataset.col,on=!h.classList.contains("on");t.querySelectorAll("[data-col]").forEach(c=>c.classList.toggle("on",on&&c.dataset.col===k));t.classList.toggle("foco",on)};h.addEventListener("click",go);h.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})})});
  /* figuras do livro: anel de atividades e quadro de entradas, tarefas e saídas (js/livro.js) */
  root.querySelectorAll("[data-liv]").forEach(bx=>{const out=bx.querySelector(".ar-out");const sec=()=>bx.closest(".ar-aula");
    bx.querySelectorAll("[data-i],[data-go]").forEach(b=>{if(b.tagName!=="BUTTON"){b.setAttribute("tabindex","0");b.setAttribute("role","button")}
      const go=()=>{if(b.dataset.go!=null&&!b.dataset.i){const s=sec();if(s)arGo({id:s.dataset.id},+b.dataset.go);return}
        bx.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));b.classList.add("on");if(!out)return;out.textContent=b.dataset.i+" ";
        (b.dataset.l||"").split(";").filter(Boolean).forEach(v=>{const i=v.indexOf("|"),t=v.slice(0,i),h=v.slice(i+1),a=document.createElement("a");a.className="lv-a";a.textContent=t+" \u2192";
          if(h.startsWith("k:")){a.href="#";a.addEventListener("click",e=>{e.preventDefault();const s=sec();if(s)arGo({id:s.dataset.id},+h.slice(2))})}else a.href=h;out.appendChild(a)});
        out.style.setProperty("--ic","color-mix(in srgb,var(--gc) 45%,transparent)");out.classList.add("tem","vn")};
      b.addEventListener("click",go);b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})})});
  root.querySelectorAll("[data-modelo]").forEach(md=>{const out=md.querySelector(".ar-out");md.querySelectorAll("[data-i]").forEach(b=>b.addEventListener("click",()=>{md.querySelectorAll("[data-i]").forEach(x=>x.classList.toggle("on",x===b));md.querySelectorAll(".mc-et").forEach(e=>e.classList.toggle("sel",e.contains(b)));md.dataset.p=b.dataset.p||"";out.textContent=b.dataset.i;out.style.setProperty("--ic",getComputedStyle(b.closest(".mc-et")||b).getPropertyValue("--ec")||"var(--a1)");out.classList.add("tem");if(b.dataset.a){const a=document.createElement("a");a.href="#aula-"+b.dataset.a;a.className="ar-ir";a.textContent="Abrir a aula "+b.dataset.n+" →";out.appendChild(document.createTextNode(" "));out.appendChild(a)}}));const f=md.querySelector("[data-i].on");if(f)f.click()});
  root.querySelectorAll("[data-morf]").forEach(t=>{const out=t.parentElement.querySelector(".ar-out");const rows=[...t.querySelectorAll("tbody tr")];const show=()=>{const parts=rows.map(r=>{const c=r.querySelector("td.sel");return c?r.querySelector("th").textContent+": "+c.textContent:null}).filter(Boolean);if(!out)return;out.textContent=parts.length?"Alternativa montada. "+parts.join(" · ")+(parts.length<rows.length?" · (falta escolher "+(rows.length-parts.length)+")":""):"Escolha um princípio de solução em cada linha.";out.style.setProperty("--ic","var(--a1)");out.classList.add("tem")};rows.forEach(r=>r.querySelectorAll("td").forEach(c=>{c.setAttribute("tabindex","0");const go=()=>{const on=!c.classList.contains("sel");r.querySelectorAll("td").forEach(x=>x.classList.remove("sel"));c.classList.toggle("sel",on);show()};c.addEventListener("click",go);c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})}));show()});
  root.querySelectorAll("[data-alt]").forEach(b=>b.addEventListener("click",()=>{const c=b.closest("[data-altbox]");const on=c.classList.toggle("alt");b.classList.toggle("on",on);b.textContent=on?b.dataset.off:b.dataset.on}))}
/* tela por cima da página: casos práticos e modelo ampliado */
const modal=$("arModal");let modalBack=null;
function modalOpen(node,k,t,cls){modalClose();modal.className="ar-modal"+(cls?" "+cls:"");modal.querySelector(".ar-modal-k").textContent=k||"";modal.querySelector("h4").textContent=t||"";const ph=document.createComment("modal");node.parentNode.insertBefore(ph,node);modal.querySelector(".ar-modal-c").appendChild(node);modalBack={node,ph,foco:document.activeElement};modal.hidden=false;modal.querySelector(".ar-modal-sc").scrollTop=0;void modal.offsetWidth;modal.classList.add("ab");modal.querySelector(".ar-modal-x").focus({preventScroll:true});document.dispatchEvent(new CustomEvent("armodal",{detail:{open:true,node}}))}
function modalClose(){if(!modalBack)return;const {node,ph,foco}=modalBack;modalBack=null;ph.parentNode.insertBefore(node,ph);ph.remove();modal.classList.remove("ab");modal.hidden=true;if(foco&&foco.focus)foco.focus({preventScroll:true});document.dispatchEvent(new CustomEvent("armodal",{detail:{open:false,node}}))}
window.arModal={open:modalOpen,close:modalClose};
aread.addEventListener("click",e=>{const b=e.target.closest(".ar-caso-b");if(!b)return;const c=b.parentNode.querySelector(".ar-caso-c");if(!c)return;c.hidden=false;modalOpen(c,"Caso prático",b.querySelector(".ar-caso-s").textContent+" · "+b.querySelector(".ar-caso-t").textContent,"caso")});
document.addEventListener("armodal",e=>{const n=e.detail.node;if(!e.detail.open&&n&&n.classList&&n.classList.contains("ar-caso-c"))n.hidden=true});
modal.addEventListener("click",e=>{if(e.target===modal||e.target.closest(".ar-modal-x"))modalClose()});
addEventListener("keydown",e=>{if(modalBack&&e.key==="Escape"){e.stopImmediatePropagation();e.preventDefault();modalClose()}},true);
addEventListener("hashchange",modalClose);
function arShow(a){arBuild();aread.hidden=false;aread.classList.remove("arIn");void aread.offsetWidth;aread.classList.add("arIn");clearTimeout(arShow.t);arShow.t=setTimeout(()=>aread.classList.remove("arIn"),2200);aread.querySelectorAll(".ar-aula").forEach(s=>{s.hidden=s.dataset.id!==a.id});aread.querySelectorAll(".ar-cover video").forEach(v=>{if(!v.paused)v.pause()});arStopAnim();aread.scrollTop=0;actrl.hidden=false;app.classList.add("lendo");acApply(false);arCur=-1;arTopPad();arThs();requestAnimationFrame(()=>{arGo(a,-1,true);arSync()})}
function arHide(){aread.hidden=true;actrl.hidden=true;app.classList.remove("lendo","claro");app.removeAttribute("data-pal");aread.querySelectorAll("video").forEach(v=>v.pause())}
/* em tela larga a leitura começa logo abaixo da linha do topo (frase, cidade, relógio), e não mais na altura do fim do painel: mais área para a aula */
function arTopPad(){const ap=app.getBoundingClientRect().top,ln=document.querySelector(".status"),alto=!small.matches&&ln&&ln.offsetHeight>0;const v=Math.round(alto?ln.getBoundingClientRect().bottom-ap+18:panel.getBoundingClientRect().bottom-ap+22)+"px";aread.style.paddingTop=v;aread.style.setProperty("--pt",v)}
function arGo(a,k,now){arStopAnim();const sec=aread.querySelector('.ar-aula[data-id="'+a.id+'"]');if(!sec)return;const el=k>=0?sec.querySelector('.ar-sec[data-k="'+k+'"]'):sec;const pt=parseFloat(aread.style.paddingTop)||0;
  const y=aread.scrollTop+el.getBoundingClientRect().top-aread.getBoundingClientRect().top-pt;aread.scrollTo({top:y,behavior:(now||calm)?"auto":"smooth"})}
/* altura do título preso de cada tópico (--th), para a linha de título das tabelas parar logo abaixo dele;
   medida com uma régua de 100 px posta dentro da aula, para valer com qualquer zoom e em qualquer navegador */
function arThs(){if(aread.hidden)return;const au=aread.querySelector(".ar-aula:not([hidden])");if(!au)return;const rg=document.createElement("div");rg.style.cssText="position:absolute;visibility:hidden;width:1px;height:100px";au.appendChild(rg);const e=rg.getBoundingClientRect().height/100||1;rg.remove();
  const hs=[...au.querySelectorAll(".ar-sec>h3")],vs=hs.map(h=>Math.round(h.getBoundingClientRect().height/e*10)/10);hs.forEach((h,i)=>{if(vs[i]>0)h.parentNode.style.setProperty("--th",vs[i]+"px")})}
/* ajustes de leitura: paleta (escuro/claro e cores) e zoom, guardados no navegador */
const actrl=$("actrl"),ZMIN=1,ZMAX=1.5;let pref={m:"escuro",p:"menta",zf:1};try{Object.assign(pref,JSON.parse(localStorage.getItem("ep-leitura")||"{}"))}catch(e){}delete pref.z;
function acApply(keep){let anchor=null,off=0;if(keep&&!aread.hidden){const pt=aread.getBoundingClientRect().top+(parseFloat(aread.style.paddingTop)||0);for(const b of aread.querySelectorAll(".ar-sec")){const r=b.getBoundingClientRect();if(r.bottom>pt){anchor=b;off=r.top-pt;break}}}
  app.classList.toggle("claro",pref.m==="claro");app.dataset.pal=pref.p;pref.zf=Math.round(Math.max(ZMIN,Math.min(ZMAX,+pref.zf||1))*100)/100;app.style.setProperty("--z",pref.zf);{const pc=Math.round(pref.zf*100),x=((pref.zf-ZMIN)/(ZMAX-ZMIN)*100)+"%";$("zVal").textContent=pc+"%";$("zVal").style.left=x;$("zMk").style.left=x;$("zSl").setAttribute("aria-valuenow",pc);$("zSl").setAttribute("aria-valuetext",pc+"%")}
  actrl.querySelectorAll("[data-m]").forEach(b=>b.classList.toggle("on",b.dataset.m===pref.m));actrl.querySelectorAll("[data-p]").forEach(b=>{b.classList.toggle("on",b.dataset.p===pref.p);b.setAttribute("aria-pressed",b.dataset.p===pref.p)});
  try{localStorage.setItem("ep-leitura",JSON.stringify(pref))}catch(e){}
  arThs();
  if(anchor){const pt=aread.getBoundingClientRect().top+(parseFloat(aread.style.paddingTop)||0);aread.scrollTop+=anchor.getBoundingClientRect().top-pt-off}}
actrl.querySelectorAll("[data-m]").forEach(b=>b.addEventListener("click",()=>{pref.m=b.dataset.m;acApply(true)}));
actrl.querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>{pref.p=b.dataset.p;acApply(true)}));
{const zs=$("zSl");let drag=false;const at=e=>{const r=zs.getBoundingClientRect();pref.zf=ZMIN+Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*(ZMAX-ZMIN);acApply(true)};
  zs.addEventListener("pointerdown",e=>{drag=true;zs.setPointerCapture(e.pointerId);at(e);e.preventDefault()});zs.addEventListener("pointermove",e=>{if(drag)at(e)});zs.addEventListener("pointerup",()=>{drag=false});zs.addEventListener("pointercancel",()=>{drag=false});
  zs.addEventListener("keydown",e=>{const d={ArrowRight:.01,ArrowUp:.01,ArrowLeft:-.01,ArrowDown:-.01,PageUp:.05,PageDown:-.05}[e.key];if(e.key==="Home")pref.zf=ZMIN;else if(e.key==="End")pref.zf=ZMAX;else if(d)pref.zf+=d;else return;e.preventDefault();e.stopPropagation();acApply(true)})}
addEventListener("keydown",e=>{if(aread.hidden||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.key==="+"||e.key==="="){pref.zf+=.05;acApply(true)}else if(e.key==="-"){pref.zf-=.05;acApply(true)}});
function arSync(){if(aread.hidden)return;const rb=aread.getBoundingClientRect(),pt=Math.max((parseFloat(aread.style.paddingTop)||0)+rb.top+40,rb.top+rb.height*.4);let curA=null,curK=-1;
  curA=aread.querySelector(".ar-aula:not([hidden])");if(!curA)return;
  curA.querySelectorAll(".ar-sec").forEach(b=>{if(b.getBoundingClientRect().top<=pt)curK=+b.dataset.k});
  if(aread.scrollTop+aread.clientHeight>=aread.scrollHeight-2)curK=CONTEUDO[curA.dataset.id].length-1;
  const a=byId(curA.dataset.id);if(a!==anAula){anFill(a);aula=a;homePos=AULAS.indexOf(a);history.replaceState(null,"","#aula-"+a.id);document.title=a.n+" "+a.t+" · Engenharia do Produto";crumbs()}
  [...anRows.querySelectorAll("li.sub")].forEach((li,k)=>li.classList.toggle("cur",k===curK));anMark();
  aread.querySelectorAll(".ar-cover video").forEach(v=>{const r=v.getBoundingClientRect(),vis=r.bottom>0&&r.top<innerHeight;if(vis){if(!v.getAttribute("src"))v.src=v.dataset.src;if(v.paused&&!calm){const p=v.play();if(p)p.catch(()=>{})}}else if(!v.paused)v.pause()})}
let arTgt=0,arPos=0,arAnim=0;
function arWheel(e){if(small.matches)return;e.preventDefault();const max=aread.scrollHeight-aread.clientHeight;if(!arAnim){arPos=aread.scrollTop;arTgt=arPos}
  arTgt=Math.max(0,Math.min(max,arTgt+(e.deltaMode===1?32:1)*e.deltaY*.5));if(!arAnim)arAnim=requestAnimationFrame(arStep)}
function arStep(){const d=arTgt-arPos;if(Math.abs(d)<.4){arPos=arTgt;aread.scrollTop=arPos;arAnim=0;return}arPos+=d*(calm?1:.07);aread.scrollTop=arPos;arAnim=requestAnimationFrame(arStep)}
function arStopAnim(){if(arAnim){cancelAnimationFrame(arAnim);arAnim=0}}
function alTop(){if(!aread.hidden&&!small.matches)arTopPad();if(!anav.hidden&&!small.matches)anav.style.top=Math.round(panel.getBoundingClientRect().bottom-app.getBoundingClientRect().top+22)+"px";if(!alist.hidden&&!small.matches)alist.style.top=Math.round(panel.getBoundingClientRect().bottom-app.getBoundingClientRect().top+22)+"px"}
addEventListener("resize",alTop);
function showAulas(on){app.classList.toggle("modo-lista",on);alist.hidden=!on;aview.hidden=!on;if(!on)aview.querySelectorAll("video").forEach(v=>v.pause());if(on){alBuild();setTimeout(()=>{(window.requestIdleCallback||setTimeout)(()=>{if(route==="aulas")arBuild()})},1500);alTop();setTimeout(alTop,900);alAct=-1;alQuiet=true;alSet(Math.max(0,homePos||0));requestAnimationFrame(()=>{const i=Math.max(0,homePos||0);alStop();aview.scrollTop=alFull(i);alSet(i);alQuiet=false;alGrow()});app.classList.remove("aulasIn");void app.offsetWidth;app.classList.add("aulasIn");clearTimeout(showAulas.t);showAulas.t=setTimeout(()=>app.classList.remove("aulasIn"),1400)}}
/* ---------- vídeos: fita de miniaturas e player grande ---------- */
function vidItems(){return VIDEOAULAS.map((v,i)=>({loop:(()=>{const x=(typeof VIDEOS_VA!=="undefined")&&VIDEOS_VA[i];return typeof x==="string"?VIDEOS_AULAS[x]:x})(),src:"https://i.ytimg.com/vi/"+v.id+"/hqdefault.jpg",alt:v.t,cap:pad(i+1)+" · "+v.t,meta:v.dur,l2:"",l3:v.dur,video:v.id,umaLinha:true}))}
const vp=$("vplayer");
function openVid(it){vp.textContent="";const f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+it.video+"?autoplay=1&rel=0&list="+PLAYLIST;f.title=it.alt;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;vp.appendChild(f);vp.hidden=false;app.classList.add("playing");ring.querySelectorAll("video").forEach(v=>v.pause());expand.hidden=false;expand.textContent="Fechar"}
function closeVid(){if(vp.hidden)return;vp.hidden=true;vp.textContent="";app.classList.remove("playing");mark();expand.hidden=route!=="videos";expand.textContent="Fechar"}
function show(){const h=(location.hash||"").slice(1);setList(false);closeBox();closeVid();showAulas(false);anav.hidden=true;arHide();
  const m=/^aula-(.+)$/.exec(h);aula=m?byId(m[1]):null;route=aula?"aula":(PAGINAS[h]?h:(h==="aulas"?"aulas":"inicio"));setHero(["inicio","professor","disciplina","livro"].includes(route),route==="inicio");
  document.querySelectorAll("#menu a").forEach(a=>{const r=a.getAttribute("href").slice(1);if(r===route||(r==="aulas"&&route==="aula"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(aula){const last=AULAS.indexOf(aula);build(slidesOf(aula),0);setPage(false);homePos=last;panel.classList.add("compact");menuBtn.hidden=false;menuBtn.textContent="Aulas";expand.hidden=false;expand.textContent="Fechar";anFill(aula);if(temTexto(aula)){build([],0);arShow(aula)}document.title=aula.n+" "+aula.t+" · Engenharia do Produto"}
  else if(route==="inicio"){build([],0);setPage(false);document.title="Engenharia do Produto · Marcel de Gois Pinto"}
  else if(route==="videos"){build(vidItems(),0);setPage(false);panel.classList.add("compact");menuBtn.hidden=false;menuBtn.textContent="Vídeos";expand.hidden=false;expand.textContent="Fechar";document.title="Os vídeos · Engenharia do Produto"}
  else if(route==="aulas"){build([],0);setPage(false);panel.classList.add("compact");menuBtn.hidden=false;menuBtn.textContent="Aulas";expand.hidden=false;expand.textContent="Fechar";showAulas(true);document.title="As aulas · Engenharia do Produto"}
  else{const p=PAGINAS[route];fillPage(p.html,p);if(p.fita)build(slidesOf(byId(p.fita)),0);else build(lessons(),homePos);setPage(true,p);$("pgMid").scrollTop=0;document.title=p.titulo+" · Engenharia do Produto"}
  phrases(route);
  crumbs()}
let homePos=0;
addEventListener("hashchange",show);

/* ---------- slide ampliado ---------- */
let bi=0;
function paintBox(){const it=items[bi];$("boxImg").src=it.src;$("boxImg").alt=it.alt;$("boxN").textContent=it.cap+"   "+it.meta}
function openBox(i){bi=i;paintBox();box.hidden=false;$("boxClose").focus()}
function closeBox(){if(!box.hidden){box.hidden=true;go(bi);stage.focus({preventScroll:true})}}
function stepBox(d){bi=Math.max(0,Math.min(items.length-1,bi+d));paintBox()}
$("boxPrev").addEventListener("click",()=>stepBox(-1));$("boxNext").addEventListener("click",()=>stepBox(1));$("boxClose").addEventListener("click",closeBox);
box.addEventListener("click",e=>{if(e.target===box)closeBox()});
addEventListener("keydown",e=>{if(box.hidden){if(e.key==="Escape"){if(!vp.hidden)closeVid();else if(!list.hidden)setList(false);else if(!page.hidden)closePage()}return}
  if(e.key==="Escape")closeBox();else if(e.key==="ArrowLeft"){stepBox(-1);e.preventDefault()}else if(e.key==="ArrowRight"){stepBox(1);e.preventDefault()}});

/* porta para o controle pelo celular (js/controle.js) */
window.EP={get rota(){return route},get aula(){return aula},get pref(){return pref},get modalBack(){return modalBack},aread,actrl,anRows,modal,calm,small,byId,temTexto,arAulas,arGo,arStopAnim,acApply,modalClose};

if(window.ResizeObserver)new ResizeObserver(()=>arThs()).observe(aread);else addEventListener("resize",arThs);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(arThs);
show();
})();

/* Som curto ao passar o mouse nos links do menu (gerado na hora, sem arquivo de áudio).
   Os navegadores só liberam som depois do primeiro clique ou toque na página. */
(function(){
  let ctx=null,last=0;
  const unlock=()=>{if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(AC)ctx=new AC()}if(ctx&&ctx.state==="suspended")ctx.resume()};
  ["pointerdown","keydown","touchstart"].forEach(e=>addEventListener(e,unlock,{passive:true}));
  /* Bip único em tom médio (Lá, 880 Hz), o mesmo para todos os itens. */
  function tick(){if(!ctx||ctx.state!=="running")return;const now=ctx.currentTime;if(now-last<.05)return;last=now;
    const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=880;
    g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.08,now+.004);g.gain.setValueAtTime(.08,now+.045);g.gain.exponentialRampToValueAtTime(.0001,now+.075);
    o.connect(g).connect(ctx.destination);o.start(now);o.stop(now+.09)}
  document.addEventListener("mouseover",e=>{const a=e.target.closest(".menu a,#menuBtn,#expand,.p-name");if(!a||a.contains(e.relatedTarget))return;tick()});
})();
