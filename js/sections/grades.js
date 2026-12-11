/* ---------- Grades ---------- */
function renderGrades(){const T=TEXT[lang],last=GRADES.at(-1),tot=GRADES.reduce((a,g)=>a+g.cr,0);
 $("#grades h2").textContent=T.gh[0];$("#grades .lead").textContent=T.gh[1];
 $("#gsum").innerHTML=`<div><b>${last.gpax.toFixed(2)}</b><span>GPAX</span></div><div><b>${tot}</b><span>${T.gcredits}</span></div>`;
 const cl=g=>({A:"a","B+":"b",B:"b","C+":"c",C:"c","D+":"d"}[g]||"");
 $("#gterms").innerHTML=GRADES.map(g=>`<article class="gterm"><h3>${T.gterm(g.t,g.y)}<span>GPA ${g.gpa.toFixed(2)} · GPAX ${g.gpax.toFixed(2)}</span></h3><table><thead><tr><th scope="col">${T.gcols[0]}</th><th scope="col">${T.gcols[1]}</th><th scope="col">${T.gcols[2]}</th></tr></thead><tbody>${g.c.map(([n,c,r])=>`<tr><td>${esc(n)}</td><td>${c}</td><td><span class="gp ${cl(r)}">${r}</span></td></tr>`).join("")}</tbody></table></article>`).join("");
 $("#gnote").textContent=T.gnote}
