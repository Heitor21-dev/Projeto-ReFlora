/* ---------- Consulta: cobertura, espécies validadas e fotos ---------- */
const STEPS=["Localização confirmada (OpenStreetMap)","Cobertura mapeada no raio (Overpass)","Validando espécies (Flora e Funga, GBIF)","Buscando fotos (iNaturalist, Wikipédia, GBIF)"];
let E=[];
const FL="https://floradobrasil.jbrj.gov.br/",HV="https://reflora.jbrj.gov.br/";
const lk=(h,t)=>`<a href="${esc(h)}" target="_blank" rel="noopener">${t} ↗</a>`;
const links=i=>{const e=E[i];return [lk(e.fl&&e.fl.link||FL,"Flora e Funga"),lk(HV,"Herbário Virtual"),e.gb?lk("https://www.gbif.org/species/"+e.gb.key,"GBIF"):"",e.ia?lk("https://www.inaturalist.org/taxa/"+e.ia.id,"iNaturalist"):""].filter(Boolean).join(" · ")};
const info=i=>{const e=E[i],f=e.fl,g=e.gb;return`${e.src.length>=2?"✓":"⚠"} Nome confirmado em ${e.src.length} de 4 fontes${e.src.length?": "+e.src.join(", "):""}${f&&f.family?` · ${esc(f.family)}`:""}${f&&f.domain?` · Domínio: ${esc(f.domain)}`:""}${g?`<br>${g.specimens.toLocaleString("pt-BR")} registros de herbário no Brasil · ${g.local} ocorrência(s) no raio`:""}`};
const media=(x,i,big)=>{const m=E[i].imgs[0],k=big?" big":"";
 return m?`<div class="ph art${k}" style="background:${scene(x.c)}"><img src="${esc(m.src)}" alt="Foto de ${x.n}" loading="lazy" onerror="this.remove()"><small>${lk(m.page,"Foto: "+m.from)}</small></div>`
 :`<div class="ph art${k}" style="background:${scene(x.c)}">${tree(x,(big?"d":"c")+i)}<small>Ilustração (sem foto validada)</small></div>`};
