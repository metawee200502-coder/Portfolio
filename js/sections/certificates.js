/* ---------- Certificates ---------- */
const album=$("#album");
function renderAlbum(){album.innerHTML="";P.certificates.forEach((c,i)=>{const s=document.createElement("div");s.className="slot";s.innerHTML=`<button class="sticker ${c.tier}" data-cert="${i}" data-c="Sticker"><span class="hex">${esc(c.lv)}<br>${esc(c.aw)}</span><b>${esc(c.t)}</b><small>${esc(c.date)}</small></button>`;album.append(s)})}
album.addEventListener("click",e=>{const b=e.target.closest("[data-cert]");if(!b)return;const c=P.certificates[+b.dataset.cert];blip(700,.12,"sine");b.classList.add("peel");
 setTimeout(()=>{$("#cdb").innerHTML=`<h3>${esc(c.t)}</h3><p class="period">${tr("school")}, ${esc(c.date)}, ${esc(c.lv)} ${esc(c.aw)}</p><img id="certimg" src="${ASSETS.certs[c.img]}" alt="${esc(tr("certAlt")(c.t))}">`;$("#cd").showModal();b.classList.remove("peel");b.classList.add("peeled")},reduced?0:320)});
