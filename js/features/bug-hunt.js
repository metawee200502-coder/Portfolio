/* ---------- Bug hunt ---------- */
let caught=new Set(store.get("caught",[]));
function syncBugs(){$("#count").textContent=`${caught.size}/5`;$$("[data-hb]").forEach(b=>{if(caught.has(b.dataset.hb))b.remove()})}
syncBugs();
document.addEventListener("click",e=>{const b=e.target.closest("[data-hb]");if(!b||document.body.classList.contains("dev"))return;caught.add(b.dataset.hb);store.set("caught",[...caught]);b.remove();syncBugs();blip(980,.1,"square");
 if(caught.size===5){confetti();toast(tr("allBugs"))}else speak(tr("gotBug")(caught.size))});
$("#bugbtn").onclick=()=>toast(caught.size===5?tr("bugsDone"):tr("bugsLeft")(caught.size));
