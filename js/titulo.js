/* Disco de Cifras — efeito do título
   As letras de "cifras" trocam de fonte e de maiúscula/minúscula,
   sempre na altura de uma minúscula. */
{
/* a palavra "cifras" do título troca de fonte e de maiúscula/minúscula, como o fundo */
const tw=document.getElementById('tw'),W='cifras';
const FT=["'Josefin Sans'","'Special Elite'","'Playfair Display'","'Bebas Neue'","'Cinzel'","'Courier Prime'","'Abril Fatface'","'Bungee'","'Gothic Joker'","Roboto"];
const pick=a=>a[Math.random()*a.length|0];
tw.innerHTML=[...W].map(c=>`<i>${c}</i>`).join('');
const ls=[...tw.children];
const CAPS=["'Bebas Neue'","'Bungee'","'Cinzel'","'Gothic Joker'"]; /* fontes sem minúscula de verdade */
const mix=e=>{const f=pick(FT),c=W[ls.indexOf(e)],up=Math.random()<.5;e.style.fontFamily=f+',sans-serif';e.textContent=up?c.toUpperCase():c;
/* maiúsculas encolhem para a altura de uma minúscula: todas as letras do mesmo tamanho */
e.style.fontSize=(up||CAPS.includes(f))?'.72em':''};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>ls.forEach(e=>{if(Math.random()<.2)mix(e)}),110);
}
