/* Lista curada de espécies, cores e ilustração de reserva */
/* ---------- Consulta ---------- */
const SP=[
{n:"Embaúba",s:"Cecropia pachystachya",cat:"Pioneira",p:"5–15 m",a:"Moderada a alta",so:"Variados",i:"Cresce rápido, sombreia o solo e atrai aves e morcegos.",c:["#4c9a62","#143d27"]},
{n:"Angico",s:"Anadenanthera colubrina",cat:"Pioneira",p:"10–20 m",a:"Baixa a moderada",so:"Variados",i:"Leguminosa que ajuda a enriquecer o solo com nitrogênio.",c:["#6f9a3b","#1f3a12"]},
{n:"Aroeira-pimenteira",s:"Schinus terebinthifolia",cat:"Pioneira",p:"5–10 m",a:"Moderada",so:"Variados",i:"Frutos atraem a fauna (pode causar alergia).",c:["#b2543a","#3a1810"]},
{n:"Ipê-amarelo-do-cerrado",s:"Handroanthus ochraceus",cat:"Árvore nativa",p:"6–14 m",a:"Baixa a moderada",so:"Bem drenado",i:"Floresce na seca e alimenta polinizadores.",c:["#dba92a","#5b410c"]},
{n:"Copaíba",s:"Copaifera langsdorffii",cat:"Secundária",p:"10–15 m",a:"Moderada",so:"Variados",i:"Árvore usada em recuperação de áreas.",c:["#5d8a3a","#1c3a14"]},
{n:"Baru",s:"Dipteryx alata",cat:"Maior porte",p:"15–25 m",a:"Moderada",so:"Profundo e drenado",i:"Frutos alimentam a fauna silvestre.",c:["#8a5a34","#35210f"]},
{n:"Jatobá-do-cerrado",s:"Hymenaea stigonocarpa",cat:"Maior porte",p:"6–15 m",a:"Baixa a moderada",so:"Bem drenado",i:"Frutos alimentam a fauna; crescimento lento.",c:["#9a6b3c","#3b2511"]}];
const foliage=c=>`radial-gradient(circle at 25% 30%,${c[0]},transparent 45%),radial-gradient(circle at 75% 25%,${c[0]}cc,transparent 40%),radial-gradient(circle at 55% 80%,${c[0]}99,transparent 50%),${c[1]}`;
const TR={"Embaúba":{sh:"umb",lf:["#a6d98f","#2f6b3a"]},"Angico":{sh:"umb",lf:["#8ccf7a","#2d6a35"],fl:"#f6f0dc"},"Aroeira-pimenteira":{sh:"round",lf:["#80c48c","#2b6b44"],fl:"#e04a3f"},"Ipê-amarelo-do-cerrado":{sh:"round",lf:["#f0d04a","#a8781a"],fl:"#fff07a"},"Copaíba":{sh:"oval",lf:["#7cbc68","#245c33"]},"Baru":{sh:"tall",lf:["#72b86c","#1f5a30"],fl:"#c8924d"},"Jatobá-do-cerrado":{sh:"round",lf:["#6cae5c","#1f5528"],fl:"#8a5428"}};
/* Ilustração 3D fictícia: copas feitas de esferas sombreadas, tronco e sombra */
function tree(x,u){const t=TR[x.n]||{sh:"round",lf:["#7cc08a","#2b6b44"]},r=RN(x.n.length*977+x.n.charCodeAt(0)),k="t"+u,B=[];
 const n=t.sh==="umb"?9:t.sh==="tall"?8:11;
 for(let i=0;i<n;i++){let cx,cy,rr;if(t.sh==="umb"){cx=120+(r()-.5)*150;cy=64+(r()-.5)*26;rr=22+r()*14}else if(t.sh==="tall"){cx=120+(r()-.5)*46;cy=26+i*11+(r()-.5)*8;rr=19+r()*11}else if(t.sh==="oval"){cx=120+(r()-.5)*70;cy=56+(r()-.5)*60;rr=22+r()*13}else{const a=r()*6.28,d=r()*40;cx=120+Math.cos(a)*d;cy=62+Math.sin(a)*d*.8;rr=24+r()*14}B.push([cx,cy,rr])}
 B.sort((a,b)=>a[1]-b[1]);const top=t.sh==="tall"?100:t.sh==="umb"?88:96;
 const dots=t.fl?B.flatMap(b=>[0,1,2,3].map(()=>{const a=r()*6.28,d=r()*b[2]*.8;return `<circle cx="${(b[0]+Math.cos(a)*d).toFixed(1)}" cy="${(b[1]+Math.sin(a)*d).toFixed(1)}" r="${(2+r()*2.5).toFixed(1)}" fill="${t.fl}"/>`})).join(""):"";
 return `<svg viewBox="0 0 240 180" role="img" aria-label="Ilustração fictícia de ${x.n}"><defs><radialGradient id="L${k}" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="${t.lf[0]}"/><stop offset="1" stop-color="${t.lf[1]}"/></radialGradient><linearGradient id="T${k}"><stop offset="0" stop-color="#7a5532"/><stop offset="1" stop-color="#2b1a0d"/></linearGradient><radialGradient id="S${k}"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="120" cy="168" rx="82" ry="11" fill="url(#S${k})"/>
 <path d="M111 168 Q116 132 113 ${top} L127 ${top} Q124 132 130 168Z" fill="url(#T${k})"/><path d="M120 ${top+14} L84 ${top-20} M120 ${top+10} L160 ${top-22}" stroke="#4a301b" stroke-width="5" stroke-linecap="round" fill="none"/>
 <g class="crown">${B.map(b=>`<circle cx="${b[0].toFixed(1)}" cy="${b[1].toFixed(1)}" r="${b[2].toFixed(1)}" fill="url(#L${k})"/>`).join("")}${dots}</g></svg>`}
const scene=c=>`radial-gradient(circle at 72% 18%,#ffffff40,transparent 38%),linear-gradient(180deg,${c[0]}44,#0a1710 78%)`;
