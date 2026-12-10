/* Disco de Cifras — abertura e fundo animado
   Monta uma grade de letras que se embaralham; a linha do meio forma
   CRIPTOGRAFIA, que vira o botão de entrada. Depois a grade segue
   cifrando atrás do site. */
{
/* abertura: letras embaralhando até formar CRIPTOGRAFIA; depois elas seguem cifrando no fundo */
const it=document.getElementById('intro'),gr=document.getElementById('grid'),go=document.getElementById('go');
const CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',WORD='CRIPTOGRAFIA';
const rnd=()=>CH[Math.random()*CH.length|0];
/* 9 fontes que se misturam no fundo */
const FONTS=["'Josefin Sans'","'Special Elite'","'Playfair Display'","'Bebas Neue'","'Cinzel'","'Courier Prime'","'Abril Fatface'","'Bungee'","'Gothic Joker'"];
const rf=()=>FONTS[Math.random()*FONTS.length|0]+',serif';
const swap=s=>{s.textContent=rnd();s.style.fontFamily=rf()};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let all=[],row=[],done=false,locked=0;const lockedSet=new Set();
function grid(){
const fs=Math.max(16,Math.min(32,innerWidth/26));it.style.setProperty('--fs',fs+'px');
const cw=fs*.78,lh=fs*1.15,vis=Math.floor(innerWidth/cw),cols=vis+2,rows=Math.ceil(innerHeight/lh)+1;
let h='';for(let r=0;r<rows;r++){h+='<div class="r">';for(let c=0;c<cols;c++)h+=`<span style="font-family:${rf()}">${rnd()}</span>`;h+='</div>'}
gr.innerHTML=h;all=[...gr.querySelectorAll('span')];
const mid=Math.max(0,Math.floor(innerHeight/lh/2)),st=Math.max(0,Math.floor((vis-WORD.length)/2));
row=[...gr.children[mid].children].slice(st,st+WORD.length);
}
grid();
document.body.style.overflow='hidden';
const lock=i=>{row[i].textContent=WORD[i];row[i].dataset.l=WORD[i];row[i].style.fontFamily="'Josefin Sans',sans-serif";row[i].className='k';lockedSet.add(row[i])};
function step(){
for(let n=0;n<all.length*.02;n++){const s=all[Math.random()*all.length|0];if(!lockedSet.has(s))swap(s)}
if(!done)row.forEach(s=>{if(!lockedSet.has(s))swap(s);});
}
let tick=reduce?null:setInterval(step,70);
function enter(){
if(done)return;done=true;
lockedSet.clear();row.forEach(s=>{s.className='';s.style.cursor='';s.style.transform='';s.onclick=null});
it.classList.add('bg');it.removeAttribute('role');it.removeAttribute('aria-label');it.setAttribute('aria-hidden','true');
document.body.classList.remove('intro');document.body.style.overflow='';
clearInterval(tick);tick=reduce?null:setInterval(step,110);
}
function showBtn(){
const a=row[0].getBoundingClientRect(),z=row[row.length-1].getBoundingClientRect(),p=8;
Object.assign(go.style,{left:a.left-p+'px',top:a.top-p/2+'px',width:z.right-a.left+2*p+'px',height:a.height+p+'px'});
go.tabIndex=0;go.classList.add('show');
row.forEach(s=>{s.style.cursor='pointer';s.onclick=enter});
}
go.addEventListener('click',enter);
document.getElementById('skip').addEventListener('click',enter);
if(reduce){row.forEach((_,i)=>lock(i));showBtn()}
else setTimeout(()=>{const t=setInterval(()=>{if(done){clearInterval(t);return}lock(locked++);if(locked>=WORD.length){clearInterval(t);setTimeout(showBtn,300)}},170)},900);
addEventListener('keydown',e=>{if(!done&&(e.key==='Escape'||e.key==='Enter'))enter()});
let rt=null;addEventListener('resize',()=>{if(!done)return;clearTimeout(rt);rt=setTimeout(grid,200)});
}
