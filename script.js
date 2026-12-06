/* =====================================================
   DOCE ELENA – script.js
   ===================================================== */
const CFG={
  pix:"602f1934-d35a-4e4a-97e1-3cf535231e02",
  nome:"DOCE ELENA",          // até 25 letras, sem acento
  cidade:"RIO DE JANEIRO",    // até 15 letras, sem acento
  whats:"5524993176270"       // 55 + DDD + número
};
const F=[
 {id:"lenita",n:"Clássico da vovó Lenita",w:"LENITA",p:9.90,d:"Macio por dentro, levemente crocante por fora. Feito com manteiga, açúcar mascavo e gotas de chocolate meio amargo. Um clássico com sabor de aconchego.",top:"lenitatop",stack:"Lenita",bg:"#f6c915",wc:"#3a1d12",tc:"#3a1d12",bits:["chocolate1","chocolate2"]},
 {id:"velvet",n:"Elena Velvet",w:"VELVET",p:13.90,d:"Inspirado no clássico americano: massa red velvet com recheio cremoso de cream cheese. Intenso, macio e apaixonante.",top:"elenatop",stack:"ElenaV",bg:"#7a0f2e",wc:"#f4b6c8",tc:"#fff",bits:["branco1","branco2"]},
 {id:"be",n:"Chocolatudo do Bê",w:"CHOCOLATUDO",p:17.90,d:"Para os chocólatras de plantão: massa com chocolate ao leite, pedaços de chocolate branco e recheio cremoso de Kit Kat.",top:"betop",stack:"be",bg:"#fdf3ee",wc:"#b0123c",tc:"#3a1d12",bits:["chocolate3","branco1"]},
 {id:"papai",n:"Favorito do Papai",w:"PAPAI",p:16.90,d:"Massa intensa de chocolate, envolvida em pedacinhos crocantes de amendoim. Equilíbrio perfeito entre doçura e sabor torradinho.",top:"papaitop",stack:"papai",bg:"#3a1d12",wc:"#e8a63a",tc:"#fff",bits:["amendoim1","amendoim2","amendoim3"]}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const R=v=>"R$ "+v.toFixed(2).replace(".",",");
const png=n=>n+".png";
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2200)};

/* ---------- MONTAGEM ---------- */
$("#mq").innerHTML="DIFÍCIL É ESCOLHER SÓ UM ♥ COOKIES ARTESANAIS COM AFETO ♥ FEITOS POR UMA MÃE ♥ TAQUARA & JACAREPAGUÁ ♥ ".repeat(6);
$("#sabores").innerHTML=F.map(s=>`
<section class="fl" style="background:${s.bg};color:${s.tc}">
  <div class="word" data-s=".08" style="color:${s.wc};font-size:min(${185/s.w.length}vw,360px)">${s.w}</div>
  ${s.bits.map((b,i)=>`<img class="fb" data-s="${(i%2?-1:1)*(.12+i*.07)}" style="left:${10+i*28}%;top:${i%2?64:14}%;width:${88+i*14}px" src="${png(b)}" alt="">`).join("")}
  <img class="stack" data-t src="${png(s.stack)}" alt="${s.n}">
  <div class="info"><h3>${s.n}</h3><p>${s.d}</p><span class="pr">${R(s.p)}</span><button class="pill y" data-add="${s.id}">+ Colocar na caixa</button></div>
</section>`).join("");
$("#dcards").innerHTML=[0,1,2,3].map(i=>`<div class="dc"><img src="${png(F[i].top)}" alt=""><em>EM BREVE</em><span>NOVO SABOR ${i+1}</span></div>`).join("");
$("#fan").innerHTML=[0,1,2,3,0,1,2].map((k,i)=>{const o=i-3;return `<div class="vc" style="--r:${o*7}deg;--y:${Math.abs(o)*14}px;--ry:${o*-6}deg"><em>EM BREVE</em><img src="${png(F[k].top)}" alt=""><span>@doceelena_<br>vídeo em breve</span></div>`}).join("");

