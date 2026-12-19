/* Engenharia do Produto · ligação entre o computador e o celular (controle das aulas)

   Não há servidor próprio. Os dois aparelhos se encontram em retransmissores MQTT públicos e gratuitos,
   por WebSocket seguro, vários ao mesmo tempo (se um estiver fora do ar, os outros seguram).
   Tudo o que passa por eles vai cifrado (AES-GCM de 256 bits):
   - a chave do QR code só serve para o pareamento (mensagens do tipo 1);
   - a chave da sessão nasce de uma troca ECDH (P-256) no pareamento, de modo que quem apenas viu
     o QR code não consegue ler nem enviar comandos (mensagens do tipo 2).
   Cada lado sorteia uma época a cada carga da página e numera as mensagens; comando repetido,
   antigo ou vindo de outra carga é descartado. */
(function(){
"use strict";
const RELES=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://mqtt.eclipseprojects.io/mqtt","wss://test.mosquitto.org:8081/mqtt"];
const te=new TextEncoder(),td=new TextDecoder();
const b64=u=>btoa(String.fromCharCode.apply(null,u)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const u8=s=>{const b=atob(String(s).replace(/-/g,"+").replace(/_/g,"/")),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const cat=(...a)=>{const o=new Uint8Array(a.reduce((s,x)=>s+x.length,0));let p=0;a.forEach(x=>{o.set(x,p);p+=x.length});return o};
const sha=async(...a)=>new Uint8Array(await crypto.subtle.digest("SHA-256",cat(...a.map(x=>typeof x==="string"?te.encode(x):x))));
const aes=raw=>crypto.subtle.importKey("raw",raw,"AES-GCM",false,["encrypt","decrypt"]);
const hex=u=>Array.from(u,b=>b.toString(16).padStart(2,"0")).join("");
const nome=n=>Array.from(rnd(n),b=>(b%36).toString(36)).join("");

/* cliente MQTT 3.1.1 mínimo: CONNECT, SUBSCRIBE e PUBLISH em QoS 0, PINGREQ */
function mqtt(url,assina,aoReceber,aoMudar){
  let ws=null,ok=false,morto=false,buf=new Uint8Array(0),espera=900,tRe=0,tPing=0,visto=0;
  const str=s=>{const b=te.encode(s);return cat(new Uint8Array([b.length>>8,b.length&255]),b)};
  const pkt=(h,...corpo)=>{const b=cat(...corpo);let n=b.length;const len=[];do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;len.push(d)}while(n>0);return cat(new Uint8Array([h].concat(len)),b)};
  const cai=me=>{if(ws!==me)return;ws=null;clearInterval(tPing);const era=ok;ok=false;if(era)aoMudar();if(morto)return;clearTimeout(tRe);tRe=setTimeout(abre,espera);espera=Math.min(30000,espera*1.8)};
  const le=me=>{for(;;){if(buf.length<2)return;let m=1,n=0,i=1,d;do{if(i>=buf.length)return;if(i>4){me.close();return}d=buf[i++];n+=(d&127)*m;m*=128}while(d&128);
      if(buf.length<i+n)return;const h=buf[0],t=h>>4,c=buf.subarray(i,i+n);
      if(t===2){if(c[1]===0)me.send(pkt(0x82,new Uint8Array([0,1]),str(assina),new Uint8Array([0])));else{me.close();return}}
      else if(t===9){if(c[2]===128){me.close();return}ok=true;espera=900;aoMudar()}
      else if(t===3&&c.length>=2){const tl=(c[0]<<8)|c[1];let p=2+tl;if((h>>1)&3)p+=2;if(p<=c.length){try{aoReceber(c.slice(p))}catch(e){}}}
      buf=buf.slice(i+n)}};
  function abre(){if(morto||ws)return;let me;try{me=new WebSocket(url,["mqtt"])}catch(e){tRe=setTimeout(abre,espera);espera=Math.min(15000,espera*1.8);return}
    ws=me;me.binaryType="arraybuffer";buf=new Uint8Array(0);visto=Date.now();
    /* retransmissor que não responde: desiste desta tentativa e tenta de novo mais tarde */
    setTimeout(()=>{if(ws===me&&me.readyState===0){try{me.close()}catch(e){}cai(me)}},20000);
    me.onopen=()=>{me.send(pkt(0x10,str("MQTT"),new Uint8Array([4,2,0,30]),str("ep"+nome(14))));clearInterval(tPing);tPing=setInterval(()=>{if(ws!==me)return;if(Date.now()-visto>50000){me.close();cai(me);return}if(me.readyState===1)me.send(new Uint8Array([0xC0,0]))},15000)};
    me.onmessage=ev=>{if(ws!==me||typeof ev.data==="string")return;visto=Date.now();buf=cat(buf,new Uint8Array(ev.data));le(me)};
    me.onclose=()=>cai(me);me.onerror=()=>{try{me.close()}catch(e){}cai(me)}}
  abre();
  return{get ok(){return ok},
    pub(topico,dados){if(!ok||!ws||ws.readyState!==1)return false;try{ws.send(pkt(0x30,str(topico),dados));return true}catch(e){return false}},
    acorda(){if(morto)return;if(!ws){clearTimeout(tRe);espera=900;abre()}},
    fecha(){morto=true;clearTimeout(tRe);clearInterval(tPing);const me=ws;ws=null;ok=false;if(me){try{if(me.readyState===1)me.send(new Uint8Array([0xE0,0]))}catch(e){}try{me.close()}catch(e){}}}}
}

/* abre a ligação. lado: "h" (computador) ou "c" (celular). k: chave do QR code (base64url, 16 bytes). */
async function abre(o){
  const K=u8(o.k);if(K.length<16)throw new Error("chave");
  const eu=o.lado,outro=eu==="h"?"c":"h";
  const sala=hex((await sha("ep26 sala",K)).subarray(0,10));
  const chPar=await aes(await sha("ep26 par",K));
  const sess=new Map();                         /* sessões: nome → {ch: chave, parE: época do outro lado}. O computador tem uma por aparelho pareado. */
  const meuE=nome(10);let n=0,fechado=false;
  const vistos=new Map();                       /* época do outro lado → {max, set} */
  const tPub="ep26/"+sala+"/"+eu,tSub="ep26/"+sala+"/"+outro;
  const novo=(e,num)=>{if(typeof e!=="string"||e.length>24||!Number.isInteger(num)||num<1)return false;let v=vistos.get(e);if(!v){if(vistos.size>200)return false;v={max:0,set:new Set()};vistos.set(e,v)}
    if(num<=v.max-256||v.set.has(num))return false;v.set.add(num);if(num>v.max)v.max=num;if(v.set.size>600){for(const x of v.set)if(x<=v.max-256)v.set.delete(x)}return true};
  const fila=[];let rodando=false;
  async function consome(){if(rodando)return;rodando=true;while(fila.length){const d=fila.shift();try{await recebe(d)}catch(e){}}rodando=false}
  const decifra=async(d,tipo,ch)=>{try{const m=JSON.parse(td.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:d.subarray(1,13),additionalData:te.encode("ep26"+outro+tipo)},ch,d.subarray(13))));return m&&typeof m==="object"?m:null}catch(e){return null}};
  async function recebe(d){if(fechado||d.length<30||d.length>20000)return;const tipo=d[0];
    if(tipo===1){const m=await decifra(d,1,chPar);if(m)await o.aoReceber(m,1,false,null);return}
    if(tipo!==2)return;
    for(const [sid,x] of [...sess]){const m=await decifra(d,2,x.ch);if(!m)continue;if(!novo(m.e,m.n))return;const fresca=m.pe===meuE;if(fresca)x.parE=m.e;await o.aoReceber(m,2,fresca,sid);return}}
  const rs=(window.EP_RELES||RELES).map(u=>mqtt(u,tSub,d=>{fila.push(d);consome()},()=>{if(!fechado&&o.aoRede)o.aoRede(rs?rs.filter(r=>r.ok).length:0,rs?rs.length:0)}));
  return{sala,epoca:meuE,total:rs.length,
    abertos(){return rs.filter(r=>r.ok).length},
    /* tipo 1 = pareamento (chave do QR code); tipo 2 = sessão. pe: época do outro lado a que se responde.
       sid: a sessão de destino; sem sid, vai a todas as sessões que já têm o outro lado conhecido. */
    async envia(tipo,m,pe,sid){if(fechado)return 0;let q=0;
      const manda=async(ch,c)=>{const iv=rnd(12),ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:te.encode("ep26"+eu+tipo)},ch,te.encode(JSON.stringify(c))));const d=cat(new Uint8Array([tipo]),iv,ct);rs.forEach(r=>{if(r.pub(tPub,d))q++})};
      if(tipo===1){await manda(chPar,Object.assign({},m));return q}
      for(const [id,x] of [...sess]){if(sid!==undefined&&sid!==null&&sid!==id)continue;const alvo=pe||x.parE;if(!alvo&&eu==="h")continue;await manda(x.ch,Object.assign({},m,{e:meuE,n:++n,pe:alvo}))}
      return q},
    async sessao(raw,sid){sid=sid||"_";if(raw)sess.set(sid,{ch:await aes(typeof raw==="string"?u8(raw):raw),parE:null});else sess.delete(sid)},
    temSessao(sid){return sid?sess.has(sid):sess.size>0},
    par(sid){if(sid){const x=sess.get(sid);return x?x.parE:null}for(const x of sess.values())if(x.parE)return x.parE;return null},
    acorda(){rs.forEach(r=>r.acorda())},
    fecha(){fechado=true;rs.forEach(r=>r.fecha())}}
}

/* troca ECDH do pareamento */
const EC={name:"ECDH",namedCurve:"P-256"};
async function parNovo(){const kp=await crypto.subtle.generateKey(EC,false,["deriveBits"]);return{priv:kp.privateKey,pub:b64(new Uint8Array(await crypto.subtle.exportKey("raw",kp.publicKey)))}}
async function parChave(priv,pubOutro,k,r){const pk=await crypto.subtle.importKey("raw",u8(pubOutro),EC,false,[]);const bits=new Uint8Array(await crypto.subtle.deriveBits({name:"ECDH",public:pk},priv,256));return b64(await sha("ep26 sessao",bits,u8(k),String(r)))}

window.ELO={abre,parNovo,parChave,novaChave:()=>b64(rnd(16)),nome,ok:!!(window.crypto&&crypto.subtle&&window.WebSocket)};
})();
