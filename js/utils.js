/* Utilidades globais */
const $=s=>document.querySelector(s),rmo=()=>matchMedia("(prefers-reduced-motion:reduce)").matches||document.body.classList.contains("rm");
const RN=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
