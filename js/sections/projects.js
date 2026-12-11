/* ---------- Projects ---------- */
const ART={
 book:`<svg viewBox="0 0 60 60"><path d="M6 13q12-6 24 2 12-8 24-2v36q-12-6-24 2-12-8-24-2z" fill="#FFD6CC" stroke="#2A1A55" stroke-width="3"/><path d="M30 15v36" stroke="#2A1A55" stroke-width="3"/><circle cx="43" cy="26" r="4" fill="#FF7B33"/><circle cx="18" cy="26" r="4" fill="#58D9A8"/></svg>`,
 coins:`<svg viewBox="0 0 60 60"><rect x="8" y="33" width="11" height="19" rx="3" fill="#FF9EC4" stroke="#2A1A55" stroke-width="3"/><rect x="24" y="23" width="11" height="29" rx="3" fill="#FFE27A" stroke="#2A1A55" stroke-width="3"/><rect x="40" y="11" width="11" height="41" rx="3" fill="#58D9A8" stroke="#2A1A55" stroke-width="3"/></svg>`,
 pin:`<svg viewBox="0 0 60 60"><circle cx="26" cy="26" r="17" fill="#BDF2DC" stroke="#2A1A55" stroke-width="3"/><path d="M39 39l13 13" stroke="#2A1A55" stroke-width="5" stroke-linecap="round"/><path d="M26 34q-9-8-9-13a9 9 0 0118 0q0 5-9 13z" fill="#FF7B33" stroke="#2A1A55" stroke-width="2.5"/></svg>`,
 heart:`<svg viewBox="0 0 60 60"><path d="M30 52C8 37 6 26 8 19c3-11 17-12 22-2 5-10 19-9 22 2 2 7 0 18-22 33z" fill="#FF5C8A" stroke="#2A1A55" stroke-width="3"/><path d="M15 29h9l4-8 6 15 3-7h9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`};
const LAYOUT=[{l:0,t:6,w:460,h:360,r:-1.2},{l:500,t:0,w:330,h:300,r:1.3},{l:788,t:150,w:300,h:310,r:-1},{l:330,t:352,w:392,h:306,r:.9}];
const desk=$("#desk");let topZ=5;
P.projects.forEach((p,i)=>{const w=document.createElement("article");w.className="win";w.dataset.c="BrowserWindow";const L=LAYOUT[i];w.style.cssText=`left:${L.l/1040*100}%;top:${L.t}px;width:${L.w/1040*100}%;height:${L.h}px;rotate:${L.r}deg`;
 w.innerHTML=`<div class="winbar"><i></i><i></i><i></i><code>${esc(p.path)}</code></div><div class="winbody">${ART[p.art]}<h3>${esc(p.title)}</h3><p>${esc(p.sub)}</p><ul class="chips">${p.stack.slice(0,i?3:4).map(s=>`<li>${esc(s)}</li>`).join("")}</ul><button class="pill" data-p="${i}">${tr("open")}</button></div>`;
 desk.append(w);
 const bar=$(".winbar",w);
 bar.addEventListener("pointerdown",e=>{if(innerWidth<=900||document.body.classList.contains("dev"))return;e.preventDefault();bar.setPointerCapture(e.pointerId);w.style.zIndex=++topZ;const sx=e.clientX-w.offsetLeft,sy=e.clientY-w.offsetTop;
  const mv=m=>{w.style.left=Math.max(-20,Math.min(desk.clientWidth-w.offsetWidth+20,m.clientX-sx))+"px";w.style.top=Math.max(-10,Math.min(desk.clientHeight-w.offsetHeight+10,m.clientY-sy))+"px"};
  bar.addEventListener("pointermove",mv);bar.addEventListener("pointerup",()=>{bar.removeEventListener("pointermove",mv);blip(380)},{once:true})});
 w.addEventListener("pointerdown",()=>{w.style.zIndex=++topZ});
});
desk.addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;const p=P.projects[+b.dataset.p];
 $("#pdb").innerHTML=`<h3>${esc(p.title)}</h3><p class="period">${esc(p.period)}</p><p style="margin-top:8px">${esc(p.sub)}</p><h4>${tr("didThis")}</h4><ul class="b">${p.pts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h4>${tr("tech")}</h4><ul class="chips">${p.stack.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`;
 $("#pd").showModal();blip(520)});
