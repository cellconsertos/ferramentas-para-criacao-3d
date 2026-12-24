// exportar.js - arquivos para o laser: SVG, DXF (R12) e PDF, em milímetros e na escala 1:1
// camadas: CORTE (vermelho) e DOBRA (azul)
const MARGEM = 5;
const n3 = v => (Math.round(v * 1000) / 1000).toString();

function limites(l) {
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    for (const pl of [...l.corte, ...l.dobra]) for (const q of pl) { a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0]); d = Math.max(d, q[1]); }
    if (!isFinite(a)) { a = b = 0; c = d = 10; }
    return { x0: a - MARGEM, y0: b - MARGEM, w: c - a + 2 * MARGEM, h: d - b + 2 * MARGEM };
}

export function svg(l) {
    const B = limites(l);
    const X = x => n3(x - B.x0), Y = y => n3(B.y0 + B.h - y);
    const caminho = pl => '<path d="M' + pl.map(q => X(q[0]) + ' ' + Y(q[1])).join(' L') + '"/>';
    const grupo = (id, cor, pls) => `<g id="${id}" inkscape:groupmode="layer" inkscape:label="${id}" fill="none" stroke="${cor}" stroke-width="0.1" stroke-linecap="round" stroke-linejoin="round">\n${pls.map(caminho).join('\n')}\n</g>`;
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${n3(B.w)}mm" height="${n3(B.h)}mm" viewBox="0 0 ${n3(B.w)} ${n3(B.h)}">
${grupo('CORTE', '#FF0000', l.corte)}
${l.dobra.length ? grupo('DOBRA', '#0000FF', l.dobra) : ''}
</svg>
`;
}

export function dxf(l) {
    const B = limites(l);
    const o = [];
    const p = (c, v) => o.push(String(c), String(v));
    p(0, 'SECTION'); p(2, 'HEADER'); p(9, '$ACADVER'); p(1, 'AC1009'); p(9, '$INSUNITS'); p(70, 4);
    p(9, '$EXTMIN'); p(10, 0); p(20, 0); p(9, '$EXTMAX'); p(10, n3(B.w)); p(20, n3(B.h)); p(0, 'ENDSEC');
    p(0, 'SECTION'); p(2, 'TABLES');
    p(0, 'TABLE'); p(2, 'LTYPE'); p(70, 1); p(0, 'LTYPE'); p(2, 'CONTINUOUS'); p(70, 0); p(3, 'Solid line'); p(72, 65); p(73, 0); p(40, 0); p(0, 'ENDTAB');
    p(0, 'TABLE'); p(2, 'LAYER'); p(70, 2);
    for (const [nome, cor] of [['CORTE', 1], ['DOBRA', 5]]) { p(0, 'LAYER'); p(2, nome); p(70, 0); p(62, cor); p(6, 'CONTINUOUS'); }
    p(0, 'ENDTAB'); p(0, 'ENDSEC');
    p(0, 'SECTION'); p(2, 'ENTITIES');
    for (const [nome, pls] of [['CORTE', l.corte], ['DOBRA', l.dobra]]) for (const pl of pls) for (let i = 0; i + 1 < pl.length; i++) {
        p(0, 'LINE'); p(8, nome);
        p(10, n3(pl[i][0] - B.x0)); p(20, n3(pl[i][1] - B.y0)); p(30, 0);
        p(11, n3(pl[i + 1][0] - B.x0)); p(21, n3(pl[i + 1][1] - B.y0)); p(31, 0);
    }
    p(0, 'ENDSEC'); p(0, 'EOF');
    return o.join('\r\n') + '\r\n';
}

export function pdf(l) {
    const B = limites(l), k = 72 / 25.4;
    const W = B.w * k, H = B.h * k;
    const X = x => ((x - B.x0) * k).toFixed(3), Y = y => ((y - B.y0) * k).toFixed(3);
    let s = '0.283 w 1 J 1 j\n';
    for (const [cor, pls] of [['1 0 0 RG', l.corte], ['0 0 1 RG', l.dobra]]) {
        if (!pls.length) continue;
        s += cor + '\n';
        for (const pl of pls) s += pl.map((q, i) => X(q[0]) + ' ' + Y(q[1]) + (i ? ' l' : ' m')).join('\n') + '\nS\n';
    }
    const obj = [
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W.toFixed(3)} ${H.toFixed(3)}] /Contents 4 0 R /Resources << >> >>`,
        `<< /Length ${s.length} >>\nstream\n${s}endstream`
    ];
    let out = '%PDF-1.4\n';
    const pos = [];
    obj.forEach((c, i) => { pos.push(out.length); out += `${i + 1} 0 obj\n${c}\nendobj\n`; });
    const xref = out.length;
    out += `xref\n0 ${obj.length + 1}\n0000000000 65535 f \n` + pos.map(v => String(v).padStart(10, '0') + ' 00000 n \n').join('');
    out += `trailer\n<< /Size ${obj.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    return out;
}

export function baixar(conteudo, nome, tipo) {
    const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    const a = document.createElement('a');
    a.href = url; a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
}
