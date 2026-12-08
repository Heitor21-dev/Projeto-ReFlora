/* ---------- Acessibilidade ---------- */
let fs=16;const sf=n=>{fs=Math.max(12,Math.min(26,n));document.documentElement.style.setProperty("--fs",fs+"px")};
$("#fp").onclick=()=>sf(fs+2);$("#fm").onclick=()=>sf(fs-2);
$("#chc").onchange=e=>document.body.classList.toggle("hc",e.target.checked);$("#crm").onchange=e=>document.body.classList.toggle("rm",e.target.checked);
const ta=()=>{const o=$("#app").classList.toggle("open");$("#ap").setAttribute("aria-expanded",o)};$("#ap").onclick=ta;
document.addEventListener("keydown",e=>{if(e.altKey&&e.key.toLowerCase()==="c")tc();if(e.altKey&&e.key.toLowerCase()==="a")ta();if(e.key==="Escape"){$("#chat").classList.remove("open");$("#app").classList.remove("open")}});
