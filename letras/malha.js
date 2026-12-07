// malha.js - extrusão de formas 2D em malhas 3D fechadas (prontas para fatiar)
//
// Para cada forma (contorno + furos):
//  1) triangula a tampa com o earcut do three.js (rápido, poucos triângulos) e
//     corrige "junções em T";
//  2) confere se a malha ficou fechada (cada aresta usada 1x em cada sentido);
//  3) se não ficou (acontece com muitos pontos alinhados), refaz a tampa pela
//     decomposição em faixas horizontais (trapézios), que é exata por construção.
import { ShapeUtils, Vector2 } from './vendor/three.module.js';

const areaAssinada = c => {
    let a = 0;
    for (let i = 0, n = c.length; i < n; i++) {
        const [x1, y1] = c[i], [x2, y2] = c[(i + 1) % n];
        a += x1 * y2 - x2 * y1;
    }
    return a / 2;
};

// ------------------------------------------------------------------ método 1: earcut
function criarGrade(pontos, cel) {
    const mapa = new Map();
    const chave = (i, j) => i * 100003 + j;
    pontos.forEach((p, idx) => {
        const k = chave(Math.floor(p[0] / cel), Math.floor(p[1] / cel));
        if (!mapa.has(k)) mapa.set(k, []);
        mapa.get(k).push(idx);
    });
    return (x0, y0, x1, y1) => {
        const r = [];
        for (let i = Math.floor(Math.min(x0, x1) / cel); i <= Math.floor(Math.max(x0, x1) / cel); i++)
            for (let j = Math.floor(Math.min(y0, y1) / cel); j <= Math.floor(Math.max(y0, y1) / cel); j++) {
                const l = mapa.get(chave(i, j));
                if (l) r.push(...l);
            }
        return r;
    };
}

function pontosNoSegmento(a, b, pontos, buscar) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
    if (!l2) return [];
    const achados = [];
    for (const idx of buscar(a[0], a[1], b[0], b[1])) {
        const p = pontos[idx];
        const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2;
        if (t <= 1e-9 || t >= 1 - 1e-9) continue;
        const cruz = (p[0] - a[0]) * dy - (p[1] - a[1]) * dx;
        if (Math.abs(cruz) / Math.sqrt(l2) > 1e-6) continue;
        achados.push([t, p]);
    }
    achados.sort((u, v) => u[0] - v[0]);
    const unicos = [];
    for (const [, p] of achados) {
        const u = unicos[unicos.length - 1];
        if (!u || u[0] !== p[0] || u[1] !== p[1]) unicos.push(p);
    }
    return unicos;
}

// devolve lista de polígonos convexos (cada um vira um leque) da tampa
function tampaEarcut(contorno, buracos) {
    const todos = [contorno, ...buracos].flat();
    const faces = ShapeUtils.triangulateShape(
        contorno.map(([x, y]) => new Vector2(x, y)),
        buracos.map(b => b.map(([x, y]) => new Vector2(x, y))));
    const buscar = criarGrade(todos, 2);
    const pecas = [];
    for (const [i, j, k] of faces) {
        let A = todos[i], B = todos[j], C = todos[k];
        const ar = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]);
        if (ar === 0) continue;
        if (ar < 0) [B, C] = [C, B];
        pecas.push([A, ...pontosNoSegmento(A, B, todos, buscar), B,
                    ...pontosNoSegmento(B, C, todos, buscar), C,
                    ...pontosNoSegmento(C, A, todos, buscar)]);
    }
    return pecas;
}

// ------------------------------------------------------------------ método 2: faixas
// arestas não horizontais; x da aresta numa altura y (exato nas pontas)
function xNa(e, y) {
    if (y === e.y0) return e.x0;
    if (y === e.y1) return e.x1;
    return e.x0 + (e.x1 - e.x0) * (y - e.y0) / (e.y1 - e.y0);
}

