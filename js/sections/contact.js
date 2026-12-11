/* ---------- Terminal ---------- */
const out=$("#out");
function print(t,me){const d=document.createElement("div");if(me)d.className="me";d.textContent=t;out.append(d);out.scrollTop=out.scrollHeight}
const cmds={
 help:()=>tr("help"),
 grades:()=>{const x=$("#grades");setFolder(x,true);reveal(x);return `GPAX ${GRADES.at(-1).gpax}`},
 about:()=>`${P.nameTh} (${P.nick})\n${P.intro}`,
 projects:()=>P.projects.map(p=>`- ${p.title}: ${p.sub}`).join("\n"),
 skills:()=>P.skills.slice(0,5).map(s=>`- ${s.name}: ${s.items.join(", ")}`).join("\n"),
 certs:()=>P.certificates.map(c=>`- ${c.t} (${c.lv} ${c.aw})`).join("\n"),
 contact:()=>tr("tContact")(P.contact.phone,P.contact.email)+`\nLINE ${P.contact.line}\nFacebook ${P.contact.facebook}`,
 "hire-me":()=>{confetti();speak(tr("hireSay"));return tr("hire")(P.contact.email)},
 clear:()=>{out.textContent="";return null},
 sudo:()=>tr("sudo")
};
function run(c){c=c.trim();if(!c)return;print("$ "+c,true);const k=c.toLowerCase().replace(/^sudo .*/,"sudo");const r=cmds[k]?cmds[k]():tr("nf")(c);if(r)print(r);blip(500,.05)}
print(tr("welcome"));
$("#tform").onsubmit=e=>{e.preventDefault();run($("#tin").value);$("#tin").value=""};
["help","projects","contact","hire-me"].forEach(c=>{const b=document.createElement("button");b.type="button";b.textContent=c;b.onclick=()=>run(c);$("#quick").append(b)});
function renderContact(){$("#cinfo").innerHTML=`<li><span>${tr("cPhone")}</span><a href="tel:${P.contact.phone.replace(/-/g,"")}">${P.contact.phone}</a></li><li><span>${tr("cMail")}</span><a href="mailto:${P.contact.email}">${P.contact.email}</a></li><li><span>${tr("cArea")}</span>${esc(P.contact.area)}</li>`;
$("#mail").href=mailUrl();$("#linebtn").href=P.contact.line;$("#fbbtn").href=P.contact.facebook;$("#lineqr").src=ASSETS.lineQr;$("#lineqr").alt=tr("qrAlt");$("#qrcap").textContent=tr("qrCap")}
function mailUrl(){return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(P.contact.email)}&su=${encodeURIComponent(tr("mailSub"))}`}
function copyMail(){const done=()=>toast(tr("copied"));const old=()=>{const a=document.createElement("textarea");a.value=P.contact.email;a.style.cssText="position:fixed;opacity:0";document.body.append(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch{}a.remove();ok?done():toast(P.contact.email)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(P.contact.email).then(done,old);else old()}
$("#copymail").onclick=copyMail;
