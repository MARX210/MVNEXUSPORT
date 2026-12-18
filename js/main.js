const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const slug=t=>t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const p2=n=>String(n).padStart(2,"0");
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const live=w=>w.url&&!/github\.com/.test(w.url);
const browser=w=>`<span class="win"><span class="bar"><i></i><i></i><i></i></span><img src="${esc(w.d||w.img)}" alt="${esc(w.title)} na tela do computador" loading="lazy" width="1200" height="750"${w.pos?` style="object-position:${esc(w.pos)}"`:""}></span>`;
const phone=w=>`<span class="phone"><img src="${esc(w.m)}" alt="${esc(w.title)} na tela do celular" loading="lazy" width="540" height="1169"></span>`;
const ART={
 agenda:'<rect x="70" y="40" width="180" height="130" rx="14"/><path d="M70 74h180M112 28v26M208 28v26"/><g class="f"><rect x="90" y="90" width="38" height="24" rx="6"/><rect x="141" y="90" width="38" height="58" rx="6" opacity=".55"/><rect x="192" y="124" width="38" height="24" rx="6"/></g>',
 loja:'<rect x="72" y="42" width="66" height="122" rx="14"/><path d="M96 54h18"/><rect x="158" y="56" width="92" height="40" rx="10"/><rect x="158" y="110" width="92" height="40" rx="10"/><g class="f"><circle cx="178" cy="76" r="8"/><circle cx="178" cy="130" r="8" opacity=".55"/><rect x="196" y="72" width="38" height="8" rx="4"/><rect x="196" y="126" width="26" height="8" rx="4" opacity=".55"/></g>',
 casa:'<path d="M88 98 160 40l72 58M104 88v78h112V88"/><path d="m134 128 19 19 36-40" stroke-width="9"/><g class="f"><circle cx="262" cy="52" r="6"/><circle cx="58" cy="142" r="9" opacity=".55"/><circle cx="256" cy="150" r="4"/></g>',
 voz:'<circle cx="160" cy="100" r="34"/><circle cx="160" cy="100" r="56" opacity=".5"/><path d="M58 86v28M76 70v60M244 70v60M262 86v28" stroke-width="7"/><g class="f"><circle cx="160" cy="100" r="14"/></g>',
 produtos:'<path d="M92 76h50v90H92zM100 76V56h34v20M178 96h50v70h-50zM186 96V80h34v16"/><g class="f"><rect x="102" y="106" width="30" height="30" rx="6"/><rect x="188" y="118" width="30" height="24" rx="6" opacity=".55"/></g><path d="M64 166h192"/>',
 cenas:'<rect x="44" y="70" width="44" height="64" rx="8" opacity=".35"/><rect x="86" y="62" width="52" height="80" rx="8" opacity=".65"/><rect x="128" y="48" width="64" height="108" rx="10"/><rect x="182" y="62" width="52" height="80" rx="8" opacity=".65"/><rect x="232" y="70" width="44" height="64" rx="8" opacity=".35"/><path class="f" d="m148 82 32 20-32 20z"/>'};
const art=w=>`<span class="art" style="--c:${esc(w.c||"#ff3b1f")}">${ART[w.art]?`<svg viewBox="0 0 320 200" aria-hidden="true">${ART[w.art]}</svg>`:`<b>${esc(w.title)}</b>`}</span>`;
const shot=w=>w.d||w.img?browser(w)+(w.m?phone(w):""):w.m?`<span class="art" style="--c:${esc(w.c)}">${phone(w)}</span>`:art(w);

/* ===== CONTEÚDO ===== */
const W=WORKS.map((w,i)=>[w,i]).filter(x=>x[0].wip);
W.unshift(...["AEE Conecta","Fusão Prime"].map(n=>{const i=WORKS.findIndex(w=>w.title===n);return[{...WORKS[i],wip:n==="AEE Conecta"?"Testes e ajustes no sistema implantado na DRE Altamira.":"Novas arenas, novos heróis e a versão para Android."},i]}));
const nLive=WORKS.filter(w=>w.status==="No ar").length;
$("#sTot").textContent=p2(WORKS.length);$("#sWip").textContent=p2(W.length);
$("#mFeat").textContent=p2(FEATURED.length);$("#mLive").textContent=p2(nLive);$("#mAll").textContent=p2(WORKS.length);$("#hNum").textContent=WORKS.length;

