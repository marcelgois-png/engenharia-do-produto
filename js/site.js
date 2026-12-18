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
    const im=document.createElement("img");im.alt=it.alt;im.dataset.src=it.src;im.decoding="async";b.appendChild(im);
    b.addEventListener("click",e=>{if(moved){e.preventDefault();return}if(i!==Math.round(tgt)||i!==pos){e.preventDefault();go(i)}else if(!it.href)openBox(i)});
    ring.appendChild(b);return b});
  jump(start||0);fillList()}
/* A fita fica reta quando parada e se curva enquanto anda; o item ativo ancora logo à direita do painel. */
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,small=matchMedia("(max-width:860px)");
let cur=0,tgt=0,kk=0,raf=0,wake=0,ax=0,aw=300,snapT=0;
function measure(){const W=app.clientWidth;if(small.matches){aw=Math.min(260,W-90);ax=(W-aw)/2}else{aw=Math.max(220,W*.2333);ax=((app.classList.contains("reading")&&!page.hidden?page:panel).getBoundingClientRect().right)-app.getBoundingClientRect().left+30}
  app.style.setProperty("--ax",ax+"px");app.style.setProperty("--aw",aw+"px")}
function paint(){const step=aw+8,W=app.clientWidth,k=kk<.02?0:kk,Rk=k?R/k:0,th=k?step/Rk*180/Math.PI:0;
  els.forEach((el,i)=>{const d=i-cur,x=ax+d*step,vis=k?Math.abs(d*th)<=80:(x<W+step&&x>-2*step);
    el.style.transform=k?"translateX("+ax+"px) translateZ("+Rk+"px) rotateY("+(-d*th)+"deg) translateZ("+(-Rk)+"px)":"translateX("+x+"px)";
    el.style.opacity=vis?1:0;el.style.visibility=vis?"visible":"hidden"})}
function mark(){els.forEach((el,i)=>{el.classList.toggle("on",i===pos);el.tabIndex=i===pos?0:-1;if(Math.abs(i-pos)<=6){const im=el.firstChild;if(!im.src&&im.dataset.src)im.src=im.dataset.src}});
  const it=items[pos];if(it){$("capT").textContent=it.cap;$("capM").textContent=it.meta}}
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
function wheel(e){if(!list.hidden||!box.hidden||e.target.closest(".panel,.page"))return;e.preventDefault();const dl=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===1?32:1);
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
    const show=()=>{bg.style.backgroundImage="url("+it.src+")";bg.classList.add("on")};a.addEventListener("mouseenter",show);a.addEventListener("focus",show);
    a.addEventListener("click",e=>{if(!it.href){e.preventDefault();setList(false);go(i)}});list.appendChild(a)})}
function setList(on){app.classList.toggle("listing",on);list.hidden=!on;$("listBtn").setAttribute("aria-pressed",on);$("listLbl").textContent=on?"Fita":"Lista";if(!on)bg.classList.remove("on")}
$("listBtn").addEventListener("click",()=>setList(list.hidden));

/* ---------- seção aberta ---------- */
let curP=null;
const menuBtn=$("menuBtn");
function setMenu(on){panel.classList.toggle("showmenu",on);menuBtn.setAttribute("aria-expanded",on)}
menuBtn.addEventListener("click",()=>{if(info){panel.scrollTo({top:0,behavior:"smooth"});return}setMenu(true);const a=$("menu").querySelector("a");if(a)a.focus()});
/* Estilo "information": o painel rola por inteiro, o topo fica preso e o menu recolhe ao rolar. */
let info=false;
panel.addEventListener("scroll",()=>{if(!info)return;const was=panel.classList.contains("compact"),y=panel.scrollTop,c=was?y>2:y>140;if(c!==was){panel.classList.toggle("compact",c);menuBtn.hidden=!c;if(!c)setMenu(false)}},{passive:true});
function setPage(open,p){page.hidden=!open;info=open&&!!(p&&p.info);panel.classList.toggle("info",info);panel.scrollTop=0;panel.classList.toggle("compact",open&&!info);menuBtn.hidden=!open||info;setMenu(false);app.classList.toggle("reading",open);const full=open&&!!(p&&p.lado),hasX=open&&!!(p&&p.esq);
  page.classList.toggle("solo",open&&!full);app.classList.toggle("full",full);extra.hidden=!hasX;panel.classList.toggle("open",hasX);
  expand.hidden=!(open||route==="aula");expand.textContent=open?"Fechar":"Sobre a aula";expand.setAttribute("aria-expanded",open);kick(900)}
