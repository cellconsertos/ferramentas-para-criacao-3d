// exportar.js - gera arquivos STL (binário) e 3MF (com partes nomeadas)
// partes: [{ nome, posicoes: Float32Array }]  (triângulos soltos x,y,z em mm, Z para cima)

export function stlBinario(partes) {
    const total = partes.reduce((s, p) => s + p.posicoes.length / 9, 0);
    const buf = new ArrayBuffer(84 + total * 50);
    const dv = new DataView(buf);
    const cab = 'Letra com nome - gerado localmente';
    for (let i = 0; i < 80; i++) dv.setUint8(i, i < cab.length ? cab.charCodeAt(i) : 32);
    dv.setUint32(80, total, true);
    let o = 84;
    for (const { posicoes: v } of partes) {
        for (let i = 0; i < v.length; i += 9) {
            const ux = v[i + 3] - v[i], uy = v[i + 4] - v[i + 1], uz = v[i + 5] - v[i + 2];
            const wx = v[i + 6] - v[i], wy = v[i + 7] - v[i + 1], wz = v[i + 8] - v[i + 2];
            let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
            const l = Math.hypot(nx, ny, nz) || 1;
            dv.setFloat32(o, nx / l, true); dv.setFloat32(o + 4, ny / l, true); dv.setFloat32(o + 8, nz / l, true);
            o += 12;
            for (let k = 0; k < 9; k++) { dv.setFloat32(o, v[i + k], true); o += 4; }
            dv.setUint16(o, 0, true); o += 2;
        }
    }
    return new Blob([buf], { type: 'model/stl' });
}

// ---------------------------------------------------------------- 3MF
const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const num = x => (Math.round(x * 10000) / 10000).toString();

function malhaXML(id, nome, v) {
    const mapa = new Map(), vertices = [], tri = [];
    const indice = (x, y, z) => {
        const k = num(x) + ',' + num(y) + ',' + num(z);
        let i = mapa.get(k);
        if (i === undefined) { i = vertices.length; mapa.set(k, i); vertices.push(`<vertex x="${num(x)}" y="${num(y)}" z="${num(z)}"/>`); }
        return i;
    };
    for (let i = 0; i < v.length; i += 9) {
        const a = indice(v[i], v[i + 1], v[i + 2]);
        const b = indice(v[i + 3], v[i + 4], v[i + 5]);
        const c = indice(v[i + 6], v[i + 7], v[i + 8]);
        if (a !== b && b !== c && a !== c) tri.push(`<triangle v1="${a}" v2="${b}" v3="${c}"/>`);
    }
    return `<object id="${id}" name="${esc(nome)}" type="model"><mesh><vertices>${vertices.join('')}</vertices><triangles>${tri.join('')}</triangles></mesh></object>`;
}

// objetos: [{ nome, partes: [{ nome, posicoes }] }] - cada objeto vira um objeto
// separado no Bambu Studio (com as partes dentro); tudo centralizado na mesa.
export function arquivo3MF(objetos) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const o of objetos) for (const p of o.partes) {
        const v = p.posicoes;
        for (let i = 0; i < v.length; i += 3) {
            if (v[i] < x0) x0 = v[i]; if (v[i] > x1) x1 = v[i];
            if (v[i + 1] < y0) y0 = v[i + 1]; if (v[i + 1] > y1) y1 = v[i + 1];
        }
    }
    const tx = 128 - (x0 + x1) / 2, ty = 128 - (y0 + y1) / 2;
    const recursos = [], itens = [];
    let id = 1;
    for (const o of objetos) {
        const comps = [];
        for (const p of o.partes) {
            if (!p.posicoes.length) continue;
            recursos.push(malhaXML(id, p.nome, p.posicoes));
            comps.push(`<component objectid="${id}"/>`);
            id++;
        }
        if (!comps.length) continue;
        recursos.push(`<object id="${id}" name="${esc(o.nome)}" type="model"><components>${comps.join('')}</components></object>`);
        itens.push(`<item objectid="${id}" transform="1 0 0 0 1 0 0 0 1 ${num(tx)} ${num(ty)} 0"/>`);
        id++;
    }
    const modelo =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<model unit="millimeter" xml:lang="pt-BR" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">' +
        '<metadata name="Application">Gerador Letra com Nome</metadata>' +
        '<resources>' + recursos.join('') + '</resources>' +
        '<build>' + itens.join('') + '</build>' +
        '</model>';
    const tipos =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
        '<Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>' +
        '</Types>';
    const rels =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>' +
        '</Relationships>';
    return zipSemCompressao([
        ['[Content_Types].xml', tipos],
        ['_rels/.rels', rels],
        ['3D/3dmodel.model', modelo],
    ], 'model/3mf');
}

// ---------------------------------------------------------------- ZIP (sem compressão)
const TABELA_CRC = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
        t[n] = c >>> 0;
    }
    return t;
})();
function crc32(b) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < b.length; i++) c = TABELA_CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
}

function zipSemCompressao(arquivos, tipo) {
    const enc = new TextEncoder();
    const partes = [], central = [];
    let pos = 0;
    for (const [nome, conteudo] of arquivos) {
        const n = enc.encode(nome), d = enc.encode(conteudo), crc = crc32(d);
        const loc = new DataView(new ArrayBuffer(30));
        loc.setUint32(0, 0x04034b50, true); loc.setUint16(4, 20, true); loc.setUint16(6, 0x0800, true);
        loc.setUint16(8, 0, true); loc.setUint32(14, crc, true);
        loc.setUint32(18, d.length, true); loc.setUint32(22, d.length, true); loc.setUint16(26, n.length, true);
        partes.push(loc, n, d);
        const cen = new DataView(new ArrayBuffer(46));
        cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true);
        cen.setUint16(8, 0x0800, true); cen.setUint32(16, crc, true);
        cen.setUint32(20, d.length, true); cen.setUint32(24, d.length, true); cen.setUint16(28, n.length, true);
        cen.setUint32(42, pos, true);
        central.push(cen, n);
        pos += 30 + n.length + d.length;
    }
    const tamCentral = central.reduce((s, x) => s + x.byteLength, 0);
    const fim = new DataView(new ArrayBuffer(22));
    fim.setUint32(0, 0x06054b50, true);
    fim.setUint16(8, arquivos.length, true); fim.setUint16(10, arquivos.length, true);
    fim.setUint32(12, tamCentral, true); fim.setUint32(16, pos, true);
    return new Blob([...partes, ...central, fim], { type: tipo });
}

export function baixar(blob, nomeArquivo) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nomeArquivo;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
}