$("#cases").innerHTML=FEATURED.map((n,k)=>{const i=WORKS.findIndex(w=>w.title===n),w=WORKS[i];return `<article class="case" data-b data-a="projeto">
<button type="button" class="shot" data-i="${i}" aria-label="Ver detalhes de ${esc(w.title)}">${shot(w)}</button>
<div><span class="num">${p2(k+1)}</span><p class="meta mono">${esc(w.cat)} · ${esc(w.status)}</p><h3>${esc(w.title)}</h3><p class="ds">${esc(w.desc)}</p>
${w.f?`<ul>${w.f.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
${w.t?`<div class="tags">${w.t.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}
<div class="cta"><button type="button" class="btn" data-i="${i}">Ver detalhes</button>${live(w)?`<a class="btn o" href="${esc(w.url)}" target="_blank" rel="noopener">Abrir ↗</a>`:""}</div></div></article>`}).join("");

$("#wip").innerHTML=W.map(([w,i])=>`<button type="button" data-i="${i}" data-b data-a="em obra"><span class="dot"></span><strong>${esc(w.title.split(" · ").pop())}</strong><span class="st mono">${esc(w.status)}</span><span class="ds">${esc(w.wip)}</span></button>`).join("");

let cat="Todos";
function render(){
 const cats=["Todos",...new Set(WORKS.map(w=>w.g))];
 $("#fl").innerHTML=cats.map(c=>`<button type="button" aria-pressed="${c===cat}">${esc(c)}</button>`).join("");
 $$("#fl button").forEach(b=>b.onclick=()=>{cat=b.textContent;render();$$("#fl button").find(x=>x.textContent===cat).focus()});
 $("#wk").innerHTML=WORKS.map((w,i)=>[w,i]).filter(([w])=>cat==="Todos"||w.g===cat).map(([w,i],k)=>`<li><button type="button" data-i="${i}" data-a="linha"><span class="n">${p2(k+1)}</span><strong>${esc(w.title)}</strong><span class="c">${esc(w.cat)}${w.status?" · "+esc(w.status):""}</span><span class="ar" aria-hidden="true">↗</span>${w.d||w.img?`<span class="th"><img src="${esc(w.d||w.img)}" alt="" loading="lazy"></span>`:""}</button></li>`).join("");
}
render();

const STACK=["React","Next.js","TypeScript","Vite","Tailwind","Node.js","PostgreSQL","Neon","Vercel","Three.js","Gemini","Genkit","Python","C/C++","GitHub","Figma"];
faixa($("#mq"),STACK.map((s,i)=>`<span${i%4===1?' class="r"':""}>${s}</span><span class="dt" aria-hidden="true">·</span>`).join(""),60);

$$(".wa").forEach(a=>a.href="https://wa.me/"+PROFILE.whatsapp+"?text="+encodeURIComponent("Olá, Marx! Vi seu portfólio e quero conversar."));
$$(".bk-wa").forEach(a=>a.href="https://wa.me/"+PROFILE.whatsapp+"?text="+encodeURIComponent("Olá, Marx! Vi no seu portfólio o livro CTRL + ALT + HUMANIDADE e quero saber como conseguir um exemplar."));
$("#em").href="mailto:"+PROFILE.email;$("#mailtx").textContent=PROFILE.email;
$("#copy").onclick=async e=>{try{await navigator.clipboard.writeText(PROFILE.email);e.target.textContent="copiado"}catch{e.target.textContent="selecione"}};
$("#yr").textContent=new Date().getFullYear();

/* ===== JANELA DO PROJETO ===== */
const md=$("#md");
document.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)openP(+b.dataset.i)});
function openP(i,keep){const w=WORKS[i];if(!w)return;
 const L=(t,r)=>r&&r.length?`<h4>${t}</h4><ul>${r.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
 let media;
 if(w.video)media=`<video src="${esc(w.video)}" poster="${esc(w.img||"")}" controls playsinline muted loop autoplay></video>`;
 else if(w.d||w.m)media=`<div class="gal" tabindex="0" aria-label="Telas do projeto. Deslize para o lado.">${w.d?`<figure>${browser(w)}</figure>`:""}${w.m?`<figure class="fm">${phone(w)}</figure>`:""}</div>`;
 else media=w.img?browser(w):art(w);
 const gh=w.url&&!live(w);
 $("#mb").innerHTML=`<div class="media">${media}</div><div class="body"><p class="mono" style="color:var(--mut)">${esc(w.cat)}${w.status?" · "+esc(w.status):""}</p><h3 id="mt">${esc(w.title)}</h3><p>${esc(w.desc||"")}</p>${w.p?`<h4>Problema que resolve</h4><p>${esc(w.p)}</p>`:""}${L("Funcionalidades",w.f)}${w.t?`<h4>Tecnologias</h4><div class="tags">${w.t.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}<div class="cta">${live(w)?`<a class="btn" href="${esc(w.url)}" target="_blank" rel="noopener">Abrir projeto ↗</a>`:""}${gh?`<a class="btn" href="${esc(w.url)}" target="_blank" rel="noopener">Ver código no GitHub</a>`:""}<a class="btn o" href="https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent("Olá, Marx! Vi o projeto "+w.title+" no seu portfólio e quero conversar.")}" target="_blank" rel="noopener">Quero algo assim</a></div></div>`;
 if(!md.open){md.showModal();md.focus({preventScroll:true})}md.scrollTop=0;if(!keep)try{history.replaceState(null,"","#projeto-"+slug(w.title))}catch{}}
md.addEventListener("close",()=>{$("#mb").innerHTML="";if(location.hash.startsWith("#projeto-"))try{history.replaceState(null,"",location.pathname+location.search)}catch{}});
$("#mx").onclick=()=>md.close();md.addEventListener("click",e=>{if(e.target===md)md.close()});
function hp(){const m=location.hash.match(/^#projeto-(.+)$/);if(!m)return;const i=WORKS.findIndex(w=>slug(w.title)===m[1]);if(i>=0)openP(i,1)}
addEventListener("hashchange",hp);hp();

/* PREFÁCIO DO LIVRO */
const PREF=["Este livro nasceu de uma pergunta que me acompanha há algum tempo, tanto na sala de aula quanto diante do computador: estamos evoluindo junto com a tecnologia ou apenas aprendendo a depender cada vez mais dela?",
"Como professor de informática, vejo todos os dias estudantes que usam inteligência artificial com curiosidade e criatividade, e outros que a usam para evitar o esforço de pensar. Como profissional de tecnologia, vejo ferramentas que resolvem em minutos o que antes tomava horas, e vejo também quanto custa confiar em uma resposta que ninguém se deu ao trabalho de compreender. A tecnologia não é o vilão desta história, nem a salvação. É uma ferramenta extraordinária nas mãos de pessoas comuns, e são elas que decidem o que fazer com ela.",
"Por isso escolhi contar essa discussão por meio de personagens, e não de definições. Em Nova Aurora, uma cidade muito parecida com tantas outras, Lucas, Marina, Roberto e Helena enfrentam dilemas que talvez soem familiares: o trabalho que muda, o estudo que fica fácil demais, a atenção que escapa pelas notificações, o atendimento que ganha velocidade e perde ouvidos. Nenhum deles é herói ou vilão. Todos erram, aprendem e, às vezes, riem de si mesmos.",
"Ao final de cada capítulo, três pequenas seções acompanham a leitura. A Pausa para pensar propõe uma pergunta. Por trás da tecnologia explica, em linguagem acessível, o conceito que apareceu na história. E Na vida real sugere um exercício simples para levar a discussão para fora do papel. Se preferir, leia apenas a narrativa; se quiser, use as seções como roteiro de conversa em sala de aula, em casa ou no trabalho.",
"Este livro não é um manual de informática nem um tratado acadêmico, e não pretende dar respostas definitivas. Seu objetivo é mais modesto e, talvez, mais importante: abrir espaço para que cada leitor faça uma pausa e pense em como quer conviver com as máquinas que estamos construindo.",
"Se, ao fechar a última página, você tiver mais perguntas do que quando começou, considero que o livro cumpriu o seu papel."];
const bkPre=$("#bkPre");
if(bkPre)bkPre.onclick=()=>{
 $("#mb").innerHTML=`<div class="body pref"><p class="mono" style="color:#9b6bff">CTRL + ALT + HUMANIDADE · Prefácio</p><h3 id="mt">Prefácio</h3>${PREF.map(p=>`<p>${esc(p)}</p>`).join("")}<p class="sig">Marx Vinicius Gama Vieira Bispo<br><span class="mono">Francisco Beltrão, 2026</span></p><div class="cta"><a class="btn bk-wa" href="https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent("Olá, Marx! Li o prefácio de CTRL + ALT + HUMANIDADE no seu portfólio e quero saber como conseguir um exemplar.")}" target="_blank" rel="noopener">Quero o livro →</a></div></div>`;
 if(!md.open){md.showModal();md.focus({preventScroll:true})}md.scrollTop=0};

/* ===== CONSTRUÇÃO AO VIVO =====
   Cada bloco nasce como wireframe azul. Um agente (cursor) chega até ele e constrói:
   títulos -> puxa as letras uma a uma; textos -> digita; blocos -> arrasta e encaixa. */
const B=$$("[data-b]");
const AG=[["Marx","#ff3b1f"],["Claude","#e08a5f"],["Design","#b57bff"],["Código","#34d27b"],["Deploy","#4f9bff"],["Mobile","#f5c518"],["Gemini","#2fd4e6"]];
const box=$("#agents"),tog=$("#agT");
const wait=ms=>new Promise(r=>setTimeout(r,ms)),rnd=(a,b)=>a+Math.random()*(b-a);
let on=!RM;try{if(localStorage.getItem("mvAgents")==="off")on=false}catch{}
const LET="h1,h2,.h2s,.huge,.ship,.role,.hi,.quote";
const TYP="p,.tl li,.pr li,.skills,.links";
const queue=[];
const built=el=>{el.classList.add("on");el.classList.remove("hold");const q=queue.indexOf(el);if(q>-1)queue.splice(q,1)};
const pg=el=>{const r=el.getBoundingClientRect();return{x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height,r}};

/* entrada na tela -> fila de construção */
if(RM||!("IntersectionObserver" in window))B.forEach(e=>e.classList.add("on"));
else{
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
   if(!on){setTimeout(()=>built(e.target),120);return}
   e.target._t=performance.now();queue.push(e.target);
   queue.sort((a,b)=>a.compareDocumentPosition(b)&2?1:-1)}),{threshold:.08,rootMargin:"0px 0px -6% 0px"});
 B.forEach(e=>io.observe(e));
 // ninguém espera demais: se a fila atrasar, o bloco se monta sozinho
 setInterval(()=>{const now=performance.now();queue.slice().forEach(el=>{if(!el._busy&&now-el._t>(innerWidth<760?3800:3400))built(el)})},400);
}

