/* ---------- Resume ---------- */
function showResume(){$("#cdb").innerHTML=`<h3>Resume</h3><img id="certimg" src="${ASSETS.resumeImg}" alt="Resume ของเมธาวี ไหมทอง">`;$("#cd").showModal()}
async function saveResume(){const filename="Metawee-Maithong-Resume.pdf";
 if(window.claude&&claude.use){const data=new Uint8Array(await (await fetch(ASSETS.resumePdf)).arrayBuffer());const d=await claude.use("downloads");if(!d){showResume();return}try{await d.save({filename,data});toast(tr("saved"))}catch(er){if(er&&er.code==="declined")return;if(er&&er.code==="rate_limited"){toast(tr("retry"));return}showResume()}return}
 const a=document.createElement("a");a.href=ASSETS.resumePdf;a.download=filename;a.click()}
document.addEventListener("click",e=>{if(e.target.closest("[data-resume]")&&!document.body.classList.contains("dev"))saveResume()});
