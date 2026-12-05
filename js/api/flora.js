/* Flora e Funga do Brasil: web service do JBRJ; se o navegador bloquear (CORS), usa o Global Names Verifier (fonte 213 = Flora e Funga) */
async function flora(s) {
  try {
    const j = await J("https://servicos.jbrj.gov.br/v2/flora/taxon/" + encodeURIComponent(s));
    const a = (j.result || []).filter(t => ((t.genus || "") + " " + (t.specificepithet || "")).toLowerCase() === s.toLowerCase()), t = a.find(t => /ACEITO/i.test(t.taxonomicstatus || "")) || a[0];
    if (t) return { via: "JBRJ", ok: /ACEITO/i.test(t.taxonomicstatus || ""), family: t.family, domain: t.phytogeographicdomain, link: t.taxonid ? "https://floradobrasil.jbrj.gov.br/FB" + String(t.taxonid).replace(/^FB/i, "") : "" }
  } catch (e) { }
  try {
    const j = await J("https://verifier.globalnames.org/api/v1/verifications/" + encodeURIComponent(s) + "?data_sources=213"), b = j.names && j.names[0] && j.names[0].bestResult;
    if (b && b.dataSourceId == 213) {
      const p = (b.classificationPath || "").split("|"), r = (b.classificationRanks || "").split("|");
      return { via: "Global Names", ok: /accepted/i.test(b.taxonomicStatus || ""), family: p[r.indexOf("family")], link: b.outlink || "" }
    }
  } catch (e) { }
  return null
}
