/* ---------- Dev Mode: real numbers only ---------- */
const WHY={
 HeroFolder:"เปิดเว็บด้วยแฟ้มผลงาน เพราะ Portfolio คือแฟ้มรวมงาน แต่ละส่วนจึงเป็นแฟ้มที่มีแท็บของตัวเอง",
 ProfileSection:"ใช้บัตรห้อยคอแทนบล็อกรูปกับข้อความ เพื่อให้รูปโปรไฟล์เป็นจุดสนใจแรกของส่วนนี้",
 GradeRecord:"ใช้ตารางจริงต่อภาคการศึกษา โปรแกรมอ่านหน้าจอจึงอ่านรายวิชา หน่วยกิต และเกรดได้ตรงกัน",EducationCard:"ใช้ <dl> เพราะข้อมูลเป็นคู่หัวข้อกับค่า โปรแกรมอ่านหน้าจอจึงอ่านความสัมพันธ์ได้ถูกต้อง",
 ProjectDesk:"เดสก์ท็อปใช้ตำแหน่ง absolute เพื่อให้ลากได้ ส่วนมือถือเปลี่ยนเป็น Grid เพื่อให้เลื่อนอ่านสบาย",
 BrowserWindow:"เนื้อหาสำคัญอยู่ในปุ่มเปิดรายละเอียด จึงไม่ต้องลากหน้าต่างก็ดูงานได้ครบ",
 SkillGacha:"การสุ่มทำให้สนุก แต่ปุ่มดูสกิลทั้งหมดช่วยให้ผู้ที่รีบไม่ต้องเล่นก่อนเห็นข้อมูล",
 StickerAlbum:"สีทองและเงินสื่อระดับรางวัลบนเกียรติบัตรจริง จึงอ่านความหมายได้ทันที",
 Sticker:"สติกเกอร์เป็น <button> จริง จึงใช้คีย์บอร์ดเปิดดูเกียรติบัตรได้",
 TerminalContact:"Terminal เป็นลูกเล่นเสริม ข้อมูลติดต่อจริงยังมีลิงก์ปกติอยู่ด้านข้างเสมอ"};
const insp=$("#insp");let fps=0,frames=0,fpsAt=performance.now(),picked=null,fpsOn=false;
function loop(t){if(!fpsOn)return;frames++;if(t-fpsAt>=500){fps=Math.round(frames*1000/(t-fpsAt));frames=0;fpsAt=t;const f=$("#mfps");if(f)f.textContent=fps}requestAnimationFrame(loop)}
function metrics(){const n=performance.getEntriesByType("navigation")[0];const load=n&&n.loadEventEnd>0?Math.round(n.loadEventEnd)+" ms":"n/a";const bytes=[n,...performance.getEntriesByType("resource")].reduce((s,e)=>s+(e&&e.decodedBodySize||0),0);const kb=bytes?(bytes/1048576).toFixed(1)+" MB":"n/a";
 return `<div class="m"><div><b>${load}</b><span>${tr("mLoad")}</span></div><div><b id="mfps">${fps||"…"}</b><span>FPS</span></div><div><b>${document.getElementsByTagName("*").length}</b><span>DOM nodes</span></div><div><b>${kb}</b><span>${tr("mSize")}</span></div></div>`}
function inspect(el){$$(".pick").forEach(x=>x.classList.remove("pick"));picked=el;
 if(!el){insp.innerHTML=`<h3>Dev Mode</h3><p>${tr("devHint")}</p>${metrics()}`;return}
 el.classList.add("pick");const n=el.dataset.c,r=el.getBoundingClientRect(),cs=getComputedStyle(el);const clone=el.cloneNode(false);clone.classList.remove("pick");clone.removeAttribute("tabindex");
 insp.innerHTML=`<h3>&lt;${n} /&gt;</h3><p>${Math.round(r.width)} × ${Math.round(r.height)} px, ${el.children.length} child elements</p><pre>${esc(clone.outerHTML.slice(0,200))}
position: ${cs.position};
display: ${cs.display};
font: ${cs.fontWeight} ${cs.fontSize};</pre><p>${esc((TEXT[lang].why||WHY)[n]||"")}</p>${metrics()}`}
function setDev(on,x,y){sweep(x,y,()=>{document.body.classList.toggle("dev",on)});$("#devbtn").setAttribute("aria-checked",on);$$("main [data-c]").forEach(c=>{if(!c.matches("button,a"))on?c.setAttribute("tabindex","0"):c.removeAttribute("tabindex")});
 fpsOn=on;if(on){frames=0;fpsAt=performance.now();requestAnimationFrame(loop);inspect(null);speak(tr("devSay"))}else $$(".pick").forEach(x=>x.classList.remove("pick"))}
$("#devbtn").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();setDev(!document.body.classList.contains("dev"),r.left+40,r.top+20)};
document.addEventListener("click",e=>{if(!document.body.classList.contains("dev")||e.target.closest(".ftab,.strip"))return;const t=e.target.closest("main [data-c]");if(!t)return;e.preventDefault();e.stopPropagation();const inner=e.target.closest("[data-c]");inspect(inner)},true);
document.addEventListener("focusin",e=>{if(document.body.classList.contains("dev")&&e.target.matches&&e.target.matches("main [data-c]"))inspect(e.target)});