async function run(){if(!sel||busy)return;busy=true;mode="proc";setStep(6);$("#especies").hidden=true;
 side(`<span class="pill">Consulta em andamento</span><h3 class="rh">Consultando…</h3><div class="bar"><i id="pb" style="width:0;background:linear-gradient(90deg,var(--e),var(--g))"></i></div><ol class="steps" id="steps">${STEPS.map(t=>`<li>${t}</li>`).join("")}</ol>`);
 const mark=i=>{document.querySelectorAll("#steps li").forEach((l,k)=>l.className=k<i?"ok":k==i?"on":"");$("#pb").style.width=(i+1)/4*100+"%"};
 const {lat,lng}=sel,dl=rad/111,dg=rad/(111*Math.cos(lat*Math.PI/180)),box=[lat-dl,lat+dl,lng-dg,lng+dg].map(v=>v.toFixed(4));
 mark(1);const lp=landcover(lat,lng,rad).catch(()=>null);
 if(MAPBIOMAS_TILE_URL&&!mb)mb=L.tileLayer(MAPBIOMAS_TILE_URL,{opacity:.7,maxZoom:19,attribution:"MapBiomas"}).addTo(map);
 mark(2);E=await Promise.all(SP.map(x=>enrich(x,box)));mark(3);const LCv=await lp;
 const area=Math.PI*rad*rad,ok=E.filter(e=>e.src.length>=2).length,fotos=E.filter(e=>e.imgs.length).length,mapped=LCv?LCv.reduce((a,b)=>a+b.km2,0):0;ctx={area,km:rad,label:sel.label,ok};
 side(`<span class="pill">Dados reais · fontes abertas</span><h3 class="rh">Resultado</h3><p class="mut">${esc(sel.label)}</p>
 <div class="kpis"><div><b>${fmt(rad)} km</b><span>Raio</span></div><div><b>${fmt(area)} km²</b><span>Área analisada</span></div><div><b>${ok}/${SP.length}</b><span>Espécies com nome confirmado (2+ fontes)</span></div><div><b>${fotos}/${SP.length}</b><span>Com foto validada</span></div></div>
 <h4>Cobertura mapeada no OpenStreetMap</h4>${LCv&&mapped>0?LCv.map(l=>`<div class="lc"><span>${l.n}</span><div class="bar"><i style="width:${l.km2/mapped*100}%;background:${l.c}"></i></div><b>${fmt(l.km2)} km²</b></div>`).join("")+`<p class="small">Soma ${fmt(mapped)} km² de polígonos mapeados (${fmt(mapped/area*100)}% do raio). O OSM não cobre tudo; use como estimativa.</p>`:`<p class="mut small">Sem polígonos de cobertura mapeados nesta área, ou o serviço Overpass não respondeu.</p>`}
 <p class="small">Cobertura oficial anual: ${lk("https://plataforma.brasil.mapbiomas.org/","plataforma do MapBiomas")}.</p>
 <button class="pri" id="again" type="button" style="width:100%">Nova consulta</button><p class="small">Não substitui laudo técnico.</p>`);
 $("#again").onclick=()=>{clearSel();ctx=null;mode="init";$("#q").value="";$("#coord").textContent="Busque um endereço ou CEP";$("#especies").hidden=true;side(HOME);setStep(3);map.setView([-15.8,-47.9],4);$("#mapa").scrollIntoView({behavior:rmo()?"auto":"smooth"})};
 $("#espnote").textContent="Espécies nativas do Cerrado e da Mata Atlântica, ordenadas pelas ocorrências registradas perto do local (GBIF). Fotos só aparecem quando o nome da espécie é confirmado em 2 ou mais fontes. Confirme a escolha com um técnico.";
 const ord=SP.map((_,i)=>i).sort((a,b)=>(E[b].gb?E[b].gb.local:0)-(E[a].gb?E[a].gb.local:0));
 $("#cards").innerHTML=ord.map(i=>{const x=SP[i];return`<article class="card rv">${media(x,i)}<h3>${x.n}</h3><i>${x.s}</i><br><span class="tag">${x.cat}</span><p>Porte: ${x.p}<br>Água: ${x.a}</p><p class="small">${info(i)}</p><p class="small">${links(i)}</p><button type="button" data-d="${i}">Detalhes</button></article>`}).join("");
 $("#especies").hidden=false;rv();setStep(7);chips();say(`Análise concluída para ${sel.label}: ${ok} de ${SP.length} espécies com nome confirmado em 2 ou mais fontes. Veja abaixo as espécies sugeridas.`);busy=false;
 $("#especies").scrollIntoView({behavior:rmo()?"auto":"smooth"})}
document.addEventListener("click",e=>{const d=e.target.dataset&&e.target.dataset.d;if(d===undefined)return;const x=SP[d],m=E[d].imgs;
 $("#dc").innerHTML=`<h3>${x.n} — <i>${x.s}</i></h3>${media(x,+d,1)}${m.length>1?`<div class="gal">${m.slice(1).map(p=>`<a href="${esc(p.page)}" target="_blank" rel="noopener"><img src="${esc(p.src)}" alt="Foto de ${x.n} (${p.from})" loading="lazy" onerror="this.remove()"></a>`).join("")}</div>`:""}${m.length?`<p class="small">Créditos: ${m.map(p=>esc(p.by)+" ("+p.from+")").join("; ")}</p>`:""}<p>${x.i}</p><p><b>Categoria:</b> ${x.cat}<br><b>Porte:</b> ${x.p}<br><b>Água:</b> ${x.a}<br><b>Solo:</b> ${x.so}</p><p class="small">${info(+d)}<br>${links(+d)}</p><p style="color:var(--m)">Plantio: início das chuvas, cova preparada e acompanhamento por 2 anos.</p>`;$("#dlg").showModal()});
$("#dx").onclick=()=>$("#dlg").close();
