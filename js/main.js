const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const slug=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let cat="Todos",more=false;
const live=w=>w.url&&!/github\.com/.test(w.url);
const browser=w=>`<span class="win"><span class="bar"><i></i><i></i><i></i></span><img src="${esc(w.d)}" alt="${esc(w.title)} na tela do computador" loading="lazy" width="1200" height="750"></span>`;
const phone=w=>`<span class="phone"><img src="${esc(w.m)}" alt="${esc(w.title)} na tela do celular" loading="lazy" width="540" height="1169"></span>`;
const ART={
 agenda:'<rect x="70" y="40" width="180" height="130" rx="14"/><path d="M70 74h180M112 28v26M208 28v26"/><g class="f"><rect x="90" y="90" width="38" height="24" rx="6"/><rect x="141" y="90" width="38" height="58" rx="6" opacity=".55"/><rect x="192" y="124" width="38" height="24" rx="6"/></g>',
 loja:'<rect x="72" y="42" width="66" height="122" rx="14"/><path d="M96 54h18"/><rect x="158" y="56" width="92" height="40" rx="10"/><rect x="158" y="110" width="92" height="40" rx="10"/><g class="f"><circle cx="178" cy="76" r="8"/><circle cx="178" cy="130" r="8" opacity=".55"/><rect x="196" y="72" width="38" height="8" rx="4"/><rect x="196" y="126" width="26" height="8" rx="4" opacity=".55"/></g>',
 casa:'<path d="M88 98 160 40l72 58M104 88v78h112V88"/><path d="m134 128 19 19 36-40" stroke-width="9"/><g class="f"><circle cx="262" cy="52" r="6"/><circle cx="58" cy="142" r="9" opacity=".55"/><circle cx="256" cy="150" r="4"/></g>',
 voz:'<circle cx="160" cy="100" r="34"/><circle cx="160" cy="100" r="56" opacity=".5"/><path d="M58 86v28M76 70v60M244 70v60M262 86v28" stroke-width="7"/><g class="f"><circle cx="160" cy="100" r="14"/></g>',
 produtos:'<path d="M92 76h50v90H92zM100 76V56h34v20M178 96h50v70h-50zM186 96V80h34v16"/><g class="f"><rect x="102" y="106" width="30" height="30" rx="6"/><rect x="188" y="118" width="30" height="24" rx="6" opacity=".55"/></g><path d="M64 166h192"/>',
 cenas:'<rect x="44" y="70" width="44" height="64" rx="8" opacity=".35"/><rect x="86" y="62" width="52" height="80" rx="8" opacity=".65"/><rect x="128" y="48" width="64" height="108" rx="10"/><rect x="182" y="62" width="52" height="80" rx="8" opacity=".65"/><rect x="232" y="70" width="44" height="64" rx="8" opacity=".35"/><path class="f" d="m148 82 32 20-32 20z"/>'};
function cover(w){
  const src=w.d||w.img;
  if(src)return `<span class="cov"><img src="${esc(src)}" alt="" loading="lazy"${w.pos?` style="object-position:${esc(w.pos)}"`:""}></span>`;
  if(w.m)return `<span class="cov solo" style="--c:${w.c}">${phone(w)}</span>`;
  return `<span class="cov type" style="--c:${w.c}">${ART[w.art]?`<svg viewBox="0 0 320 200" aria-hidden="true">${ART[w.art]}</svg>`:`<b>${esc(w.title)}</b>`}</span>`}
