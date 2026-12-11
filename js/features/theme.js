/* ---------- Day and night ---------- */
const root=document.documentElement;root.dataset.theme=store.get("themeV2","light");
const isDark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
$("#lamp").onclick=e=>{const l=e.currentTarget;l.classList.add("pull");setTimeout(()=>l.classList.remove("pull"),170);blip(240,.05);const r=l.getBoundingClientRect(),n=isDark()?"light":"dark";sweep(r.left+24,r.top+60,()=>{root.dataset.theme=n});store.set("themeV2",n)};
