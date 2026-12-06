/* =====================================================================
   DOCE ELENA – script.js
   Os blocos marcados com ✏️ são os que você edita no dia a dia.
   ===================================================================== */

/* ✏️ 1) DADOS DA LOJA ------------------------------------------------- */
const CFG={
  pix:"602f1934-d35a-4e4a-97e1-3cf535231e02", // sua chave Pix
  nome:"DOCE ELENA",        // nome no Pix (até 25 letras, sem acento)
  cidade:"RIO DE JANEIRO",  // cidade no Pix (até 15 letras, sem acento)
  whats:"5524993176270",    // WhatsApp da loja: 55 + DDD + número
  minimo:2,                 // mínimo de cookies por pedido
  /* Drop semanal: dia da semana (0=domingo ... 5=sexta) e hora. ativo:false mostra "EM BREVE" */
  drop:{ativo:true,dia:5,hora:18},
  viralAtivo:false          // true quando você tiver vídeos/reações para mostrar
};

/* ✏️ 2) COOKIES (cardápio) ---------------------------------------------
   PARA ADICIONAR UM COOKIE NOVO: copie um bloco { ... } inteiro e cole no fim da lista.
   id     = nome curto sem espaço (único)      n  = nome que aparece
   w      = palavra gigante do fundo           p  = preço (use ponto: 9.90)
   d      = descrição                          ing = ingredientes (aparecem como etiquetas)
   top    = foto do cookie visto de cima (sem .png)   stack = foto dos cookies empilhados
   bits   = fotos dos ingredientes que ficam voando (sem .png)
   bg/wc/tc = cor do fundo / da palavra gigante / do texto                         */
const F=[
 {id:"lenita",n:"Clássico da vovó Lenita",w:"LENITA",p:9.90,
  d:"Macio por dentro, levemente crocante por fora. Um clássico com sabor de aconchego.",
  ing:["Manteiga","Açúcar mascavo","Chocolate meio amargo"],
  top:"lenitatop",stack:"Lenita",bits:["chocolate1","chocolate2","chocolate3"],bg:"#f6c915",wc:"#3a1d12",tc:"#3a1d12"},
 {id:"velvet",n:"Elena Velvet",w:"VELVET",p:13.90,
  d:"Inspirado no clássico americano: massa red velvet com recheio cremoso. Intenso, macio e apaixonante.",
  ing:["Massa red velvet","Recheio de cream cheese"],
  top:"elenatop",stack:"ElenaV",bits:["branco1","branco2"],bg:"#7a0f2e",wc:"#f4b6c8",tc:"#fff"},
 {id:"be",n:"Chocolatudo do Bê",w:"CHOCOLATUDO",p:17.90,
  d:"Para os chocólatras de plantão. Um mergulho no mundo do chocolate!",
  ing:["Chocolate ao leite","Pedaços de chocolate branco","Recheio cremoso de Kit Kat"],
  top:"betop",stack:"be",bits:["chocolate3","branco1","chocolate1"],bg:"#fdf3ee",wc:"#b0123c",tc:"#3a1d12"},
 {id:"papai",n:"Favorito do Papai",w:"PAPAI",p:16.90,
  d:"Equilíbrio perfeito entre doçura e sabor torradinho.",
  ing:["Massa intensa de chocolate","Pedacinhos crocantes de amendoim"],
  top:"papaitop",stack:"papai",bits:["amendoim1","amendoim2","amendoim3"],bg:"#3a1d12",wc:"#e8a63a",tc:"#fff"}
];

/* ✏️ 3) ENTREGA (estimativa de moto Uber/99) ---------------------------
   O site calcula a distância de carro/moto entre a sua cozinha e o cliente
   e aplica: valor = base + (km × preço por km), nunca menos que o mínimo.
   Para ajustar preços, mude base / km / min de cada aplicativo.            */
const ENTREGA={
  origem:"Estrada do Engenho Velho, 298, Taquara, Rio de Janeiro, RJ, Brasil",
  origemAlt:"Estrada do Engenho Velho, Taquara, Rio de Janeiro, Brasil",
  apps:[
    {id:"uber",nome:"Moto Uber (Flash)",base:5.0,km:1.9,min:8.0},
    {id:"99",nome:"Moto 99 (Entrega)",base:4.5,km:1.8,min:7.5}
  ],
  maxKm:25 // acima disso o site avisa para confirmar no WhatsApp
};

/* ✏️ 4) PERGUNTAS FREQUENTES (accordion) --------------------------------- */
const FAQ=[
 ["Posso pedir quantos cookies eu quiser?","Pode sim! O pedido mínimo é de 2 cookies e não existe limite de quantidade. Cada cookie que você adiciona abre um buraquinho novo na caixa."],
 ["Como funciona a entrega?","Entregamos por moto (Uber ou 99). O site calcula a distância a partir da Taquara e mostra o valor estimado antes do pagamento. Você também pode escolher retirar."],
 ["Como faço o pagamento?","Por Pix. Ao finalizar, você recebe um QR Code com o valor exato (cookies + entrega) e envia o comprovante pelo WhatsApp."],
 ["Posso encomendar para festas e presentes?","Claro! Chame a Elena no WhatsApp e combine a quantidade e a data."]
];

/* =====================================================================
   DAQUI PARA BAIXO É O FUNCIONAMENTO DO SITE (mexa só se precisar)
   ===================================================================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const R=v=>"R$ "+v.toFixed(2).replace(".",",");
const png=n=>n+".png";
const byId=id=>F.find(s=>s.id==id);
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),2600)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- Montagem das seções ---------- */
$("#mq").innerHTML="DIFÍCIL É ESCOLHER SÓ UM ♥ COOKIES ARTESANAIS COM AFETO ♥ FEITOS POR UMA MÃE ♥ TAQUARA & JACAREPAGUÁ ♥ ".repeat(6);

