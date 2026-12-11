/* ---------- Tabs, hamburger menu and folders ---------- */
const tabList=$(".tablist"),tabLinks=$$("#tabs a");let curTab="";
const tabsNav=$("#tabs"),menuBtn=$("#menubtn");
function setMenu(o){tabsNav.classList.toggle("menu-open",o);menuBtn.setAttribute("aria-expanded",o)}
menuBtn.onclick=()=>{setMenu(!tabsNav.classList.contains("menu-open"));blip(480)};
tabList.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("click",e=>{if(!e.target.closest("#tabs"))setMenu(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&tabsNav.classList.contains("menu-open")){setMenu(false);menuBtn.focus()}});
function spy(){let cur="hero";$$("main section").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.42)cur=s.id});if(cur===curTab)return;curTab=cur;$("#menulabel").textContent=tr("tabs")[cur];tabLinks.forEach(a=>{const on=a.dataset.id===cur;a.classList.toggle("on",on);if(on){a.setAttribute("aria-current","location");tabList.scrollTo({left:a.offsetLeft-(tabList.clientWidth-a.offsetWidth)/2,behavior:reduced?"auto":"smooth"})}else a.removeAttribute("aria-current")})}
addEventListener("scroll",spy,{passive:true});

const folders=$$("main .band");
function setFolder(sec,open){const was=sec.classList.contains("open");sec.classList.toggle("open",open);$(".ftab",sec).setAttribute("aria-expanded",open);$(".fbody",sec).inert=!open;$(".strip span:nth-child(2)",sec).textContent=open?"WEB DEVELOPER":tr("openHint");
 if(was!==open){sec.classList.remove("settled");clearTimeout(sec._t);if(open)sec._t=setTimeout(()=>sec.classList.add("settled"),reduced?0:480)}
 const all=folders.every(x=>x.classList.contains("open")),b=$("#openall");b.textContent=tr(all?"closeAll":"openAll");b.setAttribute("aria-pressed",all)}
function toggleFolder(sec){const o=!sec.classList.contains("open");setFolder(sec,o);blip(o?520:340);if(o){reveal(sec);if(lines()[sec.id]&&!seen.has(sec.id)){seen.add(sec.id);speak(lines()[sec.id])}}}
function reveal(sec){setTimeout(()=>sec.scrollIntoView({behavior:reduced?"auto":"smooth"}),reduced?0:470)}
folders.forEach(x=>{$(".ftab",x).onclick=()=>toggleFolder(x);$(".strip",x).onclick=()=>toggleFolder(x)});
$("#openall").onclick=()=>{const o=!folders.every(x=>x.classList.contains("open"));folders.forEach(x=>setFolder(x,o));blip(520)};
function openFromHash(id){const x=document.getElementById(id);if(x&&x.classList.contains("band")&&!x.classList.contains("open")){setFolder(x,true);reveal(x)}}
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a)openFromHash(a.getAttribute("href").slice(1))},true);
addEventListener("hashchange",()=>openFromHash(location.hash.slice(1)));