function prepararFaixas(contornos) {
    const arestas = [];
    const niveisSet = new Set();
    for (const c of contornos) for (let i = 0; i < c.length; i++) {
        const p = c[i], q = c[(i + 1) % c.length];
        niveisSet.add(p[1]);
        if (p[1] === q[1]) continue;
        const [a, b] = p[1] < q[1] ? [p, q] : [q, p];
        arestas.push({ x0: a[0], y0: a[1], x1: b[0], y1: b[1] });
    }
    const niveis = [...niveisSet].sort((a, b) => a - b);
    // pontos de quebra em cada nível: vértices + cruzamentos de arestas
    const quebras = new Map(niveis.map(y => [y, new Set()]));
    for (const c of contornos) for (const p of c) quebras.get(p[1]).add(p[0]);
    const indice = new Map(niveis.map((y, i) => [y, i]));
    for (const e of arestas) {
        for (let k = indice.get(e.y0) + 1; k < indice.get(e.y1); k++) quebras.get(niveis[k]).add(xNa(e, niveis[k]));
    }
    const quebrasOrd = new Map([...quebras].map(([y, s]) => [y, [...s].sort((a, b) => a - b)]));
    return { arestas, niveis, quebras: quebrasOrd, indice };
}

// pontos de quebra estritamente entre xa e xb na altura y (na ordem de xa para xb)
function entre(lista, xa, xb) {
    const r = [];
    const lo = Math.min(xa, xb), hi = Math.max(xa, xb);
    for (const x of lista) if (x > lo && x < hi) r.push(x);
    return xa <= xb ? r : r.reverse();
}

function tampaFaixas(dados) {
    const { arestas, niveis, quebras } = dados;
    const pecas = [];
    const ordenadas = arestas.slice().sort((a, b) => a.y0 - b.y0);
    let ponteiro = 0;
    let ativas = [];
    for (let k = 0; k < niveis.length - 1; k++) {
        const ya = niveis[k], yb = niveis[k + 1], ym = (ya + yb) / 2;
        while (ponteiro < ordenadas.length && ordenadas[ponteiro].y0 <= ya) ativas.push(ordenadas[ponteiro++]);
        ativas = ativas.filter(e => e.y1 > ya);
        const cruzam = ativas.filter(e => e.y0 <= ya && e.y1 >= yb)
            .map(e => ({ e, x: xNa(e, ym) }))
            .sort((u, v) => u.x - v.x);
        for (let i = 0; i + 1 < cruzam.length; i += 2) {
            const L = cruzam[i].e, R = cruzam[i + 1].e;
            const xl0 = xNa(L, ya), xr0 = xNa(R, ya), xl1 = xNa(L, yb), xr1 = xNa(R, yb);
            if (xl0 === xr0 && xl1 === xr1) continue;
            const poli = [[xl0, ya]];
            for (const x of entre(quebras.get(ya), xl0, xr0)) poli.push([x, ya]);
            if (xr0 !== xl0) poli.push([xr0, ya]);
            poli.push([xr1, yb]);
            for (const x of entre(quebras.get(yb), xr1, xl1)) poli.push([x, yb]);
            if (xl1 !== xr1) poli.push([xl1, yb]);
            pecas.push(poli);
        }
    }
    return pecas;
}