function closePage(){if(route==="aula")setPage(false);else location.hash="#aulas"}
expand.addEventListener("click",()=>{if(!page.hidden)closePage();else if(aula){fillPage(aulaHtml(aula),null);setPage(true,null);$("pgMid").scrollTop=0}});
function mk(tag,txt,cls){const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e}
function fillPage(src,p){pgText.textContent="";pgSide.textContent="";extra.textContent="";let root=src;if(typeof src==="string"){root=document.createElement("div");root.innerHTML=src}
  let sec=null;[...root.children].forEach(n=>{if(n.tagName==="H2"||!sec){sec=mk("section");pgText.appendChild(sec)}sec.appendChild(n)});
  const pr=pgText.querySelector("[data-programa]");if(pr)rowsPrograma(pr);const vd=pgText.querySelector("[data-videos]");if(vd)rowsVideos(vd);
  if(p&&p.lado){if(p.lado.rotulo)pgSide.appendChild(mk("h3",p.lado.rotulo));const box_=p.lado.grade?mk("div",null,"grade"):pgSide;if(p.lado.grade)pgSide.appendChild(box_);p.lado.fotos.forEach(f=>{const fg=mk("figure");if(f.src){const im=mk("img");im.loading="lazy";im.src=f.src;im.alt=f.alt||"";fg.appendChild(im)}else fg.appendChild(mk("div",f.falta,"ph"));
      if(f.cap){const fc=mk("figcaption");f.cap.forEach(t=>{if(typeof t==="string")fc.appendChild(mk("span",t));else{const a=mk("a",t.t);a.href=t.href;a.target="_blank";a.rel="noopener";a.className="credit";fc.appendChild(a)}});fg.appendChild(fc)}box_.appendChild(fg)});if(p.lado.legenda){const lg=mk("div",null,"grade-cap");p.lado.legenda.forEach(t=>lg.appendChild(mk("span",t)));pgSide.appendChild(lg)}}
  if(p&&p.esq)p.esq.forEach(row=>{const r=mk("div",null,"x-row");row.forEach(col=>{const d=mk("div");if(col.full)d.className="full";d.appendChild(mk("h3",col.t));if(col.p){const box=mk("div");[].concat(col.p).forEach(t=>box.appendChild(mk("p",t)));d.appendChild(box);r.appendChild(d);return}const ul=mk("ul");col.l.forEach(it=>{const li=mk("li");
      if(typeof it==="string")li.textContent=it;else if(it.href){const a=mk("a",it.t);a.href=it.href;if(!it.href.startsWith("#")){a.target="_blank";a.rel="noopener"}li.appendChild(a)}else li.appendChild(mk("span",it.falta,"todo"));ul.appendChild(li)});d.appendChild(ul);r.appendChild(d)});extra.appendChild(r)})}

/* ---------- frases que se alternam ---------- */
const FR=typeof FRASES!=="undefined"?FRASES:{};let frT=0,frI=0,frSet=[];
function scramble(el,text){el.setAttribute("aria-label",text);clearInterval(el._s);if(calm){el.textContent=text;return}const A="ABCDEFGHIJKLMNOPQRSTUVWXYZ/_+",t0=performance.now(),D=1000;
  el._s=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/D),n=Math.floor(k*text.length);let s=text.slice(0,n);for(let i=n;i<text.length;i++)s+=text[i]===" "?" ":A[Math.random()*A.length|0];el.textContent=s;if(k>=1)clearInterval(el._s)},45)}
function nextPhrase(){if(!frSet.length)return;const t=frSet[frI++%frSet.length];scramble($("phrase"),t)}
function phrases(r){frSet=FR[r]||FR.aulas||[];frI=0;clearInterval(frT);nextPhrase();if(frSet.length>1)frT=setInterval(nextPhrase,7000)}
function rowsPrograma(ul){AULAS.forEach(a=>{const li=document.createElement("li");li.innerHTML="<span></span><a></a><span></span>";li.children[0].textContent=a.n;li.children[1].textContent=a.t;li.children[1].href="#aula-"+a.id;li.children[2].textContent=a.e;ul.appendChild(li)})}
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
  if(aula){const i=AULAS.indexOf(aula);add("← Todas as aulas","#aulas");if(i>0)add("‹ "+AULAS[i-1].n+" "+AULAS[i-1].t,"#aula-"+AULAS[i-1].id);if(i<AULAS.length-1)add(AULAS[i+1].n+" "+AULAS[i+1].t+" ›","#aula-"+AULAS[i+1].id)}}
