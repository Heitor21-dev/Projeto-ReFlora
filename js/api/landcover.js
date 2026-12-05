/* Cobertura mapeada no raio, a partir do OpenStreetMap (Overpass API, gratuita e sem chave). Aproximação: só conta polígonos mapeados. */
const LC = [["Floresta / mata", /^(wood|forest)$/, "#1f7a46"], ["Campo e arbustos", /^(scrub|grassland|meadow|grass)$/, "#7dc975"], ["Agropecuária", /^(farmland|orchard|vineyard)$/, "#d9b650"], ["Água e várzea", /^(water|reservoir|wetland)$/, "#2c6fb0"], ["Área construída", /^(residential|industrial|commercial|retail)$/, "#a0a0a0"]];
async function landcover(lat, lng, km) {
    const R = km * 1000, a = `(around:${R},${lat},${lng})`;
    const q = `[out:json][timeout:25];(way["natural"~"^(wood|scrub|grassland|water|wetland)$"]${a};way["landuse"~"^(forest|meadow|grass|farmland|orchard|vineyard|residential|industrial|commercial|retail|reservoir)$"]${a};);out geom;`;
    const j = await J("https://overpass-api.de/api/interpreter?data=" + encodeURIComponent(q)), k = 111320, c = Math.cos(lat * Math.PI / 180), tot = LC.map(() => 0);
    for (const w of j.elements || []) {
        const g = w.geometry, t = w.tags || {}, i = LC.findIndex(l => l[1].test(t.natural || t.landuse)); if (!g || g.length < 4 || i < 0) continue;
        let s = 0, cx = 0, cy = 0; for (let n = 0; n < g.length - 1; n++) { const x1 = (g[n].lon - lng) * k * c, y1 = (g[n].lat - lat) * k, x2 = (g[n + 1].lon - lng) * k * c, y2 = (g[n + 1].lat - lat) * k; s += x1 * y2 - x2 * y1; cx += x1; cy += y1 }
        if (Math.hypot(cx / (g.length - 1), cy / (g.length - 1)) <= R) tot[i] += Math.abs(s) / 2e6
    }
    return LC.map((l, i) => ({ n: l[0], c: l[2], km2: tot[i] }))
}