// paredes; se "dados" vier, divide cada aresta nos níveis/quebras das faixas
function paredes(contornos, z0, z1, tri, dados) {
    for (const c of contornos) {
        for (let n = 0; n < c.length; n++) {
            const p = c[n], q = c[(n + 1) % c.length];
            let pts = [p, q];
            if (dados) {
                if (p[1] === q[1]) {
                    pts = [p, ...entre(dados.quebras.get(p[1]), p[0], q[0]).map(x => [x, p[1]]), q];
                } else {
                    const e = p[1] < q[1] ? { x0: p[0], y0: p[1], x1: q[0], y1: q[1] } : { x0: q[0], y0: q[1], x1: p[0], y1: p[1] };
                    const ia = dados.indice.get(e.y0), ib = dados.indice.get(e.y1);
                    const meio = [];
                    for (let k = ia + 1; k < ib; k++) meio.push([xNa(e, dados.niveis[k]), dados.niveis[k]]);
                    if (p[1] > q[1]) meio.reverse();
                    pts = [p, ...meio, q];
                }
            }
            for (let i = 0; i + 1 < pts.length; i++) {
                const a = pts[i], b = pts[i + 1];
                tri([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1]);
                tri([a[0], a[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]);
            }
        }
    }
}

// leques (tampa de cima e de baixo) a partir de polígonos convexos anti-horários
function tampas(pecas, z0, z1, tri) {
    for (const poli of pecas) {
        if (poli.length === 3) {
            const [A, B, C] = poli;
            tri([A[0], A[1], z1], [B[0], B[1], z1], [C[0], C[1], z1]);
            tri([A[0], A[1], z0], [C[0], C[1], z0], [B[0], B[1], z0]);
            continue;
        }
        let gx = 0, gy = 0;
        for (const p of poli) { gx += p[0]; gy += p[1]; }
        gx /= poli.length; gy /= poli.length;
        for (let n = 0; n < poli.length; n++) {
            const p = poli[n], q = poli[(n + 1) % poli.length];
            if (p[0] === q[0] && p[1] === q[1]) continue;
            tri([gx, gy, z1], [p[0], p[1], z1], [q[0], q[1], z1]);
            tri([gx, gy, z0], [q[0], q[1], z0], [p[0], p[1], z0]);
        }
    }
}

// cada aresta precisa aparecer exatamente 1x em cada sentido
function fechada(v) {
    const m = new Map();
    const k = i => v[i] + ',' + v[i + 1] + ',' + v[i + 2];
    for (let i = 0; i < v.length; i += 9) {
        const a = k(i), b = k(i + 3), c = k(i + 6);
        for (const e of [a + '>' + b, b + '>' + c, c + '>' + a]) m.set(e, (m.get(e) || 0) + 1);
    }
    for (const [e, n] of m) {
        if (n !== 1) return false;
        const [x, y] = e.split('>');
        if (m.get(y + '>' + x) !== 1) return false;
    }
    return true;
}

// formas: [{contorno:[[x,y]], buracos:[[[x,y]]]}] em mm  ->  Float32Array de triângulos
// giro (opcional): {ang, mx, my} - gira e desloca o resultado (usado no fundo vazado)
export function extrudar(formas, z0, z1, giro = null) {
    const saida = [];
    for (const f of formas) {
        let contorno = f.contorno;
        if (contorno.length < 3) continue;
        if (areaAssinada(contorno) < 0) contorno = contorno.slice().reverse();          // externo: anti-horário
        const buracos = f.buracos.filter(b => b.length >= 3)
            .map(b => areaAssinada(b) > 0 ? b.slice().reverse() : b);                    // furos: horário
        const contornos = [contorno, ...buracos];

        let local = [];
        const tri = (a, b, c) => local.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
        let ok = false;
        try {
            tampas(tampaEarcut(contorno, buracos), z0, z1, tri);
            paredes(contornos, z0, z1, tri, null);
            ok = fechada(local);
        } catch { ok = false; }
        if (!ok) {
            local = [];
            const dados = prepararFaixas(contornos);
            tampas(tampaFaixas(dados), z0, z1, tri);
            paredes(contornos, z0, z1, tri, dados);
        }
        for (let i = 0; i < local.length; i++) saida.push(local[i]);
    }
    if (giro) {
        const co = Math.cos(giro.ang), si = Math.sin(giro.ang);
        for (let i = 0; i < saida.length; i += 3) {
            const x = saida[i], y = saida[i + 1];
            saida[i] = x * co - y * si + giro.mx;
            saida[i + 1] = x * si + y * co + giro.my;
        }
    }
    return new Float32Array(saida);
}
