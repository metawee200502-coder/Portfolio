/* ---------- Confetti and toast ---------- */
function confetti(){if(reduced)return;const cs=["#FF7B33","#FF5C8A","#58D9A8","#F5BE3C","#6C8CFF"];for(let i=0;i<46;i++){const c=document.createElement("i");c.className="conf";c.style.cssText=`left:${Math.random()*100}vw;background:${cs[i%5]};--t:${1.3+Math.random()*1.4}s;--x:${Math.random()*160-80}px;animation-delay:${Math.random()*.35}s`;document.body.append(c);setTimeout(()=>c.remove(),3400)}}
let toastT;function toast(t,ms=4200){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("on"),ms)}

/* ---------- Circular transition ---------- */
function sweep(x,y,change){if(reduced||!document.startViewTransition){change();return}const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));const v=document.startViewTransition(change);v.ready.then(()=>document.documentElement.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:560,easing:"ease-in-out",pseudoElement:"::view-transition-new(root)"})).catch(()=>{})}