// posições dos ingredientes voando: [esquerda%, topo%, tamanho px, ---x, ---y, ---rotação, duração]
const POS=[[8,14,92,26,-30,40,5],[80,10,70,-24,34,-50,6.5],[12,68,110,30,-26,35,5.5],[84,60,96,-28,-30,-40,7],[42,6,60,20,30,60,6],[62,78,84,-22,-34,45,5.8]];
$("#sabores").innerHTML=F.map(s=>`
<section class="fl" style="background:${s.bg};color:${s.tc}">
  <div class="word" data-s=".08" style="color:${s.wc};font-size:min(${185/s.w.length}vw,360px)">${s.w}</div>
  ${POS.map((p,i)=>`<div class="fb" data-s="${(i%2?-1:1)*(.1+i*.05)}" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}px"><img class="fly" style="--x:${p[3]}px;--y:${p[4]}px;--r:${p[5]}deg;--d:${p[6]}s" src="${png(s.bits[i%s.bits.length])}" alt=""></div>`).join("")}
  <div class="stackw" data-t data-tilt-self><img class="stack" src="${png(s.stack)}" alt="${s.n}"></div>
  <img class="topv" src="${png(s.top)}" alt="">
  <div class="info"><h3>${s.n}</h3><p>${s.d}</p><div class="chips">${s.ing.map((x,i)=>`<span style="--i:${i}">${x}</span>`).join("")}</div></div>
</section>`).join("");
$("#dcards").innerHTML=F.map(s=>`<div class="dc" data-tilt><img src="${png(s.top)}" alt="${s.n}"><span>${s.n}<br><em>${R(s.p)}</em></span></div>`).join("");
$("#fan").innerHTML=Array.from({length:7},(_,i)=>{const o=i-3,s=F[i%F.length];return `<div class="vc" style="--r:${o*7}deg;--y:${Math.abs(o)*14}px;--ry:${o*-6}deg"><img src="${png(s.top)}" alt=""><span>https://www.instagram.com/doceelena__?hvrq=MXNrdGI2cmR5aGs3OQ==<br>${CFG.viralAtivo?"assista":"vídeo em breve"}</span></div>`}).join("");
$("#vsoon").hidden=CFG.viralAtivo;
$("#ac").innerHTML=FAQ.map(q=>`<div><button>${q[0]}</button><p><span>${q[1]}</span></p></div>`).join("");
$("#ac").onclick=e=>{const b=e.target.closest("button");if(b)b.parentElement.classList.toggle("open")};

/* ---------- Texto escalonado (letra por letra) ---------- */
function split(el){let i=0;(function w(n){[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const wd=document.createElement("span");wd.className="wd";[...t].forEach(ch=>{const s=document.createElement("span");s.className="sp";s.style.setProperty("--i",i++);s.textContent=ch;wd.append(s)});f.append(wd)});c.replaceWith(f)}else w(c)})})(el)}
$$("[data-split]").forEach(split);
const type=(el,t,i=0)=>{el.textContent=t.slice(0,i);if(i<t.length)setTimeout(()=>type(el,t,i+1),38)};

/* ---------- Skeleton: imagens carregando ---------- */
$$("img").forEach(i=>{if(!i.complete){i.classList.add("sk");i.addEventListener("load",()=>i.classList.remove("sk"));i.addEventListener("error",()=>i.classList.remove("sk"))}});

