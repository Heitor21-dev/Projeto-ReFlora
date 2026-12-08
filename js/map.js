/* ---------- Mapa (Leaflet + OpenStreetMap), busca por endereço/CEP e MapBiomas ---------- */
const MAPBIOMAS_TILE_URL=""; /* opcional: modelo XYZ do MapBiomas, ex.: https://servidor/{z}/{x}/{y}.png (veja README) */
const fmt=n=>n.toFixed(1).replace(".",",");
let sel=null,rad=3,ctx=null,mode="init",busy=false,mk=null,ci=null,mb=null;
const map=L.map("map").setView([-15.8,-47.9],4);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
const side=h=>$("#side").innerHTML=h;
const HOME=`<span class="pill">OpenStreetMap · Flora e Funga do Brasil</span><h3 class="rh">Escolha um local</h3><p class="mut">Digite um endereço ou CEP e clique em Buscar. Você também pode clicar no mapa.</p>`;
side(HOME);
function draw(){if(!sel)return;const p=[sel.lat,sel.lng];
 mk?mk.setLatLng(p):mk=L.circleMarker(p,{radius:8,color:"#06100b",weight:3,fillColor:"#35d487",fillOpacity:1}).addTo(map);
 ci?ci.setLatLng(p).setRadius(rad*1000):ci=L.circle(p,{radius:rad*1000,color:"#0f8a55",weight:2,dashArray:"8 6",fillColor:"#35d487",fillOpacity:.18}).addTo(map)}
function clearSel(){[mk,ci,mb].forEach(l=>l&&map.removeLayer(l));mk=ci=mb=null;sel=null}
function upd(){$("#radv").textContent=fmt(rad);$("#areav").textContent=`Área da análise ≈ ${fmt(Math.PI*rad*rad)} km².`;draw()}
function sideSel(){mode="sel";side(`<span class="pill">OpenStreetMap · Flora e Funga do Brasil</span><h3 class="rh">Local selecionado</h3><p class="mut" id="cc"></p><label for="rad">Raio da análise: <b id="radv"></b> km (até 10 km)</label><input id="rad" type="range" min="0.5" max="10" step="0.5" value="${rad}"><p class="mut" id="areav"></p><button class="pri" id="go" type="button" style="width:100%">Consultar</button>`);
 $("#rad").oninput=e=>{rad=+e.target.value;upd();if(step!==5)setStep(5)};$("#rad").onchange=()=>ci&&map.fitBounds(ci.getBounds(),{padding:[24,24]});$("#go").onclick=run;upd()}
function pick(lat,lng,label,fit){if(busy)return;sel={lat,lng,label:label||"Ponto escolhido no mapa"};
 $("#coord").textContent=`${lat.toFixed(5)}, ${lng.toFixed(5)}`;
 if(mode!=="sel"){sideSel();$("#especies").hidden=true}
 $("#cc").textContent=sel.label;setStep(4);upd();if(fit)map.fitBounds(ci.getBounds(),{padding:[24,24]})}
async function geocode(q){const cep=q.replace(/\D/g,""),c=[q+", Brasil"];
 if(/^\d{5}-?\d{3}$/.test(q)){const r=await(await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json();if(r.erro)throw new Error("CEP não encontrado.");
  c.length=0;c.push([r.logradouro,r.bairro,r.localidade,r.uf].filter(Boolean).join(", ")+", Brasil",`${r.localidade}, ${r.uf}, Brasil`)}
 for(const t of c){const j=await(await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=br&accept-language=pt-BR&q="+encodeURIComponent(t))).json();
  if(j[0])return{lat:+j[0].lat,lng:+j[0].lon,label:j[0].display_name}}
 throw new Error("Local não encontrado. Tente incluir cidade e estado.")}
$("#busca").onsubmit=async e=>{e.preventDefault();const q=$("#q").value.trim(),b=$("#bb");if(!q||busy)return;
 b.disabled=true;b.textContent="Buscando…";$("#qerr").textContent="";
 try{const g=await geocode(q);pick(g.lat,g.lng,g.label,true)}catch(x){$("#qerr").textContent=x.message||"Falha na busca. Verifique sua conexão."}
 b.disabled=false;b.textContent="Buscar"};
map.on("click",e=>pick(e.latlng.lat,e.latlng.lng,"Ponto escolhido no mapa"));
