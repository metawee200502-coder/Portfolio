/* ---------- Hero ---------- */
const wordsEl=$("#keys");let idx=0;
"HELLO WORLD".split(" ").forEach(w=>{const row=document.createElement("div");row.className="krow";[...w].forEach(ch=>{const b=document.createElement("button");b.className="key";b.textContent=ch;b.style.setProperty("--i",idx++);b.setAttribute("aria-label",tr("letter")+" "+ch);b.onclick=()=>blip(300+ch.charCodeAt(0)*5,.09);row.append(b)});wordsEl.append(row)});
$("#hname").textContent=`${P.nameTh}, ${P.role}`;$("#hsub").textContent=P.intro;
addEventListener("keydown",e=>{if(e.target.matches("input"))return;const k=e.key.toUpperCase();if(k.length!==1)return;const m=$$(".key").find(x=>x.textContent===k&&!x.classList.contains("down"));if(m){m.classList.add("down");blip(300+k.charCodeAt(0)*5,.09);setTimeout(()=>m.classList.remove("down"),120)}});

function finishLoad(){const l=$("#loader");l.classList.add("done");document.body.classList.add("ready");setTimeout(()=>{l.remove();if(innerWidth>620)speak(tr("hello"))},650)}
if(reduced)finishLoad();else{const t=tr("load");let i=0;const iv=setInterval(()=>{i++;if(t[i])$("#ltext").textContent=t[i]},430);setTimeout(()=>{clearInterval(iv);finishLoad()},1350)}
