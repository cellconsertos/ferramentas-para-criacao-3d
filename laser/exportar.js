// exportar.js - arquivos para o laser: SVG, DXF (R12) e PDF, em milímetros e na escala 1:1
// camadas separadas por cor: CORTE (vermelho), DOBRA (azul) e GRAVACAO (preto)
// l = { corte: [polilinhas], dobra: [polilinhas], grav?: { vet: [{pts, regra}], img: [{png, jpeg, A, t, w, h}], contornoImg: [pts] } }
const MARGEM = 5;
const n3 = v => (Math.round(v * 1000) / 1000).toString();

// cantos de uma imagem (A = matriz 2x2 da arte para a folha, t = deslocamento)
const cantos = im => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => { const x = sx * im.w / 2, y = sy * im.h / 2; return [im.A[0] * x + im.A[1] * y + im.t[0], im.A[2] * x + im.A[3] * y + im.t[1]]; });
function limites(l) {
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    const pts = [...l.corte, ...l.dobra];
    if (l.grav) { pts.push(...l.grav.vet.map(v => v.pts), ...l.grav.img.map(cantos)); }
    for (const pl of pts) for (const q of pl) { a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0]); d = Math.max(d, q[1]); }
    if (!isFinite(a)) { a = b = 0; c = d = 10; }
    return { x0: a - MARGEM, y0: b - MARGEM, w: c - a + 2 * MARGEM, h: d - b + 2 * MARGEM };
}
const temGrav = l => l.grav && (l.grav.vet.length || l.grav.img.length);

