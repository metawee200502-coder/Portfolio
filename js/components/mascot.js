/* ---------- น้องบั๊ก (มาสคอต) ---------- */
const BUG=(tiny)=>`<svg viewBox="0 0 120 120" aria-hidden="true">
${tiny?"":`<g stroke="#2A1A55" stroke-width="5" stroke-linecap="round" fill="none"><path class="leg" d="M30 62l-14-8"/><path class="leg" d="M26 80l-16 2"/><path class="leg" d="M34 97l-13 11"/><path class="leg" d="M90 62l14-8"/><path class="leg" d="M94 80l16 2"/><path class="leg" d="M86 97l13 11"/><path d="M50 22Q44 6 32 8M70 22q6-16 18-14"/></g><circle cx="31" cy="8" r="5" fill="#FF7B33"/><circle cx="89" cy="8" r="5" fill="#FF7B33"/>`}
<ellipse cx="60" cy="74" rx="39" ry="38" fill="#FF5C8A" stroke="#2A1A55" stroke-width="4.5"/>
<path d="M60 40v71" stroke="#2A1A55" stroke-width="4"/>
<circle cx="39" cy="73" r="6.5" fill="#2A1A55"/><circle cx="81" cy="73" r="6.5" fill="#2A1A55"/><circle cx="44" cy="94" r="4.5" fill="#2A1A55"/><circle cx="76" cy="94" r="4.5" fill="#2A1A55"/>
<circle cx="60" cy="38" r="25" fill="#2A1A55"/>
${tiny?`<circle cx="50" cy="36" r="6" fill="#fff"/><circle cx="70" cy="36" r="6" fill="#fff"/>`:`<circle cx="49" cy="36" r="9.5" fill="#fff"/><circle cx="71" cy="36" r="9.5" fill="#fff"/>
<circle class="pupil" cx="49" cy="36" r="4.3" fill="#2A1A55"/><circle class="pupil" cx="71" cy="36" r="4.3" fill="#2A1A55"/>
<g fill="none" stroke="#FFD6E8" stroke-width="3"><path d="M43 24h12l6 6v12l-6 6H43l-6-6V30z"/><path d="M65 24h12l6 6v12l-6 6H65l-6-6V30z"/></g>
<path d="M54 53q6 5 12 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`}
</svg>`;
$$("[data-bug]").forEach(e=>e.innerHTML=BUG(false));
$$("[data-hb]").forEach(e=>{e.innerHTML=BUG(true);e.setAttribute("aria-label","จับบั๊กที่ซ่อนอยู่")});
$("[data-tiny]").innerHTML=BUG(true);

/* ---------- Mascot voice and walking ---------- */
const say=$("#say"),walker=$("#walker");let sayT;
function speak(t,ms=3200){say.textContent=t;say.classList.add("on");placeSay();clearTimeout(sayT);sayT=setTimeout(()=>say.classList.remove("on"),ms)}
let bugX=0;
function placeSay(){const w=say.offsetWidth,x=Math.max(10,Math.min(innerWidth-w-76,bugX-w/2+22));say.style.left=x+"px"}
let lastY=scrollY,walkT;
function onScroll(){
  const max=document.documentElement.scrollHeight-innerHeight,p=max>0?Math.min(1,scrollY/max):0;
  bugX=p*(innerWidth-122)+8;walker.style.transform=`translateX(${bugX}px)`;placeSay();
  walker.classList.toggle("left",scrollY<lastY);walker.classList.add("walking");lastY=scrollY;
  clearTimeout(walkT);walkT=setTimeout(()=>walker.classList.remove("walking"),160);
}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll);
const lines=()=>tr("lines");
const seen=new Set;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.target.classList.contains("open")&&!seen.has(e.target.id)&&lines()[e.target.id]){seen.add(e.target.id);speak(lines()[e.target.id])}}),{threshold:.22});
$$("main section").forEach(s=>io.observe(s));
addEventListener("pointermove",e=>{$$(".pupil").forEach(p=>{const r=p.ownerSVGElement.getBoundingClientRect();const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.3),l=Math.hypot(dx,dy)||1;p.style.transform=`translate(${dx/l*3.4}px,${dy/l*3.4}px)`})},{passive:true});
