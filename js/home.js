/* ---------- Tela inicial: contadores e revelação ---------- */
document.querySelectorAll("[data-n]").forEach(el=>{const to=+el.dataset.n;let t0=0;const f=t=>{t0=t0||t;const p=rmo()?1:Math.min((t-t0)/1800,1);el.textContent=Math.round(to*(1-(1-p)**3)).toLocaleString("pt-BR");if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.15});
const rv=()=>document.querySelectorAll(".rv:not(.on)").forEach(e=>io.observe(e));rv();