/* agentes */
const agents=AG.slice(0,innerWidth<760?4:6).map(([name,col],k)=>{
 const a=document.createElement("div");a.className="ag";
 a.innerHTML=`<svg viewBox="0 0 16 16"><path d="M1 1l5.2 13.5 2-5.6 5.6-2z" fill="${col}" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg><span style="background:${col}">${name}</span>`;
 const sl=document.createElement("div");sl.className="sel";sl.style.setProperty("--c",col);
 box.append(sl,a);
 const g={a,sl,name,col,x:k%2?-90:innerWidth+40,y:scrollY+rnd(120,innerHeight-120)};
 a.style.transition="none";a.style.transform=`translate(${g.x}px,${g.y}px)`;
 return g});
function move(g,x,y,ms=800){g.x=Math.max(2,Math.min(innerWidth-92,x));g.y=y;g.a.style.transition=`transform ${ms}ms cubic-bezier(.65,0,.25,1)`;g.a.style.transform=`translate(${g.x}px,${g.y}px)`}
function sel(g,el,label){const p=pg(el);Object.assign(g.sl.style,{left:p.x-4+"px",top:p.y-4+"px",width:p.w+8+"px",height:p.h+8+"px"});
 g.sl.innerHTML=`<b>${esc(g.name)} · ${esc(label)}</b><i>${Math.round(p.w)} × ${Math.round(p.h)}</i>`;g.sl.classList.add("on")}