/* ---------- EFEITOS DE SCROLL ---------- */
const hero=$("#hero"),fr=[$("#f1"),$("#f2"),$("#f3")],t1=$("#t1"),t2=$("#t2");
let mx=0,my=0;
function efeitos(){
  const y=scrollY,p=Math.min(Math.max(y/(hero.offsetHeight-innerHeight),0),1);
  fr.forEach((f,i)=>{f.style.opacity=Math.max(0,1-Math.abs(p-i/2)*2.2);f.style.transform=`scale(${1+p*.22}) rotate(${(p-.3)*8+mx*4}deg)`});
  t1.style.transform=`translateX(${-p*16}vw)`;t2.style.transform=`translateX(${p*16}vw)`;
  $$(".sticky>.fb").forEach(e=>e.style.transform=`translateY(${-p*e.dataset.rise}px) rotate(${p*60}deg) translateX(${mx*20}px)`);
  $$(".fl .fb,.fl .word").forEach(e=>{
    const b=e.parentElement.getBoundingClientRect(),c=b.top+b.height/2-innerHeight/2,s=+e.dataset.s||0;
    const base=e.classList.contains("word")?"translate(-50%,-50%) ":"";
    e.style.transform=`${base}translate(${mx*60*s*4}px,${-c*s+my*40*s*4}px) rotate(${c*s*.05}deg)`;
  });
  $$("[data-t]").forEach(e=>{
    const b=e.getBoundingClientRect(),c=(b.top+b.height/2-innerHeight/2)/innerHeight;
    e.style.transform=`translateY(${c*-60}px) rotate(${c*10+mx*5}deg) scale(${1-Math.abs(c)*.12})`;
  });
}
addEventListener("scroll",efeitos,{passive:true});
addEventListener("mousemove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;efeitos()});
$("#frames").onclick=e=>{ // mordida: migalhas
  for(let i=0;i<14;i++){const c=document.createElement("span");c.className="crumb";c.style.left=e.clientX+"px";c.style.top=e.clientY+"px";document.body.appendChild(c);
    c.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${(Math.random()-.5)*260}px,${Math.random()*240}px) scale(.2)`,opacity:0}],{duration:900,easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish=()=>c.remove()}
};
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.2});
$$(".rv").forEach(e=>io.observe(e));

/* ---------- DEU MATCH (cards de arrastar) ---------- */
let ordem=[0,1,2,3];
function deck(){
  $("#deck").innerHTML=[...ordem].reverse().map((k,i,a)=>{const s=F[k],pos=a.length-1-i;
    return `<div class="sc" data-k="${k}" style="transform:translateY(${pos*10}px) scale(${1-pos*.04});z-index:${10-pos}"><img src="${png(s.top)}" alt=""><b>${s.n}</b><span>${s.w==="LENITA"?"clássico":"sabor"} · ${R(s.p)}</span></div>`}).join("");
  const top=$$(".sc").pop();let sx=0,dx=0,on=false;
  top.onpointerdown=e=>{on=true;sx=e.clientX;top.classList.add("drag");top.setPointerCapture(e.pointerId)};
  top.onpointermove=e=>{if(!on)return;dx=e.clientX-sx;top.style.transform=`translateX(${dx}px) rotate(${dx/14}deg)`};
  top.onpointerup=()=>{on=false;top.classList.remove("drag");Math.abs(dx)>100?voa(dx>0):top.style.transform="";dx=0};
}
function voa(dir){const top=$$(".sc").pop();if(!top)return;top.style.transform=`translateX(${dir?420:-420}px) rotate(${dir?30:-30}deg)`;top.style.opacity=0;
  setTimeout(()=>{ordem.push(ordem.shift());deck()},320)}
$("#like").onclick=()=>voa(true);$("#nope").onclick=()=>voa(false);deck();

/* ---------- MONTE SUA CAIXA ---------- */
let tam=4,caixa=[];
const tot=()=>caixa.reduce((a,id)=>a+F.find(s=>s.id==id).p,0);
function caixaUI(){
  $("#tabs").innerHTML=[2,4,6].map(n=>`<button class="tab ${n==tam?"on":""}" data-n="${n}">${n==4?"<i>MAIS PEDIDA</i>":""}<strong>${n}</strong>cookies</button>`).join("");
  $("#grid").innerHTML=Array.from({length:tam},(_,i)=>caixa[i]?`<div class="slot" data-rm="${i}"><img src="${png(F.find(s=>s.id==caixa[i]).top)}" alt=""></div>`:`<div class="slot">${i+1}</div>`).join("");
  $("#list").innerHTML=F.map(s=>`<div class="row"><img src="${png(s.top)}" alt=""><div><b>${s.n}</b><span>${s.d.split(".")[0]}.</span><em>${R(s.p)}</em></div><button class="add" data-add="${s.id}" aria-label="Adicionar ${s.n}">+</button></div>`).join("");
  const f=tam-caixa.length;
  $("#falta").textContent=f>0?`Faltam ${f} cookie${f>1?"s":""}`:"Caixa cheia! ♥";
  $("#tot").textContent=R(tot());$("#fin").disabled=f>0;$("#cnt").textContent=caixa.length;
}
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-add]"),rm=e.target.closest("[data-rm]"),tb=e.target.closest(".tab");
  if(a){if(caixa.length>=tam){toast("Sua caixa já está cheia. Aumente o tamanho ou finalize!");return}caixa.push(a.dataset.add);caixaUI();toast("Adicionado à caixa 🍪")}
  if(rm){caixa.splice(+rm.dataset.rm,1);caixaUI()}
  if(tb){tam=+tb.dataset.n;caixa=caixa.slice(0,tam);caixaUI()}
});
$("#clr").onclick=()=>{caixa=[];caixaUI()};
caixaUI();

/* ---------- CHECKOUT + PIX ---------- */
const itens=()=>F.map(s=>({s,q:caixa.filter(c=>c==s.id).length})).filter(x=>x.q);
const txtItens=()=>itens().map(x=>`${x.q}x ${x.s.n}`).join(", ");
$("#fin").onclick=()=>{
  $("#res").innerHTML=itens().map(x=>`${x.q}x ${x.s.n} <span style="float:right">${R(x.q*x.s.p)}</span>`).join("<br>")+`<div class="t"><span>Total</span><span>${R(tot())}</span></div>`;
  $("#frm").hidden=false;$("#pix").hidden=true;$("#md").classList.add("on");
};
$("#cl").onclick=()=>$("#md").classList.remove("on");
$("#bk").onclick=()=>{$("#frm").hidden=false;$("#pix").hidden=true};
$("#cpf").oninput=e=>e.target.value=e.target.value.replace(/\D/g,"").slice(0,11).replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d{1,2})$/,"$1-$2");
$("#zap").oninput=e=>e.target.value=e.target.value.replace(/\D/g,"").slice(0,11).replace(/^(\d{2})(\d)/,"($1) $2").replace(/(\d{5})(\d{1,4})$/,"$1-$2");
$("#cep").oninput=async e=>{
  const v=e.target.value.replace(/\D/g,"").slice(0,8);e.target.value=v.replace(/(\d{5})(\d)/,"$1-$2");
  if(v.length==8){try{const d=await(await fetch(`https://viacep.com.br/ws/${v}/json/`)).json();if(!d.erro){$("#rua").value=d.logradouro||"";$("#cid").value=d.localidade||""}}catch(_){}}
};
function cpfOk(c){c=c.replace(/\D/g,"");if(c.length!=11||/^(\d)\1+$/.test(c))return false;
  for(let t=9;t<11;t++){let s=0;for(let i=0;i<t;i++)s+=c[i]*(t+1-i);if((s*10%11)%10!=c[t])return false}return true}
const tlv=(id,v)=>id+String(v.length).padStart(2,"0")+v;
function crc(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=c&0x8000?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,"0")}
function brCode(v,tx){
  const p=tlv("00","01")+tlv("01","12")+tlv("26",tlv("00","br.gov.bcb.pix")+tlv("01",CFG.pix))+tlv("52","0000")+tlv("53","986")+tlv("54",v.toFixed(2))+tlv("58","BR")+tlv("59",CFG.nome)+tlv("60",CFG.cidade)+tlv("62",tlv("05",tx))+"6304";
  return p+crc(p);
}
$("#frm").onsubmit=e=>{
  e.preventDefault();
  if(!cpfOk($("#cpf").value)){$("#cpf").classList.add("bad");$("#err").textContent="CPF inválido. Confira os números.";return}
  $("#cpf").classList.remove("bad");$("#err").textContent="";
  const v=tot(),tx="DE"+Date.now().toString().slice(-8),code=brCode(v,tx);
  $("#qr").innerHTML="";new QRCode($("#qr"),{text:code,width:220,height:220,correctLevel:QRCode.CorrectLevel.M});
  $("#cc").value=code;$("#pv").textContent=R(v);$("#oc").textContent="#"+tx;
  const g=id=>$("#"+id).value.trim();
  const msg=`🍪 *Pedido Doce Elena* #${tx}\n${txtItens()}\n*Total:* ${R(v)}\n\n*Cliente:* ${g("nome")}\nCPF: ${g("cpf")}\nWhatsApp: ${g("zap")}\nE-mail: ${g("mail")}\n*Entrega:* ${g("rua")}, ${g("num")}${g("comp")?" - "+g("comp"):""} - ${g("cid")}\n\nSegue o comprovante do Pix:`;
  $("#wa").href=`https://wa.me/${CFG.whats}?text=${encodeURIComponent(msg)}`;
  $("#frm").hidden=true;$("#pix").hidden=false;$("#md").scrollTo({top:0,behavior:"smooth"});
};
$("#cp").onclick=()=>navigator.clipboard.writeText($("#cc").value).then(()=>toast("Código Pix copiado!")).catch(()=>{$("#cc").select();document.execCommand("copy")});

