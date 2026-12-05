/* GBIF: valida o nome, conta registros de herbário no Brasil e ocorrências dentro do raio; traz fotos com licença CC */
const GB = "https://api.gbif.org/v1/";
async function gbif(s, b) {
    const m = await J(GB + "species/match?kingdom=Plantae&name=" + encodeURIComponent(s));
    if (m.matchType !== "EXACT" || m.rank !== "SPECIES") return null;
    const k = m.acceptedUsageKey || m.usageKey, q = `${GB}occurrence/search?taxonKey=${k}&`;
    const [sp, loc, im] = await Promise.all([J(`${q}country=BR&basisOfRecord=PRESERVED_SPECIMEN&limit=0`), J(`${q}limit=0&decimalLatitude=${b[0]},${b[1]}&decimalLongitude=${b[2]},${b[3]}`), J(`${q}country=BR&mediaType=StillImage&limit=15`)]);
    const imgs = []; (im.results || []).forEach(r => (r.media || []).forEach(x => { if (x.type === "StillImage" && x.identifier && /creativecommons\.org|publicdomain/.test(x.license || "")) imgs.push({ src: x.identifier, by: x.rightsHolder || x.creator || r.institutionCode || "GBIF", page: "https://www.gbif.org/occurrence/" + r.key, from: "GBIF" }) }));
    return { key: k, specimens: sp.count, local: loc.count, imgs: imgs.slice(0, 3) }
}
