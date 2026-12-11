/* ---------- Skill gacha ---------- */
const dome=$("#dome");
[[6,58],[33,62],[60,56],[17,34],[46,32],[70,30],[37,8]].forEach(([l,t],i)=>{const b=document.createElement("span");b.className="ball";b.style.cssText=`left:${l}%;top:${t}%;--c:${P.skills[i%P.skills.length].c};rotate:${i*53}deg`;dome.append(b)});
let order=[],opened=new Set;
function skillHTML(s){return `<ul class="chips">${s.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`}
function showPrize(s,quiet){lastPrize=s;const pz=$("#prize");if(!quiet){pz.classList.remove("pop");void pz.offsetWidth;pz.classList.add("pop")}pz.innerHTML=`<h3>${esc(s.name)}</h3>${skillHTML(s)}<p style="margin-top:13px;color:var(--soft);font-size:15px">${tr("opened")(opened.size,P.skills.length)}</p>`}
let spinning=false,turns=0;
function spin(){if(spinning)return;spinning=true;if(!order.length)order=P.skills.map((_,i)=>i).sort(()=>Math.random()-.5);const s=P.skills[order.pop()];opened.add(s.name);turns++;
 $("#crank").style.transform=`rotate(${turns*360}deg)`;dome.classList.remove("shake");void dome.offsetWidth;dome.classList.add("shake");
 const c=$("#cap");c.classList.remove("fall");void c.offsetWidth;c.style.setProperty("--c",s.c);c.classList.add("fall");blip(330);setTimeout(()=>blip(620),280);
 setTimeout(()=>{showPrize(s);blip(880);spinning=false;if(innerWidth<=900)$("#prize").scrollIntoView({block:"center",behavior:reduced?"auto":"smooth"})},reduced?0:640)}
$("#crank").onclick=$("#spin").onclick=spin;
$("#allskills").innerHTML=P.skills.map(s=>`<div><h3>${esc(s.name)}</h3>${skillHTML(s)}</div>`).join("");
$("#showall").onclick=e=>{const a=$("#allskills"),o=a.hidden;a.hidden=!o;e.currentTarget.setAttribute("aria-expanded",o);e.currentTarget.textContent=tr(o?"hideAll":"showAll")};