function render(){
  const a=WORKS,cats=["Todos",...new Set(a.map(w=>w.g))];
  $("#fl").innerHTML=cats.map(c=>`<button type="button" aria-pressed="${c===cat}">${esc(c)}</button>`).join("");
  $$("#fl button").forEach(b=>b.onclick=()=>{cat=b.textContent;more=false;render();$$("#fl button").find(x=>x.textContent===cat).focus()});
  const fl=a.filter(w=>cat==="Todos"||w.g===cat),lim=more?fl.length:8;
  $("#more").hidden=fl.length<=8;$("#more").textContent=more?"Ver menos":`Ver mais ${fl.length-8} trabalhos`;
  $("#wk").innerHTML=fl.slice(0,lim).map(w=>`<button type="button" class="card" data-i="${a.indexOf(w)}">${cover(w)}<span class="t"><span class="meta">${esc(w.cat)}${w.status?` · ${esc(w.status)}`:""}</span><strong>${esc(w.title)}</strong><span class="ds">${esc(w.desc||"")}</span></span></button>`).join("");
  $("#cnt").textContent=a.length;
}
$("#cases").innerHTML=FEATURED.map(n=>{const i=WORKS.findIndex(w=>w.title===n),w=WORKS[i];return `<article class="case" style="--c:${w.c}">
<div class="stage">${browser(w)}${phone(w)}</div>
<div class="info"><p class="meta">${w.cat} · ${w.status}</p><h3>${w.title}</h3><p>${w.desc}</p><div class="cta"><button type="button" class="btn w" data-i="${i}">Ver detalhes</button>${live(w)?`<a class="btn o" href="${w.url}" target="_blank" rel="noopener">Abrir projeto</a>`:""}</div></div></article>`}).join("");
const W=WORKS.map((w,i)=>[w,i]).filter(x=>x[0].wip);
W.unshift(...["AEE Conecta","Fusão Prime"].map(n=>{const i=WORKS.findIndex(w=>w.title===n);return[{...WORKS[i],wip:n==="AEE Conecta"?"Testes e ajustes no sistema implantado na DRE Altamira.":"Novas arenas, novos heróis e a versão para Android."},i]}));
$("#cnt2").textContent=W.length;
$("#wip").innerHTML=W.map(([w,i])=>`<button type="button" data-i="${i}" style="--c:${w.c}"><span class="dot"></span><strong>${w.title.split(" · ").pop()}</strong><span class="st">${w.status}</span><span class="ds">${w.wip}</span></button>`).join("");
document.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)openP(+b.dataset.i)});
const md=$("#md");
function openP(i,keep){const w=WORKS[i];if(!w)return;
 const L=(t,r)=>r&&r.length?`<h4>${t}</h4><ul>${r.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
 let media;
 if(w.video)media=`<video src="${esc(w.video)}" poster="${esc(w.img||"")}" controls playsinline muted loop autoplay></video>`;
 else if(w.d||w.m)media=`<div class="gal" style="--c:${w.c}" tabindex="0" aria-label="Telas do projeto. Deslize para o lado.">${w.d?`<figure>${browser(w)}</figure>`:""}${w.m?`<figure class="fm">${phone(w)}</figure>`:""}</div>`;
 else media=cover(w);
 const gh=w.url&&!live(w);
 $("#mb").innerHTML=`${media}<div class="body"><p class="meta">${esc(w.cat)}${w.status?" · "+esc(w.status):""}</p><h3 id="mt">${esc(w.title)}</h3><p>${esc(w.desc||"")}</p>${w.p?`<h4>Problema que resolve</h4><p>${esc(w.p)}</p>`:""}${L("Funcionalidades",w.f)}${w.t?`<h4>Tecnologias</h4><p>${w.t.map(esc).join(", ")}</p>`:""}<div class="cta">${live(w)?`<a class="btn" href="${esc(w.url)}" target="_blank" rel="noopener">Abrir projeto</a>`:""}${gh?`<a class="btn" href="${esc(w.url)}" target="_blank" rel="noopener">Ver código no GitHub</a>`:""}<a class="btn o" href="https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent("Olá, Marx! Vi o projeto "+w.title+" no seu portfólio e quero conversar.")}" target="_blank" rel="noopener">Quero algo assim</a></div></div>`;
 if(!md.open){md.showModal();md.focus({preventScroll:true})}md.scrollTop=0;if(!keep)history.replaceState(null,"","#projeto-"+slug(w.title));}
md.addEventListener("close",()=>{$("#mb").innerHTML="";if(location.hash.startsWith("#projeto-"))history.replaceState(null,"",location.pathname+location.search)});
$("#mx").onclick=()=>md.close();md.addEventListener("click",e=>{if(e.target===md)md.close()});
function hp(){const m=location.hash.match(/^#projeto-(.+)$/);if(!m)return;const i=WORKS.findIndex(w=>slug(w.title)===m[1]);if(i>=0)openP(i,1)}
addEventListener("hashchange",hp);
$("#mq").innerHTML=Array(8).fill("<span>MV NEXUS</span><span>TECNOLOGIA</span><span>CÓDIGO</span><span>POSSIBILIDADES</span>").join("");
$$(".wa").forEach(a=>a.href="https://wa.me/"+PROFILE.whatsapp+"?text="+encodeURIComponent("Olá, Marx! Vi seu portfólio e quero conversar."));
$("#em").href="mailto:"+PROFILE.email;$("#mailtx").textContent=PROFILE.email;
$("#copy").onclick=async e=>{try{await navigator.clipboard.writeText(PROFILE.email);e.target.textContent="Copiado"}catch{e.target.textContent="Selecione o e-mail"}};
$("#yr").textContent=new Date().getFullYear();
/* fundo de partículas com a logo */
function initGL(){try{
if(matchMedia("(prefers-reduced-motion:reduce)").matches||!window.THREE)return false;
const mob=matchMedia("(pointer:coarse)").matches||innerWidth<760,N=mob?128:512,F=THREE.FloatType,cv=document.createElement("canvas");
$("#bgv").appendChild(cv);const R=new THREE.WebGLRenderer({canvas:cv,antialias:false});
if(!R.capabilities.isWebGL2||!R.extensions.has("EXT_color_buffer_float")){cv.remove();return false}
R.setPixelRatio(Math.min(devicePixelRatio,mob?1.5:2));R.setClearColor(0x05030d,1);
const cam=new THREE.PerspectiveCamera(30,1,.1,100),base=new THREE.Vector3(0,0,6),tg=base.clone(),grp=new THREE.Group(),sc=new THREE.Scene();cam.position.copy(base);sc.add(grp);
const c2=document.createElement("canvas");c2.width=640;c2.height=400;const x=c2.getContext("2d");
x.fillStyle="#fff";x.textAlign="center";x.textBaseline="middle";x.font="900 300px system-ui,Arial,sans-serif";x.fillText("MV",320,150);x.font="700 60px system-ui,Arial,sans-serif";x.fillText("N  E  X  U  S",320,340);
const d=x.getImageData(0,0,640,400).data,pp=[];for(let i=3;i<d.length;i+=4)if(d[i]>128){const k=(i-3)/4;pp.push(k%640,(k/640)|0)}
const n=N*N,tar=new Float32Array(n*4),ini=new Float32Array(n*4),rn=new Float32Array(n),ref=new Float32Array(n*2),r=Math.random;
for(let i=0;i<n;i++){let X,Y;
if(r()<.14){const a=r()*6.283,q=r()<.5?1:1.03,ex=Math.cos(a)*1.05*q,ey=Math.sin(a)*.3*q,ca=.98,sa=-.2;X=ex*ca-ey*sa;Y=ex*sa+ey*ca+.1}
else{const j=((r()*pp.length/2)|0)*2;X=(pp[j]-320)/320*.95;Y=-(pp[j+1]-200)/320*.95}
tar.set([X,Y,(r()-.5)*.12,1],i*4);ini.set([(r()-.5)*3,(r()-.5)*3,(r()-.5)*3,1],i*4);rn[i]=r();ref[i*2]=(i%N+.5)/N;ref[i*2+1]=((i/N|0)+.5)/N}
const tx=a=>{const t=new THREE.DataTexture(a,N,N,THREE.RGBAFormat,F);t.needsUpdate=true;return t},tTar=tx(tar),tIni=tx(ini);
const mk=s=>new THREE.WebGLRenderTarget(s,s,{type:F,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false});
const P=[mk(N),mk(N)],FS=mob?128:256,Fl=[mk(FS),mk(FS)];let pi=0,fi=0,first=true;
const vs="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,1.);}",oc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qs=new THREE.Scene(),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));qs.add(quad);
const simM=new THREE.ShaderMaterial({vertexShader:vs,uniforms:{tPos:{value:null},tTar:{value:tTar},tFlow:{value:null},time:{value:0},HZ:{value:1},uK:{value:1},uM:{value:new THREE.Matrix4()}},fragmentShader:`uniform sampler2D tPos,tTar,tFlow;uniform float time,HZ,uK;uniform mat4 uM;varying vec2 vUv;
void main(){vec3 p=texture2D(tPos,vUv).xyz,t=texture2D(tTar,vUv).xyz;
vec3 c=vec3(sin(p.y*3.+time*.5)+cos(p.z*2.7),sin(p.z*3.1+time*.4)+cos(p.x*2.3),sin(p.x*2.9+time*.6)+cos(p.y*2.1));
p+=c*.0006*HZ;p+=(t-p)*.025*HZ;
vec4 q=uM*vec4(p,1.);vec2 uv=q.xy/q.w*.5+.5;vec2 f=texture2D(tFlow,uv).xy;
p.xy+=f*.05*uK*HZ;gl_FragColor=vec4(p,1.);}`});
const splM=new THREE.ShaderMaterial({vertexShader:vs,uniforms:{tPrev:{value:null},uP:{value:new THREE.Vector2()},uV:{value:new THREE.Vector2()},uA:{value:1}},fragmentShader:`uniform sampler2D tPrev;uniform vec2 uP,uV;uniform float uA;varying vec2 vUv;
void main(){vec2 d=vUv-uP;d.x*=uA;float g=exp(-dot(d,d)/.012);vec2 v=texture2D(tPrev,vUv).xy*.95+uV*g;gl_FragColor=vec4(v,0.,1.);}`});
const pass=(m,t)=>{quad.material=m;R.setRenderTarget(t);R.render(qs,oc)};
const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute("ref",new THREE.BufferAttribute(ref,2));g.setAttribute("rnd",new THREE.BufferAttribute(rn,1));
const ptM=new THREE.ShaderMaterial({blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,uniforms:{tPos:{value:null},time:{value:0},uS:{value:(mob?3:1.7)*R.getPixelRatio()},uA:{value:mob?.6:.22}},
vertexShader:`uniform sampler2D tPos;uniform float uS;attribute vec2 ref;attribute float rnd;varying float vR;
void main(){vec3 p=texture2D(tPos,ref).xyz;vec4 mv=modelViewMatrix*vec4(p,1.);vR=rnd;gl_Position=projectionMatrix*mv;gl_PointSize=uS*(.6+rnd*.8)*(6./-mv.z);}`,
fragmentShader:`uniform float time,uA;varying float vR;
void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=smoothstep(.5,0.,d);vec3 c=mix(vec3(.5,.35,1.),vec3(.9,.82,1.),pow(vR,3.));float sp=.65+.35*sin(time*3.+vR*40.);gl_FragColor=vec4(c,a*sp*uA);}`});
const pts=new THREE.Points(g,ptM);pts.frustumCulled=false;grp.add(pts);
const rs=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const s=Math.min(3.2*cam.aspect*.78/1.9,3.2*(h>w?.36:.29)/1.19);grp.scale.setScalar(s);grp.position.y=h>w?.62:.46;simM.uniforms.uK.value=1/s;splM.uniforms.uA.value=cam.aspect};
rs();addEventListener("resize",rs);
let mx=innerWidth/2,my=innerHeight/2,ox=mx,oy=my,last=performance.now(),time=0;
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY},{passive:true});addEventListener("touchmove",e=>{const t=e.touches[0];mx=t.clientX;my=t.clientY},{passive:true});
const cl=v=>Math.max(-1,Math.min(1,v));
(function L(){requestAnimationFrame(L);if(document.hidden||scrollY>innerHeight*1.6)return;
const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;time+=dt;
tg.set(-(mx/innerWidth*2-1)*.6,(my/innerHeight*2-1)*.6,6);cam.position.lerp(tg,.05);cam.lookAt(0,0,0);grp.rotation.y=Math.sin(time*.3)*.12;cam.updateMatrixWorld();grp.updateMatrixWorld();
const su=splM.uniforms;su.tPrev.value=Fl[fi].texture;su.uP.value.set(mx/innerWidth,1-my/innerHeight);su.uV.value.set(cl((mx-ox)*.02),cl(-(my-oy)*.02));ox=mx;oy=my;fi^=1;pass(splM,Fl[fi]);
const u=simM.uniforms;u.tPos.value=first?tIni:P[pi].texture;first=false;u.tFlow.value=Fl[fi].texture;u.time.value=time;u.HZ.value=dt*60;u.uM.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(grp.matrixWorld);pi^=1;pass(simM,P[pi]);
ptM.uniforms.tPos.value=P[pi].texture;ptM.uniforms.time.value=time;R.setRenderTarget(null);R.render(sc,cam)})();
return true}catch(e){const c=document.querySelector("#bgv canvas");if(c)c.remove();return false}}
window.GLOK=initGL();
if(!window.GLOK){$("#bgv").classList.add("still");$("#bgv").style.backgroundImage="url("+POSTER+")"}
const mq=$("#mq"),bg=$("#bgv");
function sc(){const d=mq.parentNode.getBoundingClientRect();mq.style.transform=`translateX(${(d.top-innerHeight)*.4}px)`;bg.style.opacity=Math.max(0,1-scrollY/(innerHeight*.9))}
addEventListener("scroll",sc,{passive:true});sc();
$("#more").onclick=()=>{more=!more;render();if(!more)$("#trabalhos").scrollIntoView()};
render();hp();
