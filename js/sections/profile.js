/* ---------- Profile card ---------- */
$("#pic").src=ASSETS.photo;$("#ctname").textContent=P.nameTh;$("#ctrole").textContent=`${P.role} candidate`;
$("#about").innerHTML=P.about.map(p=>`<p>${esc(p)}</p>`).join("");
$("#eduname").textContent=P.education.school;
$("#edulist").innerHTML=P.education.rows.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("");
const jsonText=JSON.stringify({name:P.nameEn,nickname:P.nick,role:P.role,student:"IT, SUT",gpax:3.14,stack:["React","Next.js","PHP","MySQL","Flutter"],lookingFor:"Web Developer",bugsWelcome:true},null,2);
const card=$("#card"),lan=$("#lanyard"),prof=$("#profile");
const S={x:0,y:0,vx:0,vy:0,spin:0,vs:0,target:0,free:false,tx:0,ty:0,ctx:0,cty:0,drag:false,turn:0,raf:0,last:0,acc:0};
let typed=false;
function typeJson(){if(typed)return;typed=true;const el=$("#json");if(reduced){el.textContent=jsonText;return}let i=0;const iv=setInterval(()=>{i+=2;el.textContent=jsonText.slice(0,i);if(i>=jsonText.length)clearInterval(iv)},14)}
function drawCard(){const a=Math.max(-26,Math.min(26,-S.x*.05-S.vx*.45));card.style.transform=`translate3d(${S.x}px,${S.y}px,0) rotateZ(${a}deg) rotateX(${S.ctx}deg) rotateY(${S.spin+S.cty}deg)`;
 const L=Math.min(116,Math.max(64,innerWidth*.1))+(parseFloat(getComputedStyle(lan).paddingTop)||60)+4;lan.style.setProperty("--sa",-Math.atan2(S.x,L+S.y)+"rad");lan.style.setProperty("--sl",Math.hypot(S.x,L+S.y)/L);card.style.setProperty("--sheen",S.x*.4+S.spin*.2+"deg");card.classList.toggle("showback",Math.cos((S.spin+S.cty)*Math.PI/180)<0)}
function physics(){
 if(!S.drag){S.vx+=-S.x*.02;S.vx*=.968;S.vy+=-S.y*.055;S.vy*=.9;S.x+=S.vx;S.y+=S.vy;if(S.y<-95){S.y=-95;S.vy*=-.4}}
 if(S.free){S.spin+=S.vs;S.turn+=Math.abs(S.vs);S.vs*=.978;if(Math.abs(S.vs)<5){S.free=false;S.target=Math.round(S.spin/180)*180;if(S.turn>=540)speak(tr("dizzy"));S.turn=0}}
 else{S.vs+=(S.target-S.spin)*.07;S.vs*=.8;S.spin+=S.vs}
 S.ctx+=(S.tx-S.ctx)*.14;S.cty+=(S.ty-S.cty)*.14}
function frame(t){S.acc+=Math.min(50,t-(S.last||t));S.last=t;while(S.acc>=16.7){physics();S.acc-=16.7}
 if(Math.abs(Math.round(S.spin/180))%2===1)typeJson();drawCard();
 const busy=S.drag||S.free||Math.abs(S.x)+Math.abs(S.y)+Math.abs(S.vx)+Math.abs(S.vy)>.25||Math.abs(S.target-S.spin)+Math.abs(S.vs)>.2||Math.abs(S.tx-S.ctx)+Math.abs(S.ty-S.cty)>.05;
 if(busy)S.raf=requestAnimationFrame(frame);else{S.raf=0;S.last=0;prof.classList.remove("lift")}}
function kick(){if(!S.raf)S.raf=requestAnimationFrame(frame)}
function flipCard(){S.free=false;S.target=Math.round(S.spin/180)*180+180;blip(440);if(reduced){S.spin=S.target;S.vs=0;if(Math.abs(S.spin/180)%2===1)typeJson();drawCard();return}kick()}
function nudge(v){if(reduced)return;S.vx+=v;prof.classList.add("lift");blip(300);kick()}
$("#flip").onclick=flipCard;
$("#swing").onclick=()=>nudge(S.x>0?-17:17);
card.tabIndex=0;card.setAttribute("role","button");
card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flipCard()}else if(e.key==="ArrowLeft"){e.preventDefault();nudge(-14)}else if(e.key==="ArrowUp"){e.preventDefault();S.vy-=12;prof.classList.add("lift");kick()}else if(e.key==="ArrowDown"){e.preventDefault();S.vy+=16;prof.classList.add("lift");kick()}else if(e.key==="ArrowRight"){e.preventDefault();nudge(14)}});
let dragStart=null;
card.addEventListener("pointerdown",e=>{if(document.body.classList.contains("dev"))return;if(reduced){dragStart={t:performance.now(),px:e.clientX,py:e.clientY,moved:0};return}card.setPointerCapture(e.pointerId);S.drag=true;S.free=false;S.vx=S.vy=0;prof.classList.add("lift");dragStart={t:performance.now(),px:e.clientX,py:e.clientY,ox:S.x,oy:S.y,moved:0,lx:S.x};kick()});
card.addEventListener("pointermove",e=>{if(!dragStart||!S.drag)return;const dx=e.clientX-dragStart.px,dy=e.clientY-dragStart.py;dragStart.moved=Math.max(dragStart.moved,Math.hypot(dx,dy));const lim=innerWidth*.42;S.x=Math.max(-lim,Math.min(lim,dragStart.ox+dx*.9));const py=S.y;S.y=Math.max(-80,Math.min(320,dragStart.oy+dy*.9));S.vy=S.vy*.6+(S.y-py)*.4;S.vx=S.vx*.6+(S.x-dragStart.lx)*.4;dragStart.lx=S.x});
function endDrag(cancelled){if(!dragStart)return;const d=dragStart;dragStart=null;const quick=d.moved<7&&performance.now()-d.t<320;if(reduced){if(quick&&!cancelled)flipCard();return}S.drag=false;if(quick&&!cancelled){flipCard();return}if(Math.abs(S.vx)>5){S.free=true;S.turn=0;S.vs=Math.max(-40,Math.min(40,S.vx*2.4));blip(620)}kick()}
card.addEventListener("pointerup",()=>endDrag(false));
card.addEventListener("pointercancel",()=>endDrag(true));
if(!reduced&&matchMedia("(hover:hover)").matches){lan.addEventListener("pointermove",e=>{if(S.drag)return;const r=card.getBoundingClientRect();S.ty=((e.clientX-r.left)/r.width-.5)*18;S.tx=-((e.clientY-r.top)/r.height-.5)*12;kick()});lan.addEventListener("pointerleave",()=>{S.tx=S.ty=0;kick()})}
if(!reduced)addEventListener("deviceorientation",e=>{if(e.gamma==null||matchMedia("(hover:hover)").matches)return;S.ty=Math.max(-14,Math.min(14,e.gamma/3));kick()});