/* ---------- Revelar ao rolar (fade / slide / zoom) ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")}),{threshold:.2});
$$(".rv,.fl").forEach(e=>io.observe(e));

/* ---------- Scroll: progresso, parallax, hero ---------- */
const hero=$("#hero"),fw=$("#fw"),t1=$("#t1"),t2=$("#t2");
let mx=0,my=0,hp=0,dirty=1;
function efeitos(){
  const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  $("#rp").style.width=(y/max*100)+"%";
  hp=Math.min(Math.max(y/(hero.offsetHeight-innerHeight),0),1);dirty=1;
  fw.style.transform=`translateY(${hp*-30}px) rotateY(${Math.sin(hp*Math.PI)*28}deg) rotate(${(hp-.3)*10}deg) scale(${1+Math.sin(hp*Math.PI)*.18+hp*.12})`;
  t1.style.transform=`translateX(${-hp*16}vw)`;t2.style.transform=`translateX(${hp*16}vw)`;
  $$(".sticky>.fb").forEach(e=>e.style.transform=`translate(${(+e.dataset.ox)*hp+mx*30}px,${-hp*e.dataset.rise}px) rotate(${hp*90}deg)`);
  $$(".fl .fb,.fl .word").forEach(e=>{
    const b=e.parentElement.getBoundingClientRect(),c=b.top+b.height/2-innerHeight/2,s=+e.dataset.s||0;
    const base=e.classList.contains("word")?"translate(-50%,-50%) ":"";
    e.style.transform=`${base}translate(${mx*60*s*4}px,${-c*s+my*40*s*4}px) rotate(${c*s*.05}deg)`;
  });
  $$("[data-t]").forEach(e=>{
    const b=e.getBoundingClientRect(),c=(b.top+b.height/2-innerHeight/2)/innerHeight;
    e.style.transform=`translateY(${c*-70}px) rotate(${c*12+mx*6}deg) scale(${1-Math.abs(c)*.12})`;
  });
}
addEventListener("scroll",efeitos,{passive:true});
addEventListener("mousemove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;efeitos()});

/* ---------- Tilt 3D, magnético e ripple (delegação) ---------- */
document.addEventListener("mousemove",e=>{
  const t=e.target.closest("[data-tilt]");
  if(t){const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(700px) rotateY(${x*18}deg) rotateX(${-y*18}deg)`}
  const m=e.target.closest(".pill,.add,.sb button");
  if(m){const r=m.getBoundingClientRect();m.style.translate=`${(e.clientX-r.left-r.width/2)*.22}px ${(e.clientY-r.top-r.height/2)*.3}px`}
});
document.addEventListener("mouseout",e=>{
  const t=e.target.closest("[data-tilt]");if(t&&!t.contains(e.relatedTarget))t.style.transform="";
  const m=e.target.closest(".pill,.add,.sb button");if(m&&!m.contains(e.relatedTarget))m.style.translate="";
});
document.addEventListener("click",e=>{
  const b=e.target.closest(".pill,.add");if(!b)return;
  const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),p=document.createElement("span");
  p.className="rp";p.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.append(p);setTimeout(()=>p.remove(),650);
});

/* ---------- Partículas (faixa escura) ---------- */
const pc=$("#pc"),px=pc.getContext("2d");let parts=[];
function pSize(){pc.width=pc.offsetWidth;pc.height=pc.offsetHeight;parts=Array.from({length:50},()=>({x:Math.random()*pc.width,y:Math.random()*pc.height,r:1+Math.random()*3,v:.25+Math.random()*.7}))}
function pLoop(){px.clearRect(0,0,pc.width,pc.height);parts.forEach(p=>{p.y-=p.v;if(p.y<-6)p.y=pc.height+6;px.fillStyle="rgba(246,201,21,.75)";px.beginPath();px.arc(p.x+Math.sin(p.y/30)*9,p.y,p.r,0,7);px.fill()});requestAnimationFrame(pLoop)}
pSize();addEventListener("resize",pSize);pLoop();

/* ---------- Scroll horizontal arrastável (cards do drop) ---------- */
(()=>{const s=$("#dcards");let d=0,x0=0,l0=0;
  s.onpointerdown=e=>{d=1;x0=e.clientX;l0=s.scrollLeft;s.style.scrollSnapType="none"};
  addEventListener("pointermove",e=>{if(d)s.scrollLeft=l0-(e.clientX-x0)});
  addEventListener("pointerup",()=>{if(d){d=0;s.style.scrollSnapType=""}});
})();

/* ---------- Contagem regressiva do drop ---------- */
function contagem(){
  if(!CFG.drop.ativo){$("#dsoon").hidden=false;return}
  const n=new Date(),a=new Date(n);a.setHours(CFG.drop.hora,0,0,0);
  a.setDate(n.getDate()+((CFG.drop.dia-n.getDay()+7)%7));if(a<=n)a.setDate(a.getDate()+7);
  const s=Math.floor((a-n)/1000),v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
  $$("#cd b").forEach((b,i)=>b.textContent=String(v[i]).padStart(2,"0"));
}
contagem();setInterval(contagem,1000);

/* =====================================================================
   HERO: COOKIE COM MORDIDA DE VERDADE
   Cada toque/arraste apaga um pedaço com borda de dentada.
   ===================================================================== */
const cv=$("#bite"),cx=cv.getContext("2d"),mk=document.createElement("canvas"),SZ=800;
cv.width=cv.height=mk.width=mk.height=SZ;
const HI=["Hero1","Hero2","hero3"].map(n=>{const i=new Image();i.src=png(n);i.onload=()=>dirty=1;return i});
let bites=0,down=false,last=null;
(function paint(){
  requestAnimationFrame(paint);if(!dirty)return;dirty=0;
  cx.clearRect(0,0,SZ,SZ);
  HI.forEach((im,i)=>{
    const a=Math.max(0,1-Math.abs(hp-i/2)*2.2);if(a<=0||!im.naturalWidth)return;
    const s=Math.min(SZ/im.naturalWidth,SZ/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;
    cx.globalAlpha=a;cx.drawImage(im,(SZ-w)/2,(SZ-h)/2,w,h);
  });
  cx.globalAlpha=1;cx.globalCompositeOperation="destination-out";cx.drawImage(mk,0,0);cx.globalCompositeOperation="source-over";
})();
function dentada(x,y){
  const c=mk.getContext("2d"),r=38+Math.random()*14;c.fillStyle="#000";
  c.beginPath();c.arc(x,y,r,0,7);c.fill();
  for(let i=0;i<9;i++){const a=i/9*6.283+Math.random()*.5;c.beginPath();c.arc(x+Math.cos(a)*r*.95,y+Math.sin(a)*r*.95,r*(.28+Math.random()*.1),0,7);c.fill()} // "dentinhos"
  bites++;dirty=1;
}
function migalhas(cx0,cy0){
  for(let i=0;i<7;i++){const m=document.createElement("span"),s=4+Math.random()*8;m.className="crumb";m.style.cssText=`left:${cx0}px;top:${cy0}px;width:${s}px;height:${s}px`;document.body.append(m);
    m.animate([{transform:"translate(0,0)",opacity:1},{transform:`translate(${(Math.random()-.5)*160}px,${100+Math.random()*220}px) rotate(200deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3,.1,.6,1)"}).onfinish=()=>m.remove()}
}
function morde(e){
  const k=SZ/cv.offsetWidth,x=e.offsetX*k,y=e.offsetY*k;
  if(last&&Math.hypot(x-last.x,y-last.y)<34)return;
  last={x,y};dentada(x,y);migalhas(e.clientX,e.clientY);
  if(bites==40)toast("Você devorou o cookie! 😋 Clique em “Novo cookie”.");
}
cv.onpointerdown=e=>{down=true;last=null;cv.setPointerCapture(e.pointerId);morde(e)};
cv.onpointermove=e=>{if(down)morde(e)};
cv.onpointerup=cv.onpointercancel=()=>down=false;
$("#renew").onclick=()=>{mk.getContext("2d").clearRect(0,0,SZ,SZ);bites=0;dirty=1};

/* =====================================================================
   DEU MATCH (estilo Tinder)
   ===================================================================== */
let idx=0,likes=[];
$("#mt").textContent=F.length;
function deck(){
  const rest=F.slice(idx);$("#mn").textContent=Math.min(idx+1,F.length);
  $("#tray").innerHTML=likes.length?likes.map(id=>`<img src="${png(byId(id).top)}" alt="" title="${byId(id).n}">`).join(""):"<span>Seus matches aparecem aqui ♥</span>";
  if(!rest.length){
    const m=likes[0]&&byId(likes[0]);
    $("#deck").innerHTML=`<div class="sc res">${m?`<small>DEU MATCH!</small><img src="${png(m.top)}" alt=""><b>${m.n}</b><span>${likes.length>1?"Seus matches: "+likes.map(i=>byId(i).n).join(", "):m.d}</span><button class="pill y" id="mcx">Colocar na minha caixa</button>`:`<small>NENHUM MATCH</small><b>Nenhum match dessa vez 💔</b><span>Que tal olhar de novo?</span>`}<button class="pill ghost2" id="mrs">Recomeçar</button></div>`;
    if(m)boom();return;
  }
  $("#deck").innerHTML=[...rest].reverse().map((s,i,a)=>{const pos=a.length-1-i;
    return `<div class="sc" style="transform:translateY(${Math.min(pos,2)*10}px) scale(${1-Math.min(pos,2)*.04});z-index:${50-pos}"><i class="st r">CURTI ♥</i><i class="st l">PASSO</i><img src="${png(s.top)}" alt=""><b>${s.n}</b><span>${s.ing.join(" · ")}</span></div>`}).join("");
  const top=$$("#deck .sc").pop();let sx=0,dx=0,on=false;
  top.onpointerdown=e=>{on=true;sx=e.clientX;top.classList.add("drag");top.setPointerCapture(e.pointerId)};
  top.onpointermove=e=>{if(!on)return;dx=e.clientX-sx;top.style.transform=`translateX(${dx}px) rotate(${dx/14}deg)`;
    top.querySelector(".r").style.opacity=Math.min(Math.max(dx/90,0),1);top.querySelector(".l").style.opacity=Math.min(Math.max(-dx/90,0),1)};
  top.onpointerup=top.onpointercancel=()=>{if(!on)return;on=false;top.classList.remove("drag");if(Math.abs(dx)>100)decide(dx>0);else{top.style.transform="";top.querySelectorAll(".st").forEach(s=>s.style.opacity=0)}dx=0};
}
function decide(like){
  const top=$$("#deck .sc").pop();if(!top||top.classList.contains("res"))return;
  top.classList.remove("drag");top.style.transform=`translateX(${like?480:-480}px) rotate(${like?35:-35}deg)`;top.style.opacity=0;
  if(like){likes.push(F[idx].id);const r=top.getBoundingClientRect();boom(r.left+r.width/2,r.top+r.height/2)}
  idx++;setTimeout(deck,320);
}
function boom(x=innerWidth/2,y=innerHeight/2){for(let i=0;i<9;i++){const h=document.createElement("span");h.className="heart";h.textContent="♥";h.style.cssText=`left:${x+(Math.random()-.5)*80}px;top:${y}px;--hx:${(Math.random()-.5)*160}px;animation-delay:${i*60}ms`;document.body.append(h);setTimeout(()=>h.remove(),1500)}}
$("#like").onclick=()=>decide(true);$("#nope").onclick=()=>decide(false);
$("#mre").onclick=()=>{idx=0;likes=[];deck()};
$("#deck").onclick=e=>{
  if(e.target.id=="mrs"){idx=0;likes=[];deck()}
  if(e.target.id=="mcx"){likes.forEach(id=>qty[id]=(qty[id]||0)+1);caixaUI();$("#caixa").scrollIntoView({behavior:"smooth"});toast("Seus matches foram para a caixa 🍪")}
};
addEventListener("keydown",e=>{if(e.key=="ArrowRight")decide(true);if(e.key=="ArrowLeft")decide(false)});

/* =====================================================================
   MONTE SUA CAIXA (quantidade livre, a partir de CFG.minimo)
   ===================================================================== */
const qty={};F.forEach(s=>qty[s.id]=0);
const total=()=>F.reduce((a,s)=>a+qty[s.id],0);
const subtotal=()=>F.reduce((a,s)=>a+qty[s.id]*s.p,0);
function caixaUI(){
  const n=total(),lista=F.flatMap(s=>Array(qty[s.id]).fill(s.id));
  // um "buraquinho" extra sempre aberto para o próximo cookie (mínimo CFG.minimo buracos)
  const slots=Math.max(CFG.minimo,n+1);
  $("#grid").innerHTML=Array.from({length:slots},(_,i)=>lista[i]?`<div class="slot" data-rm="${lista[i]}"><img src="${png(byId(lista[i]).top)}" alt=""></div>`:`<div class="slot ${i==n?"next":""}">${i==n?"+":i+1}</div>`).join("");
  $("#list").innerHTML=F.map(s=>`<div class="row" data-tilt><img src="${png(s.top)}" alt=""><div><b>${s.n}</b><span>${s.ing.join(", ")}</span><em>${R(s.p)}</em></div><div class="step"><button class="add minus" data-m="${s.id}" aria-label="Tirar ${s.n}">−</button><b>${qty[s.id]}</b><button class="add" data-add="${s.id}" aria-label="Adicionar ${s.n}">+</button></div></div>`).join("");
  const f=CFG.minimo-n;
  $("#falta").textContent=f>0?`Faltam ${f} para o mínimo de ${CFG.minimo}`:`${n} cookies na caixa ♥`;
  $("#tot").textContent=R(subtotal());$("#fin").disabled=f>0;$("#cnt").textContent=n;
}
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-add]"),m=e.target.closest("[data-m]"),rm=e.target.closest("[data-rm]");
  if(a){qty[a.dataset.add]++;caixaUI()}
  if(m&&qty[m.dataset.m]>0){qty[m.dataset.m]--;caixaUI()}
  if(rm&&qty[rm.dataset.rm]>0){qty[rm.dataset.rm]--;caixaUI()}
});
$("#clr").onclick=()=>{F.forEach(s=>qty[s.id]=0);caixaUI()};
caixaUI();

