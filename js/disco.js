/* Disco de Cifras — o disco e o painel de mensagens
   Desenha o disco em SVG, controla o giro (arrastar, botões e teclado),
   cifra/decifra o texto e gera os desafios com contas de 1 a 25. */
{
const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ',N=26,S=360/N,C=200,NS='http://www.w3.org/2000/svg';
const svg=document.getElementById('svg');
let rot=0,nums=false,dec=false,hi=-1;
const P=(r,a)=>[C+r*Math.sin(a*Math.PI/180),C-r*Math.cos(a*Math.PI/180)];
const sector=(r1,r2,a)=>{const[a1,b1]=P(r2,a-S/2),[a2,b2]=P(r2,a+S/2),[a3,b3]=P(r1,a+S/2),[a4,b4]=P(r1,a-S/2);return`M${a1} ${b1}A${r2} ${r2} 0 0 1 ${a2} ${b2}L${a3} ${b3}A${r1} ${r1} 0 0 0 ${a4} ${b4}Z`};
const ring=(r1,r2,cls)=>{let s='';for(let i=0;i<N;i++){const a=i*S+S/2,[x1,y1]=P(r1,a),[x2,y2]=P(r2,a);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`}return s};
const txt=(r,i,t,cls,sz)=>{const a=i*S,[x,y]=P(r,a);return`<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" class="${cls}" data-i="${i}" font-size="${sz}">${t}</text>`};
function build(){
let o=`<defs>
<radialGradient id="w1" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f1dcb4"/><stop offset="1" stop-color="#dcbb85"/></radialGradient>
<radialGradient id="w2" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#d9a271"/><stop offset="1" stop-color="#b97d4f"/></radialGradient>
<radialGradient id="w3" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e2b07c"/><stop offset="1" stop-color="#c08452"/></radialGradient>
<clipPath id="outc"><circle cx="200" cy="200" r="197"/></clipPath>
<radialGradient id="sh3" cx=".5" cy=".5" r=".5"><stop offset=".85" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#5a5432" stop-opacity=".25"/></radialGradient>
<clipPath id="ringc"><circle cx="200" cy="200" r="158"/></clipPath>
<radialGradient id="sh2" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#fff" stop-opacity=".14"/><stop offset=".9" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#2f2c14" stop-opacity=".3"/></radialGradient>
<clipPath id="hub"><circle cx="200" cy="200" r="106"/></clipPath>
<radialGradient id="sh" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2f2c14" stop-opacity=".35"/></radialGradient>
</defs>
<style>.ln{stroke:#a87a4a;stroke-width:1}.ln2{stroke:#4a4626;stroke-width:1;opacity:.7}
text{font-family:"Special Elite","Courier New",monospace;font-weight:600;text-anchor:middle;dominant-baseline:central;user-select:none;-webkit-user-select:none}
.ol{fill:#4e4724;font-family:"Gothic Joker",serif;font-weight:400}.il{fill:#2e2b14;font-family:"Gothic Joker",serif;font-weight:400}</style>
<image href="assets/img/carvalho.jpg" x="3" y="3" width="394" height="394" preserveAspectRatio="xMidYMid slice" clip-path="url(#outc)"/>
<circle cx="200" cy="200" r="197" fill="url(#sh3)" stroke="#a87a4a" stroke-width="2"/>
<circle cx="200" cy="200" r="160" fill="none" stroke="#a87a4a" stroke-width="1.5"/>
<path id="hl" fill="#588157" opacity="0" d=""/>
${ring(160,197,'ln')}`;
for(let i=0;i<N;i++)o+=txt(178.5,i,L[i],'ol',31);
o+=`<g id="rot"><image href="assets/img/nogueira.jpg" x="42" y="42" width="316" height="316" preserveAspectRatio="xMidYMid slice" clip-path="url(#ringc)" transform="rotate(90 200 200)"/>
<circle cx="200" cy="200" r="158" fill="url(#sh2)" stroke="#5a5330" stroke-width="2"/>
<path id="hl2" fill="#588157" opacity="0" d=""/>
<circle cx="200" cy="200" r="118" fill="none" stroke="#4a4626" stroke-width="1.5"/>${ring(118,158,'ln2')}<g id="inner"></g>
<image href="assets/img/nogueira.jpg" x="94" y="94" width="212" height="212" preserveAspectRatio="xMidYMid slice" clip-path="url(#hub)"/>
<circle cx="200" cy="200" r="106" fill="url(#sh)" stroke="#9b6a40" stroke-width="2"/>
<g fill="none" stroke="#3c391c" stroke-width="7" stroke-linecap="round" opacity=".75">
<circle cx="200" cy="200" r="64"/><path d="M200 136V264M136 200H264"/><path d="M160 109L172 137M240 109L228 137M160 291L172 263M240 291L228 263"/></g>
<circle cx="200" cy="200" r="15" fill="#3c391c"/><circle cx="196" cy="196" r="5" fill="#a39a62"/></g>`;
svg.innerHTML=o;drawInner();
svg.querySelectorAll('.ol').forEach(t=>t.addEventListener('click',e=>{e.stopPropagation();hi=+t.dataset.i;mark()}));
}
function drawInner(){
let s='';for(let j=0;j<N;j++)s+=txt(138,j,nums?j:L[j],'il',nums?23:27);
document.getElementById('inner').innerHTML=s;mark();
}
const off=()=>((Math.round(rot/S)%N)+N)%N;
const under=i=>((i-off())%N+N)%N;   // índice do anel de dentro sob a letra de fora i
const sym=j=>nums?String(j):L[j];
function mark(){
svg.querySelectorAll('.on').forEach(e=>e.classList.remove('on'));
const h=document.getElementById('hl'),h2=document.getElementById('hl2');
if(hi<0){h.setAttribute('opacity',0);h2.setAttribute('opacity',0);}
else{h.setAttribute('d',sector(160,197,hi*S));h.setAttribute('opacity',1);
const j=under(hi);h2.setAttribute('d',sector(118,158,j*S));h2.setAttribute('opacity',1);
svg.querySelector(`.ol[data-i="${hi}"]`).classList.add('on');svg.querySelector(`.il[data-i="${j}"]`).classList.add('on');}
const a=hi<0?0:hi;
const n=under(0),sh=document.getElementById('shift');
document.getElementById('key').innerHTML=dec?`${sym(under(a))} → <b>${L[a]}</b>`:`${L[a]} → <b>${sym(under(a))}</b>`;
sh.textContent='+'+n;sh.setAttribute('aria-label',`Chave: mais ${n}`);
}
const g=()=>document.getElementById('rot');
function setRot(r,anim){const e=g();e.classList.toggle('anim',!!anim);rot=r;e.style.transform=`rotate(${rot}deg)`;mark();run()}
const snap=()=>setRot(Math.round(rot/S)*S,true);

/* girar arrastando */
let drag=null;
const ang=e=>{const b=svg.getBoundingClientRect();return Math.atan2(e.clientX-(b.left+b.width/2),-(e.clientY-(b.top+b.height/2)))*180/Math.PI};
svg.addEventListener('pointerdown',e=>{svg.classList.add('mouse');if(!e.target.closest('#rot'))return;drag={a:ang(e),r:rot};svg.setPointerCapture(e.pointerId);g().classList.add('drag');e.preventDefault()});
svg.addEventListener('pointermove',e=>{if(!drag)return;let d=ang(e)-drag.a;if(d>180)d-=360;if(d<-180)d+=360;drag.a+=d;drag.r+=d;setRot(drag.r)});
const end=()=>{if(!drag)return;drag=null;g().classList.remove('drag');snap()};
svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
svg.addEventListener('keydown',e=>{svg.classList.remove('mouse');if(e.key==='ArrowRight'||e.key==='ArrowDown'){setRot(rot+S,true);e.preventDefault()}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){setRot(rot-S,true);e.preventDefault()}});
document.getElementById('left').onclick=()=>setRot(rot-S,true);
document.getElementById('right').onclick=()=>setRot(rot+S,true);
document.getElementById('zero').onclick=()=>{hi=-1;setRot(0,true)};
const mN=document.getElementById('mNum'),mL=document.getElementById('mLet');
function setSym(n){nums=n;mN.setAttribute('aria-pressed',n);mL.setAttribute('aria-pressed',!n);drawInner();run()}
const sk=document.getElementById('showK');
sk.onclick=()=>{const on=sk.getAttribute('aria-pressed')!=='true';sk.setAttribute('aria-pressed',on);sk.textContent=on?'Mostrar chave':'Chave escondida';document.getElementById('shift').hidden=!on};
mN.onclick=()=>setSym(true);mL.onclick=()=>setSym(false);

/* cifrar e decifrar */
const inp=document.getElementById('inp'),out=document.getElementById('out');
const clean=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase();
function enc(s){let r='',prevNum=false;for(const c of clean(s)){const i=L.indexOf(c);
if(i>=0){if(nums){if(prevNum)r+='-';r+=under(i);prevNum=true}else r+=L[under(i)]}else{r+=c;prevNum=false}}return r}
const back=j=>L[(j+off())%N];
function decode(s){s=clean(s);
if(nums)return s.replace(/\d+(\s*-\s*\d+)*/g,m=>m.split('-').map(n=>{n=+n.trim();return n>=0&&n<N?back(n):'?'}).join(''));
return[...s].map(c=>{const j=L.indexOf(c);return j>=0?back(j):c}).join('')}
function run(){
const v=inp.value;out.textContent=v.trim()?(dec?decode(v):enc(v)):'';
if(chalMsg){const h=document.getElementById('hint');h.textContent=(dec&&out.textContent===chalMsg)?`Muito bem! Você decifrou: ${chalMsg}`:chalTxt}
const last=[...clean(v)].reverse().find(c=>L.includes(c));
if(!dec&&last&&document.activeElement===inp){hi=L.indexOf(last);mark()}
}
inp.addEventListener('input',run);
const tE=document.getElementById('tEnc'),tD=document.getElementById('tDec');
const store=['',''];
function setMode(d){if(d!==dec){store[dec?1:0]=inp.value;inp.value=store[d?1:0]}dec=d;mark();document.getElementById('hint').hidden=!d;tE.setAttribute('aria-pressed',!d);tD.setAttribute('aria-pressed',d);
document.getElementById('inpL').textContent=d?'Cole a mensagem cifrada':'Escreva sua mensagem';
document.getElementById('outL').textContent=d?'Mensagem revelada':'Mensagem cifrada';run()}
tE.onclick=()=>setMode(false);
tD.onclick=()=>setMode(true);
document.getElementById('copy').onclick=async()=>{const m=document.getElementById('copied');
try{await navigator.clipboard.writeText(out.textContent);m.textContent='Copiado!'}catch(e){m.textContent='Selecione e copie à mão.'}
setTimeout(()=>m.textContent='',2000)};

/* desafios */
const msgs=['A ESCOLA E DIVERTIDA','O TESOURO ESTA NA BIBLIOTECA','HOJE TEM RECREIO MAIS CEDO','VOCE E UM ESPIAO','O GATO COMEU O BOLO','LER E UMA AVENTURA','AMIGOS GUARDAM SEGREDOS','A CHAVE ESTA DEBAIXO DO VASO'];
let lastMsg=-1,chalMsg='',chalTxt='';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function conta(k){ /* uma conta de resultado k (1 a 25) */
const ops=['+','−','÷'];const pares=[];for(let d=2;d<=k/2;d++)if(k%d===0&&k/d>1)pares.push(d);
if(pares.length)ops.push('×');if(k<2)ops.splice(0,1);
const op=ops[ri(0,ops.length-1)];
if(op==='+'){const a=ri(1,k-1);return `${a} + ${k-a}`}
if(op==='−'){const b=ri(1,10);return `${k+b} − ${b}`}
if(op==='×'){const d=pares[ri(0,pares.length-1)];return `${d} × ${k/d}`}
const d=ri(2,4);return `${k*d} ÷ ${d}`;
}
document.getElementById('chal').onclick=()=>{
let m;do{m=Math.floor(Math.random()*msgs.length)}while(m===lastMsg&&msgs.length>1);lastMsg=m;
const k=1+Math.floor(Math.random()*25),save=rot;
rot=-k*S;const code=enc(msgs[m]);const pair=sym(under(0));rot=save;
setMode(true);inp.value=code;
chalMsg=msgs[m];chalTxt=`Desafio! A chave é o resultado desta conta: ${conta(k)}. Gire o anel até a chave mostrar esse número e a mensagem se revela sozinha.`;
document.getElementById('hint').textContent=chalTxt;
hi=0;setRot(0,true);
};
build();setRot(0);
}