/* =====================================================
   ELENA 3D (Three.js) + TELA DE CARREGAMENTO
   ===================================================== */
const PASSOS=["Elena está separando os ingredientes...","Elena fazendo a massa...","Elena colocando no forno...","Cookies prontinhos e quentinhos!","Sua encomenda Doce Elena está pronta!"];
let passo=0,passoT=performance.now(),stop3d=false;

function elena3D(){
  const T=window.THREE;if(!T)return;
  const cv=$("#cv3d"),r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(300,300,false);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,60);cam.position.set(0,2.2,9);cam.lookAt(0,1.9,0);
  sc.add(new T.AmbientLight(0xffffff,.85));const dl=new T.DirectionalLight(0xffffff,.8);dl.position.set(3,6,6);sc.add(dl);
  const mat=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.65},o));
  const add=(geo,c,x,y,z,p)=>{const m=new T.Mesh(geo,typeof c=="number"?mat(c):c);m.position.set(x,y,z);(p||sc).add(m);return m};
  const S=(r,w=24)=>new T.SphereGeometry(r,w,w),Cy=(a,b,h,s=24)=>new T.CylinderGeometry(a,b,h,s),B=(w,h,d)=>new T.BoxGeometry(w,h,d);
  const SKIN=0xf6cdb6,g=new T.Group();sc.add(g);
  // corpo (vestido branco com barra vermelha)
  add(Cy(.55,.95,1.4),0xffffff,0,.7,0,g);add(new T.TorusGeometry(.93,.06,8,32),0xd92638,0,.02,0,g).rotation.x=Math.PI/2;
  // cabeça
  const head=new T.Group();head.position.y=2.1;g.add(head);
  add(S(.85,32),SKIN,0,0,0,head);
  const hair=add(new T.SphereGeometry(.9,32,32,0,Math.PI*2,0,Math.PI*.58),0x3b2416,0,.06,-.07,head);hair.rotation.x=-.3;
  [-.8,.8].forEach(x=>add(S(.2),0x3b2416,x,-.05,-.1,head));
  // laço vermelho
  [-1,1].forEach(s=>{const b=add(new T.ConeGeometry(.3,.55,16),0xd92638,s*.36,.95,.05,head);b.rotation.z=s*-Math.PI/2.4});
  add(S(.15),0xb01727,0,.95,.05,head);
  // rosto com a FOTO da Elena (recorte circular em calota da esfera)
  const cvs=document.createElement("canvas");cvs.width=cvs.height=256;
  const tex=new T.CanvasTexture(cvs),im=new Image();
  im.onload=()=>{const x=cvs.getContext("2d");x.beginPath();x.arc(128,128,126,0,7);x.clip();x.drawImage(im,415,205,270,270,0,0,256,256);tex.needsUpdate=true};
  im.src="elena.jpg";
  const face=add(new T.SphereGeometry(.87,32,24,Math.PI/2-.62,1.24,Math.PI/2-.62,1.24),new T.MeshBasicMaterial({map:tex,transparent:true}),0,0,0,head);
  // braços
  const arm=s=>{const p=new T.Group();p.position.set(s*.62,1.38,0);g.add(p);add(Cy(.14,.12,.8,12),0xffffff,0,-.4,0,p);add(S(.16,12),SKIN,0,-.85,0,p);return p};
  const aL=arm(-1),aR=arm(1);
  // balcão
  add(B(4.2,1.15,1.1),0xf4b6c8,0,.57,1.05);add(B(4.3,.1,1.2),0xffffff,0,1.17,1.05);
  const P=[0,1,2,3,4].map(()=>{const q=new T.Group();sc.add(q);return q});
  const cookie=(p,x,y,z)=>{const c=add(Cy(.26,.26,.08),0xc98a4b,x,y,z,p);[[-.1,.05],[.08,-.06],[.1,.1]].forEach(a=>add(S(.045,8),0x3a1d12,a[0],.05,a[1],c));return c};
  // 0 ingredientes
  const it=[add(S(.2),0xfffdf5,-.9,1.4,1.05,P[0]),add(B(.4,.22,.28),0xffe27a,0,1.4,1.05,P[0]),add(B(.42,.12,.3),0x4a2410,.9,1.4,1.05,P[0])];
  it[0].scale.y=1.25;
  add(S(.55,20),0xffffff,0,1.2,1.05,P[0]).scale.set(1,.5,1);
  // 1 massa
  const bowl=add(new T.SphereGeometry(.65,24,16,0,Math.PI*2,Math.PI/2,Math.PI/2),0xb0123c,0,1.45,1.05,P[1]);bowl.material.side=T.DoubleSide;
  add(Cy(.58,.58,.04),0xd89b56,0,1.4,1.05,P[1]);
  const spoon=add(Cy(.04,.04,.9,8),0xc68b53,0,1.75,1.05,P[1]);
  // 2 forno
  add(B(1.5,1.6,1.1),0x7a0f2e,2.0,1.95,.6,P[2]);const door=add(B(1.1,.8,.05),mat(0xff9e2c,{emissive:0xff6a00,emissiveIntensity:.8}),2.0,1.95,1.16,P[2]);
  const tray=add(B(.9,.05,.5),0xb8c2cc,-1.0,1.5,1.05,P[2]);cookie(tray,-.25,.07,0);cookie(tray,.25,.07,0);
  // 3 cookies prontos
  const pile=[0,1,2].map(i=>cookie(P[3],0,1.25+i*.1,1.05));
  const steam=[-.25,0,.25].map(x=>add(S(.09,8),mat(0xffffff,{transparent:true,opacity:.6}),x,1.8,1.05,P[3]));
  // 4 saquinho
  const bag=new T.Group();bag.position.set(0,1.75,1.05);P[4].add(bag);
  add(B(.9,1.1,.35),0xe6c39c,0,0,0,bag);add(B(.9,.12,.36),0xc99d68,0,.55,0,bag);
  const lc=document.createElement("canvas");lc.width=lc.height=128;const lx=lc.getContext("2d");
  lx.fillStyle="#fdf3ee";lx.beginPath();lx.arc(64,64,60,0,7);lx.fill();lx.fillStyle="#7a0f2e";lx.textAlign="center";lx.font="bold 30px Georgia,serif";lx.fillText("DOCE",64,60);lx.fillText("ELENA",64,92);
  add(new T.CircleGeometry(.32,32),new T.MeshBasicMaterial({map:new T.CanvasTexture(lc)}),0,-.05,.19,bag);
  const tick=now=>{
    if(stop3d)return;requestAnimationFrame(tick);
    const t=now/1000,k=(now-passoT)/1000;
    P.forEach((q,i)=>q.visible=i==passo);
    head.rotation.y=Math.sin(t*1.4)*.28;head.rotation.z=Math.sin(t*2)*.07;g.position.y=Math.abs(Math.sin(t*3))*.05;
    let l=-.3,rr=-.3;
    if(passo==0){it.forEach((m,i)=>{m.position.y=1.55+Math.abs(Math.sin(t*3+i*1.4))*.55;m.rotation.y=t*3});l=rr=-1.2+Math.sin(t*5)*.25}
    if(passo==1){spoon.position.x=Math.cos(t*7)*.22;spoon.position.z=1.05+Math.sin(t*7)*.18;spoon.rotation.z=Math.cos(t*7)*.3;rr=-1.3;l=-1+Math.sin(t*7)*.2}
    if(passo==2){tray.position.x=-1.0+Math.min(k/1.1,1)*2.5;tray.visible=tray.position.x<1.5;door.material.emissiveIntensity=.6+Math.sin(t*10)*.3;l=rr=-1.1}
    if(passo==3){const s=Math.min(k*3,1);pile.forEach(c=>c.scale.setScalar(.01+s*.99));steam.forEach((m,i)=>{const u=(t*.6+i*.33)%1;m.position.y=1.7+u*.8;m.material.opacity=.7*(1-u)});l=rr=-2.6+Math.sin(t*6)*.15}
    if(passo==4){const s=Math.min(k*3,1);bag.scale.setScalar(.01+s*.99);bag.position.y=1.75+Math.abs(Math.sin(t*4))*.12;rr=-2.5+Math.sin(t*8)*.45;l=-.4}
    aL.rotation.x=l;aR.rotation.x=rr;aL.rotation.z=.12;aR.rotation.z=-.12;
    r.render(sc,cam);
  };
  requestAnimationFrame(tick);
}

(async function carregar(){
  elena3D();
  const imgs=["Hero1","Hero2","hero3",...F.flatMap(s=>[s.top,s.stack,...s.bits])];
  const ok=Promise.all([...new Set(imgs)].map(n=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=png(n)})));
  for(let i=0;i<PASSOS.length;i++){
    passo=i;passoT=performance.now();$("#ldt").textContent=PASSOS[i];
    const p=Math.round((i+1)/PASSOS.length*90);$("#bar").style.width=p+"%";$("#pct").textContent=p+"%";
    await new Promise(r=>setTimeout(r,1500));
  }
  await ok;$("#bar").style.width="100%";$("#pct").textContent="100%";
  setTimeout(()=>{$("#ld").classList.add("out");document.body.classList.remove("loading");efeitos();
    setTimeout(()=>{stop3d=true;$("#ld").remove()},1000)},350);
})();
