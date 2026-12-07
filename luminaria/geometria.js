// geometria.js - luminária: cúpula paramétrica + base para o Kit LED da Bambu
// (LED Lamp Kit-001) ou soquete de lâmpada E27/E14. Usa a biblioteca Manifold.

let W = null;
export async function iniciar(fabrica, opcoes) { if (!W) { W = await fabrica(opcoes); W.setup(); } return W; }

export const LUZES = {
    led: { nome: 'Kit LED Bambu (Lamp Kit-001)', diam: 59, alt: 18 },
    e27: { nome: 'Soquete E27 (lâmpada comum)', furoAnel: 40.5, niple: 10.5, corpo: 40, altCorpo: 60, bulbo: 60, altBulbo: 110 },
    e14: { nome: 'Soquete E14 (lâmpada pequena)', furoAnel: 29, niple: 10.5, corpo: 30, altCorpo: 50, bulbo: 45, altBulbo: 85 }
};

// raio da cúpula na altura t (0 = embaixo, 1 = em cima) e ângulo a
export function raioCupula(p, a, t) {
    const Rb = p.diamBase / 2, Rt = p.diamTopo / 2;
    let R = Rb + (Rt - Rb) * t + (p.bojo || 0) * Math.sin(Math.PI * t);
    const giro = (p.torcao || 0) * Math.PI / 180 * t;
    const n = Math.max(3, Math.round(p.quantidade || 12)), A = (p.relevo || 0);
    const u = n * (a + giro);
    switch (p.padrao) {
        case 'ondas': R += A * Math.sin(u); break;
        case 'ripado': R += A * (Math.pow(Math.abs(Math.cos(u / 2)), 0.6) - 0.5) * 2; break;
        case 'facetado': {
            const seg = 2 * Math.PI / n, x = ((a + giro) % seg + seg) % seg - seg / 2;
            R = R * Math.cos(Math.PI / n) / Math.cos(x);
            break;
        }
        case 'gomos': R += A * (Math.abs(Math.sin(u / 2)) - 0.64) * 1.6; break;
    }
    return Math.max(4, R);
}

// sólido fechado: anéis de raio f(a,t) entre z0 e z1 (malha "estrela" em torno do eixo Z)
function solido(f, z0, z1, nA, nZ) {
    const v = [], tri = [];
    for (let i = 0; i <= nZ; i++) {
        const t = i / nZ, z = z0 + (z1 - z0) * t;
        for (let j = 0; j < nA; j++) { const a = j / nA * 2 * Math.PI, r = f(a, t); v.push(r * Math.cos(a), r * Math.sin(a), z); }
    }
    const cb = v.length / 3; v.push(0, 0, z0);
    const ct = v.length / 3; v.push(0, 0, z1);
    const id = (i, j) => i * nA + (j % nA);
    for (let i = 0; i < nZ; i++) for (let j = 0; j < nA; j++) {
        const a = id(i, j), b = id(i, j + 1), c = id(i + 1, j + 1), d = id(i + 1, j);
        tri.push(a, b, c, a, c, d);
    }
    for (let j = 0; j < nA; j++) { tri.push(cb, id(0, j + 1), id(0, j)); tri.push(ct, id(nZ, j), id(nZ, j + 1)); }
    return new W.Manifold(new W.Mesh({ numProp: 3, vertProperties: new Float32Array(v), triVerts: new Uint32Array(tri) }));
}

const sub = (a, b) => { const r = a.subtract(b); a.delete(); b.delete(); return r; };
const uni = (a, b) => { const r = a.add(b); a.delete(); b.delete(); return r; };

