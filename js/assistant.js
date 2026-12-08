/* ---------- Assistente e voz ---------- */
let last="";const log=$("#log");
const add=(t,w)=>{const d=document.createElement("div");d.className="m "+w;d.textContent=t;log.appendChild(d);log.scrollTop=1e9};
function say(t){add(t,"a");last=t;if($("#cau").checked)speak(t)}
function speak(t){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="pt-BR";speechSynthesis.speak(u)}
function chips(){const q=ctx?["Explique os resultados","Quais árvores plantar?","Cuidados após o plantio"]:["Como usar o mapa?","Como começar um reflorestamento?","Por que analisar o solo?"];
 $("#chips").innerHTML=q.map(t=>`<button type="button">${t}</button>`).join("");document.querySelectorAll("#chips button").forEach(b=>b.onclick=()=>ask(b.textContent))}
function ans(q){q=q.toLowerCase();
 if(/mapa|local|usar/.test(q))return"Digite um endereço ou CEP e clique em Buscar (ou clique no mapa), ajuste o raio até 10 km e clique em “Consultar”.";
 if(/resultado|explic|an[aá]lise/.test(q))return ctx?`Local: ${ctx.label}. Raio de ${fmt(ctx.km)} km (≈ ${fmt(ctx.area)} km²). ${ctx.ok} de ${SP.length} espécies tiveram o nome confirmado na Flora e Funga do Brasil. Para cobertura e desmatamento, consulte o MapBiomas.`:"Ainda não há análise. Busque um endereço ou CEP e clique em Consultar.";
 if(/[áa]rvore|esp[eé]cie|plantar/.test(q))return"Veja os cards abaixo da análise: pioneiras como embaúba e angico, e espécies como ipê-amarelo-do-cerrado, copaíba e baru (lista demonstrativa). Misture espécies pioneiras e de crescimento lento.";
 if(/cuidado|ap[oó]s|sobreviv/.test(q))return"Plante no início das chuvas, proteja contra formigas, controle o mato ao redor e acompanhe por 2 anos.";
 if(/solo/.test(q))return"O solo define drenagem e fertilidade. Analisá-lo evita plantar espécies que não vão sobreviver.";
 if(/come[cç]ar|projeto/.test(q))return"1) Escolha a área. 2) Faça o diagnóstico. 3) Isole fatores de degradação. 4) Escolha espécies nativas diversas. 5) Plante e monitore.";
 return"Posso ajudar com o mapa, os resultados, as espécies, o solo e os cuidados no plantio."}
function ask(q){if(!q.trim())return;add(q,"u");say(ans(q));$("#ci").value=""}
$("#cs").onclick=()=>ask($("#ci").value);$("#ci").onkeydown=e=>{if(e.key==="Enter")ask($("#ci").value)};
function tc(){const o=$("#chat").classList.toggle("open");$("#fab").setAttribute("aria-expanded",o);if(o){$("#ci").focus();if(!log.children.length){say("Olá! Sou o ReFlora IA, um assistente demonstrativo. Posso explicar o mapa, a análise e as espécies.");chips()}}}
$("#fab").onclick=tc;$("#sp").onclick=()=>last&&speak(last);$("#ss").onclick=()=>window.speechSynthesis&&speechSynthesis.cancel();