const unsel=g=>g.sl.classList.remove("on");

/* títulos: as letras saem do cursor e voam até o lugar */
function split(el){if(el._lt)return el._lt;const out=[];if(!el.getAttribute("aria-label")&&/^H\d$/.test(el.tagName))el.setAttribute("aria-label",el.textContent.replace(/\s+/g," ").trim());
 const walk=n=>[...n.childNodes].forEach(c=>{
  if(c.nodeType===3){const f=document.createDocumentFragment();
   c.textContent.split(/(\s+)/).forEach(pt=>{if(!pt)return;if(/^\s+$/.test(pt)){f.append(pt);return}
    const w=document.createElement("span");w.className="w";w.setAttribute("aria-hidden","true");
    [...pt].forEach(ch=>{const s=document.createElement("span");s.className="lt";s.textContent=ch;w.append(s);out.push(s)});f.append(w)});
   c.replaceWith(f)}
  else if(c.nodeType===1&&c.tagName!=="BR")walk(c)});
 walk(el);return el._lt=out}
async function pull(g,el){
 const L=split(el.matches(".quote")?el.querySelector("p"):el),n=L.length,step=Math.max(18,Math.min(60,950/n));
 L.forEach(s=>{s.style.transition="none";s.style.opacity=0});
 built(el);g.a.classList.add("grab");
 const base=pg(el);
 for(let k=0;k<n;k++){const s=L[k],p=pg(s),cx=p.x+p.w*.5,cy=Math.min(p.y+p.h+26,base.y+base.h+30);
  if(k%2===0)move(g,cx,cy,Math.max(90,step*2));
  s.style.transform=`translate(${g.x-p.x}px,${g.y-p.y}px) scale(.3) rotate(${rnd(-40,40)}deg)`;s.offsetWidth;
  s.style.transition="transform .5s cubic-bezier(.2,1.1,.3,1.15),opacity .18s";s.style.transform="none";s.style.opacity=1;
  await wait(step)}
 g.a.classList.remove("grab");await wait(450);L.forEach(s=>{s.style.transition="";s.style.transform=""})}

