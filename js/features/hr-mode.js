/* ---------- HR Mode ---------- */
function renderHR(){const H=tr("hr");$("#hrb").innerHTML=`<div class="head"><img src="${ASSETS.photo}" alt=""><div><h3 style="padding:0">${tr("fullName")}</h3><p class="period">${tr("nickLabel")} ${P.nick}, ${P.role}, ${H.grad}</p></div></div>
<div class="row"><b>${H.contact}</b><div>${P.contact.phone}<br><a href="${mailUrl()}" target="_blank" rel="noopener">${P.contact.email}</a><br><a href="${P.contact.line}" target="_blank" rel="noopener">LINE</a>, <a href="${P.contact.facebook}" target="_blank" rel="noopener">Facebook</a></div></div>
<div class="row"><b>${H.edu}</b><div>${H.degree}, ${P.education.school}<br>Web Development Track, GPAX 3.14</div></div>
<div class="row"><b>${H.skills}</b><div>${P.skills.slice(0,5).map(s=>`<p><span style="font-weight:400">${esc(s.name)}:</span> ${esc(s.items.join(", "))}</p>`).join("")}</div></div>
<div class="row"><b>${H.projects}</b><div>${P.projects.map(p=>`<p><span style="font-weight:400">${esc(p.title)}</span> ${esc(p.sub)} (${esc(p.period)})</p>`).join("")}</div></div>
<div class="row"><b>${H.certs}</b><div>${P.certificates.filter(c=>c.tier==="gold").map(c=>`<p>${esc(c.t)} (${c.lv} ${c.aw})</p>`).join("")}<p>${H.more(P.certificates.filter(c=>c.tier!=="gold").length)}</p></div></div>
<div class="row"><b>${H.lang}</b><div>${P.languages}</div></div>
<div class="row"><b>${H.ref}</b><div>${P.reference}<br>${H.refNote}</div></div>
<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:17px"><button class="pill hot" data-resume>${H.resume}</button><a class="pill" href="${mailUrl()}" target="_blank" rel="noopener">${H.mail}</a></div>`}
$("#hrbtn").onclick=()=>{$("#hrd").showModal();blip(520)};
document.addEventListener("click",e=>{if(e.target.closest("[data-close]"))e.target.closest("dialog").close();else if(e.target.matches("dialog"))e.target.close()});