/* =====================================================================
   CHECKOUT + ENTREGA + PIX
   ===================================================================== */
let ent=null,bairro="";
const linhas=()=>F.filter(s=>qty[s.id]).map(s=>({s,q:qty[s.id]}));
const txtItens=()=>linhas().map(x=>`${x.q}x ${x.s.n}`).join(", ");
const totalGeral=()=>subtotal()+(ent?ent.valor:0);
function resumo(){
  $("#res").innerHTML=linhas().map(x=>`<div><span>${x.q}x ${x.s.n}</span><span>${R(x.q*x.s.p)}</span></div>`).join("")
   +(ent?`<div><span>Entrega: ${ent.nome}</span><span>${ent.valor?R(ent.valor):"grátis"}</span></div>`:`<div><span>Entrega</span><span>calcule abaixo</span></div>`)
   +`<div class="t"><span>Total</span><span>${R(totalGeral())}</span></div>`;
}
$("#fin").onclick=()=>{ent=null;$("#ents").innerHTML="";$("#err").textContent="";resumo();$("#frm").hidden=false;$("#pix").hidden=true;$("#md").classList.add("on")};
$("#cl").onclick=()=>$("#md").classList.remove("on");
$("#bk").onclick=()=>{$("#frm").hidden=false;$("#pix").hidden=true};
$("#cpf").oninput=e=>e.target.value=e.target.value.replace(/\D/g,"").slice(0,11).replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d{1,2})$/,"$1-$2");
$("#zap").oninput=e=>e.target.value=e.target.value.replace(/\D/g,"").slice(0,11).replace(/^(\d{2})(\d)/,"($1) $2").replace(/(\d{5})(\d{1,4})$/,"$1-$2");
$("#cep").oninput=async e=>{
  const v=e.target.value.replace(/\D/g,"").slice(0,8);e.target.value=v.replace(/(\d{5})(\d)/,"$1-$2");
  if(v.length==8){try{const d=await(await fetch(`https://viacep.com.br/ws/${v}/json/`)).json();if(!d.erro){$("#rua").value=d.logradouro||"";$("#cid").value=d.localidade||"";bairro=d.bairro||""}}catch(_){}}
};
function cpfOk(c){c=c.replace(/\D/g,"");if(c.length!=11||/^(\d)\1+$/.test(c))return false;
  for(let t=9;t<11;t++){let s=0;for(let i=0;i<t;i++)s+=c[i]*(t+1-i);if((s*10%11)%10!=c[t])return false}return true}

