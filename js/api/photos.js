/* Fotos: iNaturalist (identificação da comunidade) e Wikipédia/Wikimedia Commons; GBIF vem de gbif.js. Só vale se o nome bate exatamente com a espécie. */
async function inat(s) {
    const j = await J("https://api.inaturalist.org/v1/taxa?rank=species&per_page=5&q=" + encodeURIComponent(s)), t = (j.results || []).find(x => x.name === s); if (!t) return null;
    const d = await J("https://api.inaturalist.org/v1/taxa/" + t.id), T = (d.results && d.results[0]) || t, page = "https://www.inaturalist.org/taxa/" + t.id;
    return { id: t.id, imgs: (T.taxon_photos || []).map(p => p.photo).filter(p => p && p.license_code && p.url).slice(0, 4).map(p => ({ src: p.url.replace("square", "large"), by: p.attribution || "iNaturalist", page, from: "iNaturalist" })) }
}
async function wiki(s) {
    for (const l of ["pt", "en"]) {
        try {
            const j = await J(`https://${l}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(s.replace(/ /g, "_"))}`);
            if ((j.titles && j.titles.canonical || "").replace(/_/g, " ") !== s) continue; const o = j.originalimage, src = o && o.width <= 2400 ? o.source : j.thumbnail && j.thumbnail.source;
            return { imgs: src ? [{ src, by: "Wikimedia Commons", page: j.content_urls.desktop.page, from: "Wikipédia" }] : [] }
        } catch (e) { }
    } return null
}
/* reúne todas as fontes; só exibe fotos se o nome da espécie foi confirmado em 2 ou mais fontes independentes */
async function enrich(x, box) {
    const [fl, gb, ia, wk] = await Promise.all([flora(x.s), gbif(x.s, box), inat(x.s), wiki(x.s)].map(p => p.catch(() => null)));
    const src = [fl && "Flora e Funga", gb && "GBIF", ia && "iNaturalist", wk && "Wikipédia"].filter(Boolean), imgs = [...(ia ? ia.imgs : []), ...(wk ? wk.imgs : []), ...(gb ? gb.imgs : [])];
    return { fl, gb, ia, src, imgs: src.length >= 2 ? imgs : [] }
}
