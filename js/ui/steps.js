/* ---------- Passos ---------- */
const S7=[["Acessar a plataforma"],["Consultar agora"],["Acessar o mapa"],["Buscar o local"],["Definir a dimensão","até 10 km"],["Consultar","o sistema verifica e busca os dados"],["Ver o feedback"]];
$("#stepper").innerHTML=S7.map((x,i)=>`<li><span class="dot">${i+1}</span><b>${x[0]}</b>${x[1]?`<small>${x[1]}</small>`:""}</li>`).join("");
$("#chips2").innerHTML=["Acessar o mapa","Buscar o local","Definir a dimensão","Consultar","Verificar e buscar dados","Feedback"].map(t=>`<li>${t}</li>`).join("");
let step=1;function setStep(n){step=n;document.querySelectorAll("#stepper li").forEach((l,i)=>l.className=i+1<n?"done":i+1==n?"act":"");document.querySelectorAll("#chips2 li").forEach((l,i)=>l.className=i+3==n?"act":"")}
setStep(1);$("#consultar").onclick=()=>setStep(2);
new IntersectionObserver(e=>{if(e[0].isIntersecting&&step<3)setStep(3)},{threshold:.25}).observe($("#mapa"));
