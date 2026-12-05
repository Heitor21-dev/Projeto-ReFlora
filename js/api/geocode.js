/* Endereço ou CEP -> coordenadas: ViaCEP + Nominatim (OpenStreetMap) */
async function geocode(q) {
    const cep = q.replace(/\D/g, ""), c = [q + ", Brasil"];
    if (/^\d{5}-?\d{3}$/.test(q)) {
        const r = await (await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json(); if (r.erro) throw new Error("CEP não encontrado.");
        c.length = 0; c.push([r.logradouro, r.bairro, r.localidade, r.uf].filter(Boolean).join(", ") + ", Brasil", `${r.localidade}, ${r.uf}, Brasil`)
    }
    for (const t of c) {
        const j = await (await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=br&accept-language=pt-BR&q=" + encodeURIComponent(t))).json();
        if (j[0]) return { lat: +j[0].lat, lng: +j[0].lon, label: j[0].display_name }
    }
    throw new Error("Local não encontrado. Tente incluir cidade e estado.")
}