/* textos: digitados com cursor piscando na cor do agente */
async function type(g,el){
 const T=[];const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3&&c.textContent.trim())T.push([c,c.textContent]);else if(c.nodeType===1&&!c.matches(".w"))walk(c)});walk(el);
 if(!T.length){built(el);return}
 el.style.minHeight=el.offsetHeight+"px";T.forEach(([c])=>c.textContent="");built(el);
 const total=T.reduce((a,[,s])=>a+s.length,0),per=Math.max(1,Math.ceil(total/(innerWidth<760?55:75)));
 const car=document.createElement("span");car.className="caret";car.style.background=g.col;car.setAttribute("aria-hidden","true");
 for(const[c,s]of T){c.after(car);for(let i=0;i<s.length;i+=per){c.textContent=s.slice(0,i+per);const p=pg(car);move(g,p.x+4,p.y+p.h*.6,120);await wait(16)}c.textContent=s}
 await wait(250);car.remove();el.style.minHeight=""}

/* blocos: o agente agarra o wireframe, arrasta e solta no lugar */
async function drag(g,el){
 const p=pg(el),dx=rnd(-1,1)*Math.min(46,innerWidth*.1),dy=-rnd(26,54);
 const gx=p.x+Math.min(p.w*.35,140),gy=p.y+Math.min(p.h*.35,70);
 g.a.classList.add("grab");
 el.style.translate=`${dx}px ${dy}px`;move(g,gx+dx,gy+dy,600);await wait(560);
 built(el);el.style.translate="0px 0px";move(g,gx,gy,600);await wait(650);
 g.a.classList.remove("grab");el.style.translate="";
 const h=el.querySelector(".case h3,h3");if(el.matches(".case")&&h){sel(g,h,"título");await pull(g,h);unsel(g)}}

async function build(g,el){
 el._busy=1;el.style.setProperty("--hc",g.col);el.classList.add("hold");
 const p=pg(el);move(g,p.x+Math.min(18,p.w*.1),p.y+Math.min(16,p.h*.2),720);await wait(740);
 if(el.classList.contains("on")){el._busy=0;return}
 const kind=el.matches(LET)?"letras":el.matches(TYP)?"texto":"bloco";
 sel(g,el,kind==="letras"?"puxando letras":kind==="texto"?"digitando":"encaixando");
 if(kind==="letras")await pull(g,el);else if(kind==="texto")await type(g,el);else{unsel(g);await drag(g,el);sel(g,el,"pronto")}
 await wait(350);unsel(g);el._busy=0}