export function svg(l) {
    const B = limites(l);
    const X = x => n3(x - B.x0), Y = y => n3(B.y0 + B.h - y);
    const caminho = pl => '<path d="M' + pl.map(q => X(q[0]) + ' ' + Y(q[1])).join(' L') + '"/>';
    const camada = id => `id="${id}" inkscape:groupmode="layer" inkscape:label="${id}"`;
    const grupo = (id, cor, pls) => `<g ${camada(id)} fill="none" stroke="${cor}" stroke-width="0.1" stroke-linecap="round" stroke-linejoin="round">\n${pls.map(caminho).join('\n')}\n</g>`;
    let grav = '';
    if (temGrav(l)) {
        // vetores juntos por regra de preenchimento; imagens com a matriz da folha (eixo y do SVG para baixo)
        const vet = ['nonzero', 'evenodd'].map(r => {
            const v = l.grav.vet.filter(x => x.regra === r);
            return v.length ? `<path fill-rule="${r}" d="${v.map(x => 'M' + x.pts.map(q => X(q[0]) + ' ' + Y(q[1])).join(' L') + ' Z').join(' ')}"/>` : '';
        }).join('\n');
        const imgs = l.grav.img.map(im => {
            const [a00, a01, a10, a11] = im.A, [tx, ty] = im.t, w = im.w, h = im.h, Y0 = B.y0 + B.h;
            const m = [a00 * w, -a10 * w, -a01 * h, a11 * h, a00 * -w / 2 + a01 * h / 2 + tx - B.x0, Y0 - (a10 * -w / 2 + a11 * h / 2 + ty)];
            return `<image x="0" y="0" width="1" height="1" preserveAspectRatio="none" transform="matrix(${m.map(n3).join(' ')})" href="${im.png}" xlink:href="${im.png}"/>`;
        }).join('\n');
        grav = `<g ${camada('GRAVACAO')} fill="#000000" stroke="#000000" stroke-width="0.1">\n${vet}\n${imgs}\n</g>`;
    }
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg"${grav ? ' xmlns:xlink="http://www.w3.org/1999/xlink"' : ''} xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${n3(B.w)}mm" height="${n3(B.h)}mm" viewBox="0 0 ${n3(B.w)} ${n3(B.h)}">
${grupo('CORTE', '#FF0000', l.corte)}
${l.dobra.length ? grupo('DOBRA', '#0000FF', l.dobra) : ''}
${grav ? grav + '\n' : ''}</svg>
`;
}

// DXF não guarda imagem: a gravação em raster vai como contorno da imagem
export function dxf(l) {
    const B = limites(l);
    const o = [];
    const p = (c, v) => o.push(String(c), String(v));
    const g = temGrav(l);
    p(0, 'SECTION'); p(2, 'HEADER'); p(9, '$ACADVER'); p(1, 'AC1009'); p(9, '$INSUNITS'); p(70, 4);
    p(9, '$EXTMIN'); p(10, 0); p(20, 0); p(9, '$EXTMAX'); p(10, n3(B.w)); p(20, n3(B.h)); p(0, 'ENDSEC');
    p(0, 'SECTION'); p(2, 'TABLES');
    p(0, 'TABLE'); p(2, 'LTYPE'); p(70, 1); p(0, 'LTYPE'); p(2, 'CONTINUOUS'); p(70, 0); p(3, 'Solid line'); p(72, 65); p(73, 0); p(40, 0); p(0, 'ENDTAB');
    const camadas = [['CORTE', 1], ['DOBRA', 5]]; if (g) camadas.push(['GRAVACAO', 7]);
    p(0, 'TABLE'); p(2, 'LAYER'); p(70, camadas.length);
    for (const [nome, cor] of camadas) { p(0, 'LAYER'); p(2, nome); p(70, 0); p(62, cor); p(6, 'CONTINUOUS'); }
    p(0, 'ENDTAB'); p(0, 'ENDSEC');
    p(0, 'SECTION'); p(2, 'ENTITIES');
    const grupos = [['CORTE', l.corte], ['DOBRA', l.dobra]];
    if (g) grupos.push(['GRAVACAO', [...l.grav.vet.map(v => [...v.pts, v.pts[0]]), ...(l.grav.contornoImg || []).map(v => [...v, v[0]])]]);
    for (const [nome, pls] of grupos) for (const pl of pls) for (let i = 0; i + 1 < pl.length; i++) {
        p(0, 'LINE'); p(8, nome);
        p(10, n3(pl[i][0] - B.x0)); p(20, n3(pl[i][1] - B.y0)); p(30, 0);
        p(11, n3(pl[i + 1][0] - B.x0)); p(21, n3(pl[i + 1][1] - B.y0)); p(31, 0);
    }
    p(0, 'ENDSEC'); p(0, 'EOF');
    return o.join('\r\n') + '\r\n';
}

// PDF montado à mão; devolve bytes (as imagens JPEG entram como estão, com /DCTDecode)
export function pdf(l) {
    const B = limites(l), k = 72 / 25.4;
    const W = B.w * k, H = B.h * k;
    const X = x => ((x - B.x0) * k).toFixed(3), Y = y => ((y - B.y0) * k).toFixed(3);
    const imgs = temGrav(l) ? l.grav.img : [];
    let s = '';
    imgs.forEach((im, i) => {
        const [a00, a01, a10, a11] = im.A, [tx, ty] = im.t, w = im.w, h = im.h;
        const m = [k * a00 * w, k * a10 * w, k * a01 * h, k * a11 * h, k * (-a00 * w / 2 - a01 * h / 2 + tx - B.x0), k * (-a10 * w / 2 - a11 * h / 2 + ty - B.y0)];
        s += `q ${m.map(v => v.toFixed(4)).join(' ')} cm /Im${i + 1} Do Q\n`;
    });
    if (temGrav(l) && l.grav.vet.length) {
        s += '0 0 0 rg\n';
        for (const r of ['nonzero', 'evenodd']) {
            const v = l.grav.vet.filter(x => x.regra === r);
            if (!v.length) continue;
            for (const x of v) s += x.pts.map((q, i) => X(q[0]) + ' ' + Y(q[1]) + (i ? ' l' : ' m')).join('\n') + '\nh\n';
            s += r === 'evenodd' ? 'f*\n' : 'f\n';
        }
    }
    s += '0.283 w 1 J 1 j\n';
    for (const [cor, pls] of [['1 0 0 RG', l.corte], ['0 0 1 RG', l.dobra]]) {
        if (!pls.length) continue;
        s += cor + '\n';
        for (const pl of pls) s += pl.map((q, i) => X(q[0]) + ' ' + Y(q[1]) + (i ? ' l' : ' m')).join('\n') + '\nS\n';
    }
    const recursos = imgs.length ? `/XObject << ${imgs.map((im, i) => `/Im${i + 1} ${5 + i} 0 R`).join(' ')} >>` : '';
    const obj = [
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W.toFixed(3)} ${H.toFixed(3)}] /Contents 4 0 R /Resources << ${recursos ? recursos + " " : ""}>> >>`,
        `<< /Length ${s.length} >>\nstream\n${s}endstream`,
        ...imgs.map(im => `<< /Type /XObject /Subtype /Image /Width ${im.jpeg.w} /Height ${im.jpeg.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.jpeg.bytes.length} >>\nstream\n${im.jpeg.bytes}\nendstream`)
    ];
    let out = imgs.length ? '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n' : '%PDF-1.4\n';
    const pos = [];
    obj.forEach((c, i) => { pos.push(out.length); out += `${i + 1} 0 obj\n${c}\nendobj\n`; });
    const xref = out.length;
    out += `xref\n0 ${obj.length + 1}\n0000000000 65535 f \n` + pos.map(v => String(v).padStart(10, '0') + ' 00000 n \n').join('');
    out += `trailer\n<< /Size ${obj.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    if (!imgs.length) return out;
    const bytes = new Uint8Array(out.length);
    for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
    return bytes;
}

export function baixar(conteudo, nome, tipo) {
    const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    const a = document.createElement('a');
    a.href = url; a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
}
