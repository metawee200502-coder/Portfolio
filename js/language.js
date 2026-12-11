/* ---------- Language and tabs ---------- */
function renderText(){const T=TEXT[lang];document.documentElement.lang=lang;document.title=T.title;
 Object.entries(T.static).forEach(([s,v])=>$$(s).forEach(e=>e.textContent=v));
 Object.entries(T.aria).forEach(([s,v])=>$$(s).forEach(e=>e.setAttribute("aria-label",v)));
 $$("#tabs a").forEach(a=>a.textContent=T.tabs[a.dataset.id]);if(curTab)$("#menulabel").textContent=T.tabs[curTab];
 const lb=$("#langbtn");lb.textContent=T.langBtn;lb.setAttribute("aria-label",T.langAria);
 $("#hname").textContent=`${P.nameTh} (${P.nick})`;$("#hrole").textContent=P.role;$("#hsub").textContent=P.about.join(" ");$("#ctname").textContent=P.nameTh;$("#ctnick").textContent=P.nick;$("#ctrole").textContent=T.candidate;$("#pic").alt=T.picAlt;
 $("#about").innerHTML=`<p>${esc(tr("seeking"))}</p>`;$("#eduname").textContent=P.education.school;
 $("#edulist").innerHTML=[...P.education.rows,[tr("langRow"),P.languages]].map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("");
 $$(".win").forEach((w,i)=>{$(".winbody p",w).textContent=P.projects[i].sub;$("[data-p]",w).textContent=T.open});
 if(lastPrize)showPrize(lastPrize,true);else $("#prize").innerHTML=`<h3>${T.capTitle}</h3><p style="margin-top:9px;color:var(--soft)">${T.capBody}</p>`;
 $("#showall").textContent=$("#allskills").hidden?T.showAll:T.hideAll;
 renderAlbum();renderContact();renderHR();
 $("#gradelink").textContent=T.transBtn;renderGrades();$$(".ftab").forEach(f=>f.textContent=T.tabs[f.dataset.id]);folders.forEach(x=>setFolder(x,x.classList.contains("open")));
 $("#stats").innerHTML=[["3.14","GPAX"],[P.projects.length,T.tabs.projects],[P.certificates.length,T.tabs.certificates]].map(([a,b])=>`<div class="stat"><div><b>${a}</b><span>${esc(b)}</span></div></div>`).join("");
 $("#tiles").innerHTML=["JS","PHP","Python","Swift","Dart","React","Next.js","Flutter","MySQL","Firebase","Figma","Git"].map(x=>`<span>${x}</span>`).join("");
 if(document.body.classList.contains("dev"))inspect(picked)}
$("#langbtn").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();blip(560);sweep(r.left+r.width/2,r.top+r.height/2,()=>{lang=lang==="th"?"en":"th";store.set("lang",lang);applyContent();renderText();if(!$("#out .me")){out.textContent="";print(tr("welcome"))}});say.classList.remove("on")};