/* sem fila: o agente mexe no que já está pronto (puxa uma letra, ajusta um bloco, inspeciona) */
const vis=el=>{const r=el.getBoundingClientRect();return r.width>20&&r.height>12&&r.top>60&&r.bottom<innerHeight-70};
async function idle(g){
 const r=Math.random();
 if(r<.45){const hs=$$(".on").filter(e=>e._lt&&vis(e)&&!e._busy);if(hs.length){const el=hs[(Math.random()*hs.length)|0],L=el._lt,s=L[(Math.random()*L.length)|0];
  el._busy=1;let p=pg(s);move(g,p.x+p.w*.4,p.y+p.h*.5,700);await wait(720);g.a.classList.add("grab");
  const dy=-rnd(22,44),dx=rnd(-14,14);s.style.transition="transform .35s cubic-bezier(.3,.8,.3,1)";s.style.transform=`translate(${dx}px,${dy}px) rotate(${rnd(-18,18)}deg)`;move(g,g.x+dx,g.y+dy,350);await wait(rnd(500,900));
  s.style.transition="transform .55s cubic-bezier(.2,1.4,.4,1)";s.style.transform="none";move(g,g.x-dx,g.y-dy,450);await wait(560);g.a.classList.remove("grab");s.style.transition="";el._busy=0;return}}
 if(r<.7){const bs=$$(".cta .btn,.stats>div,.mini>div,.tags span,.filters button,.wip button.on").filter(e=>vis(e)&&!e._busy);if(bs.length){const el=bs[(Math.random()*bs.length)|0];el._busy=1;
  const p=pg(el);move(g,p.x+p.w*.4,p.y+p.h*.5,700);await wait(720);g.a.classList.add("grab");sel(g,el,"ajustando");
  const dx=rnd(-20,20),dy=-rnd(8,18);el.style.transition="translate .35s ease";el.style.translate=`${dx}px ${dy}px`;move(g,g.x+dx,g.y+dy,350);await wait(500);
  el.style.transition="translate .5s cubic-bezier(.2,1.4,.4,1)";el.style.translate="0px 0px";move(g,g.x-dx,g.y-dy,450);await wait(600);g.a.classList.remove("grab");unsel(g);el.style.translate="";el.style.transition="";el._busy=0;return}}
 const ts=$$("[data-a].on,.rows button").filter(e=>vis(e)&&!e._busy);if(!ts.length){move(g,g.x+rnd(-60,60),scrollY+rnd(120,innerHeight-120));return}
 const el=ts[(Math.random()*ts.length)|0];el._busy=1;const p=pg(el);move(g,p.x+p.w*rnd(.15,.7),p.y+p.h*rnd(.3,.7),800);await wait(820);
 sel(g,el,el.dataset.a||"revisando");await wait(rnd(1100,1800));unsel(g);el._busy=0}

function nextFor(g){const vh=innerHeight;
 // pega o primeiro da fila que está na tela (ou o primeiro de todos)
 let el=queue.find(e=>!e._busy&&(()=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<vh})());
 return el||queue.find(e=>!e._busy)}
async function run(g,k){
 await wait(120+k*160);move(g,rnd(innerWidth*.1,innerWidth*.75),scrollY+rnd(innerHeight*.3,innerHeight*.7),900);await wait(700);
 for(;;){
  if(!on){await wait(400);continue}
  const el=nextFor(g);if(el){await build(g,el);continue}
  await wait(rnd(500,1500));if(document.hidden||md.open||!on)continue;
  // agente que ficou fora da tela volta para perto
  if(g.y<scrollY-40||g.y>scrollY+innerHeight+40)move(g,rnd(20,innerWidth-120),scrollY+rnd(120,innerHeight-120),900);
  await idle(g)}}
const setOn=v=>{on=v;document.documentElement.classList.toggle("agents-off",!v);tog.setAttribute("aria-pressed",v);tog.textContent="agentes: "+(v?"on":"off");$("#agN").textContent=v?agents.length:0;
 if(!v)queue.slice().forEach(built);try{localStorage.setItem("mvAgents",v?"on":"off")}catch{}};
tog.onclick=()=>setOn(!on);
setOn(on);
if(!RM)agents.forEach(run);

/* Faixa rolante: só começa a andar quando o texto e a fonte estão prontos,
   repete o suficiente para cobrir a tela e anda sempre na mesma velocidade. */
function faixa(run,html,vel){
 if(!run||!html||run.dataset.h===html)return;run.dataset.h=html;
 run.classList.remove('on');run.innerHTML=html;
 const go=()=>{const w=run.scrollWidth;if(!w)return;
  const n=Math.max(1,Math.ceil(innerWidth*1.25/w));
  run.innerHTML=html.repeat(n*2);run.style.setProperty('--dur',(w*n/vel).toFixed(2)+'s');
  void run.offsetWidth;run.classList.add('on')};
 (document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>requestAnimationFrame(go));
 if(!run._obs&&'IntersectionObserver'in window){run._obs=new IntersectionObserver(e=>run.classList.toggle('pausa',!e[0].isIntersecting));run._obs.observe(run)}
 if(!run._rs){let t;run._rs=1;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{const h=run.dataset.h;run.dataset.h='';faixa(run,h,vel)},300)})}
}