// p: parâmetros. Devolve { pecas: [{nome, m}], avisos: [] }
export function gerar(p) {
    const avisos = [];
    const H = p.altura, e = p.parede, nA = p.padrao === 'liso' ? 96 : 192, nZ = Math.max(24, Math.round(H / 1.5));
    const luz = LUZES[p.luz];
    const fOut = (a, t) => raioCupula(p, a, t);
    const fIn = (a, t) => Math.max(1, raioCupula(p, a, t) - e);
    const pecas = [];
    const pendente = p.modelo === 'pendente';

    // ---------------- cúpula
    let cup = solido(fOut, 0, H, nA, nZ);
    const topoFechado = pendente || p.topo === 'fechado';
    const zIn1 = topoFechado ? H - Math.max(e, 2.4) : H + 1;
    // parte de dentro (com um pouco além das bordas abertas)
    const inner = solido((a, t) => fIn(a, Math.min(1, Math.max(0, (-1 + (zIn1 + 1) * t) / H))), -1, zIn1, nA, nZ);
    cup = sub(cup, inner);
    if (pendente) {
        // furo no topo para o soquete (anel) ou para o cabo do kit LED
        const furo = p.luz === 'led' ? 8 : (p.fixacao === 'niple' ? luz.niple : (p.furoAnel || luz.furoAnel));
        cup = sub(cup, W.Manifold.cylinder(20, furo / 2, furo / 2, 64).translate([0, 0, H - 10]));
        if (p.luz === 'led') {
            // suporte do LED no teto da cúpula: anel em volta do disco + furos dos parafusos
            const D = p.ledDiam || luz.diam, h = p.ledAlt || luz.alt;
            const rIn = D / 2 + 0.7;
            let anel = W.Manifold.cylinder(Math.min(h, 10) + 0.0, rIn + 2, rIn + 2, 96).translate([0, 0, zIn1 - Math.min(h, 10)]);
            anel = sub(anel, W.Manifold.cylinder(30, rIn, rIn, 96).translate([0, 0, zIn1 - 20]));
            cup = uni(cup, anel);
        }
        const minR = Math.min(...[0, 0.25, 0.5].map(t => fIn(0, t)));
        const precisa = p.luz === 'led' ? (p.ledDiam || luz.diam) / 2 + 3 : luz.bulbo / 2 + 8;
        if (minR < precisa) avisos.push('A cúpula está apertada para a ' + (p.luz === 'led' ? 'luz do kit' : 'lâmpada') + ': aumente o diâmetro.');
        pecas.push({ nome: 'Cúpula', m: cup, virar: true });
        return { pecas, avisos };
    }

    // ---------------- luminária de mesa: base + cúpula encaixada num anel
    const folga = p.folga ?? 0.3;
    const rInBase = Math.min(...Array.from({ length: 36 }, (_, j) => fIn(j / 36 * 2 * Math.PI, 0)));
    const rAnelOut = rInBase - folga, rAnelIn = rAnelOut - 1.8, altAnel = 5;
    const hb = p.alturaBase;
    const fBase = (a) => fOut(a, 0) + (p.abaBase || 0);
    let base = solido((a) => fBase(a), 0, hb, nA, 2);
    // anel que segura a cúpula
    let anel = W.Manifold.cylinder(altAnel, rAnelOut, rAnelOut, 128).translate([0, 0, hb]);
    anel = sub(anel, W.Manifold.cylinder(altAnel + 2, rAnelIn, rAnelIn, 128).translate([0, 0, hb - 1]));
    base = uni(base, anel);
    // base oca por baixo (economiza filamento): fica só a casca, o tampo e,
    // no kit LED, uma coluna em volta do encaixe do disco
    if (hb > 8) {
        let oco = solido((a) => Math.max(2, fBase(a) - 3), -1, hb - 3, nA, 2);
        if (p.luz === 'led') {
            const D = p.ledDiam || luz.diam, h = p.ledAlt || luz.alt;
            const fundo = hb - (h + 0.3) - 4;
            if (fundo > 0) oco = sub(oco, W.Manifold.cylinder(hb, D / 2 + 0.7 + 2.4, D / 2 + 0.7 + 2.4, 128).translate([0, 0, fundo]));
            else { oco.delete(); oco = null; }
        } else {
            // coluna maciça em volta do furo do soquete
            const furo = p.fixacao === 'niple' ? luz.niple : (p.furoAnel || luz.furoAnel);
            oco = sub(oco, W.Manifold.cylinder(hb + 2, furo / 2 + 3, furo / 2 + 3, 96).translate([0, 0, -2]));
        }
        if (oco) base = sub(base, oco);
    }
    if (p.luz === 'led') {
        const D = p.ledDiam || luz.diam, h = p.ledAlt || luz.alt;
        if (rAnelIn < D / 2 + 2) avisos.push('A base está pequena para o kit LED (Ø' + D + ' mm): aumente o diâmetro de baixo da cúpula para uns ' + Math.ceil(D + 2 * (e + folga + 4)) + ' mm.');
        const rb = D / 2 + 0.7;
        base = sub(base, W.Manifold.cylinder(h + 0.3 + 10, rb, rb, 128).translate([0, 0, hb - (h + 0.3)]));
        // canal do cabo (sai pela lateral, por cima, e desce pela parte oca)
        const largCabo = 5.2;
        base = sub(base, W.Manifold.cube([200, largCabo, h + 0.3 + 1], false).translate([0, -largCabo / 2, hb - (h + 0.3)]));
        // furos dos parafusos (28 mm entre eles)
        for (const sx of [-14, 14]) base = sub(base, W.Manifold.cylinder(3.6, 1.3, 1.3, 24).translate([sx, 0, hb - (h + 0.3) - 3.5]));
        if (hb < h + 6) avisos.push('Base baixa demais para o kit LED: use pelo menos ' + Math.ceil(h + 6) + ' mm.');
    } else {
        // soquete em pé no centro da base: furo do niple (M10) ou do anel
        const furo = p.fixacao === 'niple' ? luz.niple : (p.furoAnel || luz.furoAnel);
        base = sub(base, W.Manifold.cylinder(hb + 10, furo / 2, furo / 2, 96).translate([0, 0, -1]));
        if (p.fixacao !== 'niple') {
            // apoio em volta do furo do anel
        }
        // saída do cabo por baixo, na lateral
        base = sub(base, W.Manifold.cube([200, 7, 6], false).translate([0, -3.5, -1]));
        const rMin = Math.min(...[0.15, 0.35, 0.6].map(t => fIn(0, t)));
        if (rMin < luz.bulbo / 2 + 8) avisos.push('A cúpula está apertada para a lâmpada (Ø' + luz.bulbo + ' mm): aumente o diâmetro.');
        if (H < luz.altCorpo + luz.altBulbo - 20) avisos.push('A cúpula está baixa: a lâmpada vai aparecer por cima (precisa uns ' + (luz.altCorpo + luz.altBulbo - 20) + ' mm).');
    }
    pecas.push({ nome: 'Base', m: base });
    pecas.push({ nome: 'Cúpula', m: cup.translate([0, 0, hb]) });
    cup.delete();
    return { pecas, avisos };
}

export function triangulos(m) {
    const mesh = m.getMesh(), np = mesh.numProp, v = mesh.vertProperties, t = mesh.triVerts;
    const out = new Float32Array(t.length * 3);
    for (let i = 0; i < t.length; i++) { const o = t[i] * np; out[i * 3] = v[o]; out[i * 3 + 1] = v[o + 1]; out[i * 3 + 2] = v[o + 2]; }
    return out;
}