/* --- cálculo de rota: Nominatim (endereço→coordenadas) + OSRM (distância) --- */
async function geo(q){const d=await(await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q="+encodeURIComponent(q))).json();return d[0]?{lat:+d[0].lat,lon:+d[0].lon}:null}
async function rota(a,b){const d=await(await fetch(`https://router.project-osrm.org/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=false`)).json();return d.routes&&d.routes[0]?{km:d.routes[0].distance/1000,min:Math.round(d.routes[0].duration/60)}:null}
const taxa=(a,km)=>Math.max(a.min,Math.ceil((a.base+a.km*km)*2)/2); // arredonda para cima de R$ 0,50
function opcoes(lista){
  $("#ents").innerHTML=lista.map((o,i)=>`<label class="ent" data-i="${i}"><input type="radio" name="ent" hidden><span>${o.nome}<small>${o.info||""}</small></span><b>${o.valor?R(o.valor):"grátis"}</b></label>`).join("");
  $$("#ents .ent").forEach(l=>l.onclick=()=>{ent=lista[+l.dataset.i];$$("#ents .ent").forEach(x=>x.classList.remove("on"));l.classList.add("on");resumo()});
}
$("#calc").onclick=async()=>{
  const g=id=>$("#"+id).value.trim(),err=$("#err");
  if(!g("rua")||!g("num")||!g("cid")){err.textContent="Preencha cidade, rua e número para calcular.";return}
  err.textContent="";$("#calc").textContent="Calculando rota...";
  const retirar={id:"retirar",nome:"Retirar na Taquara",valor:0,info:"O endereço é combinado pelo WhatsApp"};
  try{
    let o=null;try{o=JSON.parse(localStorage.getItem("de_origem"))}catch(_){}
    if(!o){o=await geo(ENTREGA.origem)||await geo(ENTREGA.origemAlt);if(o){try{localStorage.setItem("de_origem",JSON.stringify(o))}catch(_){}}await sleep(1100)}
    if(!o)throw 0;
    let d=await geo(`${g("rua")}, ${g("num")}, ${bairro?bairro+", ":""}${g("cid")}, Brasil`);
    if(!d){await sleep(1100);d=await geo(`${g("rua")}, ${g("cid")}, Brasil`)}
    if(!d)throw 0;
    const r=await rota(o,d);if(!r)throw 0;
    const lista=ENTREGA.apps.map(a=>({id:a.id,nome:a.nome,valor:taxa(a,r.km),info:`${r.km.toFixed(1).replace(".",",")} km · cerca de ${r.min} min · valor estimado`})).sort((a,b)=>a.valor-b.valor);
    opcoes([...lista,retirar]);
    if(r.km>ENTREGA.maxKm)err.textContent="Distância grande: confirme a entrega com a Elena no WhatsApp.";
    $$("#ents .ent")[0].click();
  }catch(_){
    opcoes([{id:"combinar",nome:"Combinar entrega no WhatsApp",valor:0,info:"Não consegui calcular a rota agora"},retirar]);
    err.textContent="Não consegui calcular a rota automaticamente. Escolha uma opção abaixo.";
  }
  $("#calc").textContent="Recalcular entrega 🛵";
};

/* --- Pix (BR Code) --- */
const tlv=(id,v)=>id+String(v.length).padStart(2,"0")+v;
function crc(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=c&0x8000?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,"0")}
function brCode(v,tx){
  const p=tlv("00","01")+tlv("01","12")+tlv("26",tlv("00","br.gov.bcb.pix")+tlv("01",CFG.pix))+tlv("52","0000")+tlv("53","986")+tlv("54",v.toFixed(2))+tlv("58","BR")+tlv("59",CFG.nome)+tlv("60",CFG.cidade)+tlv("62",tlv("05",tx))+"6304";
  return p+crc(p);
}
$("#frm").onsubmit=e=>{
  e.preventDefault();const err=$("#err");
  if(!cpfOk($("#cpf").value)){$("#cpf").classList.add("bad");err.textContent="CPF inválido. Confira os números.";return}
  $("#cpf").classList.remove("bad");
  if(!ent){err.textContent="Calcule a entrega e escolha uma opção antes de gerar o Pix.";return}
  err.textContent="";
  const v=totalGeral(),tx="DE"+Date.now().toString().slice(-8),code=brCode(v,tx),g=id=>$("#"+id).value.trim();
  $("#qr").innerHTML="";new QRCode($("#qr"),{text:code,width:220,height:220,correctLevel:QRCode.CorrectLevel.M});
  $("#cc").value=code;$("#pv").textContent=R(v);$("#oc").textContent="#"+tx;
  const msg=`🍪 *Pedido Doce Elena* #${tx}\n${txtItens()}\nSubtotal: ${R(subtotal())}\nEntrega: ${ent.nome}${ent.valor?" - "+R(ent.valor):""}\n*Total Pix:* ${R(v)}\n\n*Cliente:* ${g("nome")}\nCPF: ${g("cpf")}\nWhatsApp: ${g("zap")}\nE-mail: ${g("mail")}\n*Endereço:* ${g("rua")}, ${g("num")}${g("comp")?" - "+g("comp"):""} - ${g("cid")}\n\nSegue o comprovante do Pix:`;
  $("#wa").href=`https://wa.me/${CFG.whats}?text=${encodeURIComponent(msg)}`;
  $("#frm").hidden=true;$("#pix").hidden=false;$("#md").scrollTo({top:0,behavior:"smooth"});
};
$("#cp").onclick=()=>navigator.clipboard.writeText($("#cc").value).then(()=>toast("Código Pix copiado!")).catch(()=>{$("#cc").select();document.execCommand("copy")});

/* =====================================================================
   ELENA 3D (Three.js) com rostinho que muda de expressão
   ===================================================================== */
const PASSOS=["Elena está separando os ingredientes...","Elena fazendo a massa...","Elena colocando no forno...","Cookies prontinhos e quentinhos!","Sua encomenda Doce Elena está pronta!"];
const HUMOR=[1,2,0,3,4]; // expressão por etapa: 0 feliz,1 pensativa,2 concentrada,3 muito feliz,4 piscadinha
let passo=0,passoT=performance.now(),stop3d=false;

function elena3D(){
  const T=window.THREE;if(!T)return;
  const c3=$("#cv3d"),r=new T.WebGLRenderer({canvas:c3,alpha:true,antialias:true});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(320,320,false);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,60);cam.position.set(0,2.2,9);cam.lookAt(0,1.9,0);
  sc.add(new T.AmbientLight(0xffffff,.85));const dl=new T.DirectionalLight(0xffffff,.8);dl.position.set(3,6,6);sc.add(dl);
  const mat=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.65},o));
  const add=(geo,c,x,y,z,p)=>{const m=new T.Mesh(geo,typeof c=="number"?mat(c):c);m.position.set(x,y,z);(p||sc).add(m);return m};
  const S=(r,w=24)=>new T.SphereGeometry(r,w,w),Cy=(a,b,h,s=24)=>new T.CylinderGeometry(a,b,h,s),B=(w,h,d)=>new T.BoxGeometry(w,h,d);
  const SKIN=0xf6cdb6,g=new T.Group();sc.add(g);
  add(Cy(.55,.95,1.4),0xffffff,0,.7,0,g);add(new T.TorusGeometry(.93,.06,8,32),0xd92638,0,.02,0,g).rotation.x=Math.PI/2;
  const head=new T.Group();head.position.y=2.1;g.add(head);
  add(S(.85,32),SKIN,0,0,0,head);
  const hair=add(new T.SphereGeometry(.9,32,32,0,Math.PI*2,0,Math.PI*.58),0x3b2416,0,.06,-.07,head);hair.rotation.x=-.3;
  [-.8,.8].forEach(x=>add(S(.2),0x3b2416,x,-.05,-.1,head));
  [-1,1].forEach(s=>{const b=add(new T.ConeGeometry(.3,.55,16),0xd92638,s*.36,.95,.05,head);b.rotation.z=s*-Math.PI/2.4});
  add(S(.15),0xb01727,0,.95,.05,head);
  // ----- ROSTO desenhado em canvas (muda a cada etapa e pisca) -----
  const fc=document.createElement("canvas");fc.width=fc.height=256;const fx=fc.getContext("2d"),tex=new T.CanvasTexture(fc);
  function rosto(m,pisca){
    fx.globalCompositeOperation="source-over";fx.clearRect(0,0,256,256);fx.fillStyle="#f6cdb6";fx.fillRect(0,0,256,256);
    fx.fillStyle="rgba(240,110,125,.5)";[62,194].forEach(x=>{fx.beginPath();fx.ellipse(x,162,22,14,0,0,7);fx.fill()}); // bochechas
    fx.strokeStyle="#3b1c10";fx.lineWidth=6;fx.lineCap="round";
    const alegre=m==3||m==4;
    [86,170].forEach((ex,i)=>{
      const fechado=pisca||m==3||(m==4&&i==0);
      if(fechado){fx.beginPath();fx.arc(ex,118,14,alegre?Math.PI*1.1:.15*Math.PI,alegre?Math.PI*1.9:.85*Math.PI);fx.stroke()}
      else{fx.fillStyle="#2a120a";fx.beginPath();fx.ellipse(ex,118,13,16,0,0,7);fx.fill();fx.fillStyle="#fff";fx.beginPath();fx.arc(ex+(m==1?5:-4),m==1?109:110,5,0,7);fx.fill();fx.beginPath();fx.arc(ex+(m==1?-5:5),126,2.5,0,7);fx.fill()}
    });
    fx.lineWidth=5; // sobrancelhas
    const sb=(x1,y1,x2,y2)=>{fx.beginPath();fx.moveTo(x1,y1);fx.quadraticCurveTo((x1+x2)/2,Math.min(y1,y2)-6,x2,y2);fx.stroke()};
    if(m==0){sb(68,90,104,88);sb(152,88,188,90)}
    if(m==1){sb(68,80,104,70);sb(152,92,188,98)}     // uma levantada: pensativa
    if(m==2){sb(68,86,104,98);sb(152,98,188,86)}     // franzida: concentrada
    if(m==3){sb(68,84,104,80);sb(152,80,188,84)}
    if(m==4){sb(68,96,104,92);sb(152,86,188,88)}
    fx.lineWidth=6;
    if(m==0||m==4){fx.beginPath();fx.arc(128,170,26,.15*Math.PI,.85*Math.PI);fx.stroke()}
    if(m==1){fx.fillStyle="#9b2c45";fx.beginPath();fx.ellipse(142,184,9,11,0,0,7);fx.fill()}
    if(m==2){fx.beginPath();fx.arc(128,172,18,.2*Math.PI,.8*Math.PI);fx.stroke();fx.fillStyle="#ef6f84";fx.beginPath();fx.ellipse(138,196,9,12,0,0,7);fx.fill()}
    if(m==3){fx.fillStyle="#7a182d";fx.beginPath();fx.arc(128,168,30,0,Math.PI);fx.fill();fx.fillStyle="#ef6f84";fx.beginPath();fx.ellipse(128,194,14,8,0,0,7);fx.fill()}
    fx.globalCompositeOperation="destination-in";const gr=fx.createRadialGradient(128,128,70,128,128,128);gr.addColorStop(0,"#000");gr.addColorStop(1,"rgba(0,0,0,0)");fx.fillStyle=gr;fx.fillRect(0,0,256,256);
    tex.needsUpdate=true;
  }
  add(new T.SphereGeometry(.87,32,24,Math.PI/2-.62,1.24,Math.PI/2-.62,1.24),mat(0xffffff,{map:tex,transparent:true}),0,0,0,head);
  let humor=HUMOR[0];rosto(humor,false);
  setInterval(()=>{rosto(humor,true);setTimeout(()=>rosto(humor,false),140)},3200);
  // ----- braços e cenário -----
  const arm=s=>{const p=new T.Group();p.position.set(s*.62,1.38,0);g.add(p);add(Cy(.14,.12,.8,12),0xffffff,0,-.4,0,p);add(S(.16,12),SKIN,0,-.85,0,p);return p};
  const aL=arm(-1),aR=arm(1);
  add(B(4.2,1.15,1.1),0xf4b6c8,0,.57,1.05);add(B(4.3,.1,1.2),0xffffff,0,1.17,1.05);
  const P=[0,1,2,3,4].map(()=>{const q=new T.Group();sc.add(q);return q});
  const cookie=(p,x,y,z)=>{const k=add(Cy(.26,.26,.08),0xc98a4b,x,y,z,p);[[-.1,.05],[.08,-.06],[.1,.1]].forEach(a=>add(S(.045,8),0x3a1d12,a[0],.05,a[1],k));return k};
  const it=[add(S(.2),0xfffdf5,-.9,1.4,1.05,P[0]),add(B(.4,.22,.28),0xffe27a,0,1.4,1.05,P[0]),add(B(.42,.12,.3),0x4a2410,.9,1.4,1.05,P[0])];it[0].scale.y=1.25;
  add(S(.55,20),0xffffff,0,1.2,1.05,P[0]).scale.set(1,.5,1);
  const bowl=add(new T.SphereGeometry(.65,24,16,0,Math.PI*2,Math.PI/2,Math.PI/2),0xb0123c,0,1.45,1.05,P[1]);bowl.material.side=T.DoubleSide;
  add(Cy(.58,.58,.04),0xd89b56,0,1.4,1.05,P[1]);const spoon=add(Cy(.04,.04,.9,8),0xc68b53,0,1.75,1.05,P[1]);
  add(B(1.5,1.6,1.1),0x7a0f2e,2.0,1.95,.6,P[2]);const door=add(B(1.1,.8,.05),mat(0xff9e2c,{emissive:0xff6a00,emissiveIntensity:.8}),2.0,1.95,1.16,P[2]);
  const tray=add(B(.9,.05,.5),0xb8c2cc,-1.0,1.5,1.05,P[2]);cookie(tray,-.25,.07,0);cookie(tray,.25,.07,0);
  const pile=[0,1,2].map(i=>cookie(P[3],0,1.25+i*.1,1.05));
  const steam=[-.25,0,.25].map(x=>add(S(.09,8),mat(0xffffff,{transparent:true,opacity:.6}),x,1.8,1.05,P[3]));
  const bag=new T.Group();bag.position.set(0,1.75,1.05);P[4].add(bag);
  add(B(.9,1.1,.35),0xe6c39c,0,0,0,bag);add(B(.9,.12,.36),0xc99d68,0,.55,0,bag);
  const lc=document.createElement("canvas");lc.width=lc.height=128;const lx=lc.getContext("2d");
  lx.fillStyle="#fdf3ee";lx.beginPath();lx.arc(64,64,60,0,7);lx.fill();lx.fillStyle="#7a0f2e";lx.textAlign="center";lx.font="bold 30px Georgia,serif";lx.fillText("DOCE",64,60);lx.fillText("ELENA",64,92);
  add(new T.CircleGeometry(.32,32),new T.MeshBasicMaterial({map:new T.CanvasTexture(lc)}),0,-.05,.19,bag);
  let ult=-1;
  (function tick(now){
    if(stop3d)return;requestAnimationFrame(tick);
    const t=now/1000,k=(now-passoT)/1000;
    if(ult!=passo){ult=passo;humor=HUMOR[passo];rosto(humor,false)}
    P.forEach((q,i)=>q.visible=i==passo);
    head.rotation.y=Math.sin(t*1.4)*.28;head.rotation.z=Math.sin(t*2)*.07+(passo==0?Math.sin(t*1.2)*.12:0);g.position.y=Math.abs(Math.sin(t*3))*.05;
    let l=-.3,rr=-.3;
    if(passo==0){it.forEach((m,i)=>{m.position.y=1.55+Math.abs(Math.sin(t*3+i*1.4))*.55;m.rotation.y=t*3});l=rr=-1.2+Math.sin(t*5)*.25}
    if(passo==1){spoon.position.x=Math.cos(t*7)*.22;spoon.position.z=1.05+Math.sin(t*7)*.18;spoon.rotation.z=Math.cos(t*7)*.3;rr=-1.3;l=-1+Math.sin(t*7)*.2}
    if(passo==2){tray.position.x=-1.0+Math.min(k/1.1,1)*2.5;tray.visible=tray.position.x<1.5;door.material.emissiveIntensity=.6+Math.sin(t*10)*.3;l=rr=-1.1}
    if(passo==3){const s=Math.min(k*3,1);pile.forEach(c=>c.scale.setScalar(.01+s*.99));steam.forEach((m,i)=>{const u=(t*.6+i*.33)%1;m.position.y=1.7+u*.8;m.material.opacity=.7*(1-u)});l=rr=-2.6+Math.sin(t*6)*.15}
    if(passo==4){const s=Math.min(k*3,1);bag.scale.setScalar(.01+s*.99);bag.position.y=1.75+Math.abs(Math.sin(t*4))*.12;rr=-2.5+Math.sin(t*8)*.45;l=-.4}
    aL.rotation.x=l;aR.rotation.x=rr;aL.rotation.z=.12;aR.rotation.z=-.12;
    r.render(sc,cam);
  })(performance.now());
}

/* ---------- Tela de carregamento ---------- */
(async function carregar(){
  elena3D();
  const imgs=["Hero1","Hero2","hero3",...F.flatMap(s=>[s.top,s.stack,...s.bits])];
  const ok=Promise.all([...new Set(imgs)].map(n=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=png(n)})));
  for(let i=0;i<PASSOS.length;i++){
    passo=i;passoT=performance.now();$("#ldt").textContent=PASSOS[i];
    const p=Math.round((i+1)/PASSOS.length*90);$("#bar").style.width=p+"%";$("#pct").textContent=p+"%";
    await sleep(1500);
  }
  await ok;$("#bar").style.width="100%";$("#pct").textContent="100%";await sleep(350);
  $("#ld").classList.add("out");document.body.classList.remove("loading");efeitos();
  $$("#t1,#t2").forEach(e=>e.classList.add("in"));
  type($("#tw"),"Cookies artesanais com afeto, feitos por uma mãe.");
  setTimeout(()=>{stop3d=true;$("#ld").remove()},1000);
})();