function slidesOf(a){return Array.from({length:a.s},(_,k)=>({src:img(a.id,k+1),alt:"Aula "+a.n+", "+a.t+": slide "+(k+1)+" de "+a.s,cap:a.n+" "+a.t,meta:"Slide "+pad(k+1)+"/"+pad(a.s),l2:"Slide "+pad(k+1),l3:a.e}))}
function lessons(){return AULAS.map(a=>({src:img(a.id,1),alt:"Capa da aula "+a.n+": "+a.t,href:"#aula-"+a.id,cap:a.n+" "+a.t,meta:a.e+"   "+a.s+" slides",l2:a.e,l3:a.s+" slides"}))}
/* ---------- página inicial: vídeos em sequência ---------- */
const hero=$("hero"),vA=$("heroA"),vB=$("heroB"),heroCr=$("heroCr");let hv=0,hOn=false,hCur=vA;
function heroLoad(v,i){const c=VIDEOS_INICIO[i];v.src=c.src;v.load()}
function heroShow(i){const c=VIDEOS_INICIO[i];heroCr.textContent=c.tema+"  ·  Vídeo: "+c.autor+" / Pexels";heroCr.href=c.link}
function heroNext(){if(!hOn)return;const nx=(hv+1)%VIDEOS_INICIO.length,other=hCur===vA?vB:vA;if(!other.src.endsWith(VIDEOS_INICIO[nx].src.split("/").pop()))heroLoad(other,nx);other.currentTime=0;const p=other.play();if(p)p.catch(()=>{});other.classList.add("on");hCur.classList.remove("on");const old=hCur;setTimeout(()=>old.pause(),900);hCur=other;hv=nx;heroShow(hv);const nn=(hv+1)%VIDEOS_INICIO.length,o2=hCur===vA?vB:vA;setTimeout(()=>{if(hOn)heroLoad(o2,nn)},1200)}
[vA,vB].forEach(v=>{v.addEventListener("timeupdate",()=>{if(v===hCur&&v.duration&&v.currentTime>Math.min(v.duration-0.9,11))heroNext()});v.addEventListener("error",()=>{if(v===hCur)heroNext()})});
function setHero(on){hOn=on;hero.hidden=!on;app.classList.toggle("home",on);if(on){if(!vA.src){heroLoad(vA,0);vA.classList.add("on");hCur=vA;hv=0;heroShow(0);heroLoad(vB,1)}const p=hCur.play();if(p)p.catch(()=>{})}else{vA.pause();vB.pause()}}
function show(){const h=(location.hash||"").slice(1);setList(false);closeBox();
  const m=/^aula-(.+)$/.exec(h);aula=m?byId(m[1]):null;route=aula?"aula":(PAGINAS[h]?h:(h==="aulas"?"aulas":"inicio"));setHero(route==="inicio");
  document.querySelectorAll("#menu a").forEach(a=>{const r=a.getAttribute("href").slice(1);if(r===route||(r==="aulas"&&route==="aula"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(aula){const last=AULAS.indexOf(aula);build(slidesOf(aula),0);setPage(false);homePos=last;document.title=aula.n+" "+aula.t+" · Engenharia do Produto"}
  else if(route==="inicio"){build([],0);setPage(false);document.title="Engenharia do Produto · Marcel de Gois Pinto"}
  else if(route==="aulas"){build(lessons(),homePos);setPage(false);document.title="As aulas · Engenharia do Produto"}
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
addEventListener("keydown",e=>{if(box.hidden){if(e.key==="Escape"){if(!list.hidden)setList(false);else if(!page.hidden)closePage()}return}
  if(e.key==="Escape")closeBox();else if(e.key==="ArrowLeft"){stepBox(-1);e.preventDefault()}else if(e.key==="ArrowRight"){stepBox(1);e.preventDefault()}});

show();
})();

/* Som curto ao passar o mouse nos links do menu (gerado na hora, sem arquivo de áudio).
   Os navegadores só liberam som depois do primeiro clique ou toque na página. */
(function(){
  let ctx=null,last=0;
  const unlock=()=>{if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(AC)ctx=new AC()}if(ctx&&ctx.state==="suspended")ctx.resume()};
  ["pointerdown","keydown","touchstart"].forEach(e=>addEventListener(e,unlock,{passive:true}));
  /* Piano em staccato numa escala blues (Dó, Mi bemol, Fá, Fá sustenido, Sol, Si bemol): uma nota por item do menu.
     Timbre sintetizado: harmônicos que somem mais rápido quanto mais agudos, leve batida do martelo e soltura curta. */
  const NOTAS=[523.25,622.25,698.46,739.99,783.99,932.33];
  let noise=null;
  function tick(f){if(!ctx||ctx.state!=="running")return;const now=ctx.currentTime;if(now-last<.05)return;last=now;
    const out=ctx.createGain(),lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.setValueAtTime(Math.min(9000,f*9),now);lp.frequency.exponentialRampToValueAtTime(f*2.5,now+.12);
    out.gain.setValueAtTime(0,now);out.gain.linearRampToValueAtTime(.09,now+.003);out.gain.setValueAtTime(.09,now+.09);out.gain.exponentialRampToValueAtTime(.0001,now+.16);
    out.connect(lp).connect(ctx.destination);
    for(let n=1;n<=7;n++){const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=f*n*Math.sqrt(1+.0004*n*n);
      const amp=.55/Math.pow(n,1.3);g.gain.setValueAtTime(amp,now);g.gain.exponentialRampToValueAtTime(amp*.02,now+.5/n);o.connect(g).connect(out);o.start(now);o.stop(now+.18)}
    if(!noise){noise=ctx.createBuffer(1,ctx.sampleRate*.02,ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)}
    const s=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),ng=ctx.createGain();s.buffer=noise;bp.type="bandpass";bp.frequency.value=f*4;bp.Q.value=1.2;ng.gain.value=.12;s.connect(bp).connect(ng).connect(out);s.start(now)}
  document.addEventListener("mouseover",e=>{const a=e.target.closest(".menu a,#menuBtn,#expand,.p-name");if(!a||a.contains(e.relatedTarget))return;
    const li=a.closest(".menu li");const i=li?[...li.parentNode.children].indexOf(li):-1;tick(i>=0?NOTAS[i]:392)});
})();
