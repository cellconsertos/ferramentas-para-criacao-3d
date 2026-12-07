// nucleo.js - geometria da aba Corte (sem tela): cortes retos, com formato
// (zigue-zague, ondas, dentes), cortes desenhados à mão e encaixes.
// Usa a biblioteca Manifold (WASM) para cortes e operações sólidas.

let W = null; // módulo Manifold

export async function iniciarGeometria(fabrica, opcoes) {
    if (W) return W;
    W = await fabrica(opcoes);
    W.setup();
    return W;
}

// Vistas: em cada vista o corte é desenhado num plano 2D (eixos a e b, em mm)
// e "atravessa" a peça na direção d.
export const VISTAS = {
    frente: { a: 0, b: 2, d: 1, nome: 'Frente' },
    lado: { a: 1, b: 2, d: 0, nome: 'Lado' },
    topo: { a: 0, b: 1, d: 2, nome: 'Topo' }
};

// ------------------------------------------------------------ malhas
export function manifoldDeTriangulos(pos) {
    // junta vértices repetidos (STL vem com triângulos soltos)
    const mapa = new Map(), verts = [], tri = new Uint32Array(pos.length / 3);
    const q = x => Math.round(x * 1e4);
    for (let i = 0, t = 0; i < pos.length; i += 3, t++) {
        const k = q(pos[i]) + ',' + q(pos[i + 1]) + ',' + q(pos[i + 2]);
        let id = mapa.get(k);
        if (id === undefined) { id = verts.length / 3; mapa.set(k, id); verts.push(pos[i], pos[i + 1], pos[i + 2]); }
        tri[t] = id;
    }
    // tira triângulos degenerados
    const bons = [];
    for (let i = 0; i < tri.length; i += 3) {
        const a = tri[i], b = tri[i + 1], c = tri[i + 2];
        if (a !== b && b !== c && a !== c) bons.push(a, b, c);
    }
    const malha = new W.Mesh({ numProp: 3, vertProperties: new Float32Array(verts), triVerts: new Uint32Array(bons) });
    malha.merge();
    const m = new W.Manifold(malha);
    const st = m.status();
    if (st !== 'NoError' && st !== 0 && m.isEmpty()) throw new Error('A peça tem furos ou falhas na malha (' + st + ').');
    if (m.isEmpty()) throw new Error('A peça tem furos ou falhas na malha. Tente consertar o arquivo no Bambu Studio (botão direito > Consertar modelo) e exportar de novo.');
    return m;
}

export function trianguloDeManifold(m) {
    const mesh = m.getMesh();
    const np = mesh.numProp, v = mesh.vertProperties, t = mesh.triVerts;
    const out = new Float32Array(t.length * 3);
    for (let i = 0; i < t.length; i++) {
        const o = t[i] * np;
        out[i * 3] = v[o]; out[i * 3 + 1] = v[o + 1]; out[i * 3 + 2] = v[o + 2];
    }
    return out;
}

export function limites(m) {
    const b = m.boundingBox();
    return { min: [b.min[0], b.min[1], b.min[2]], max: [b.max[0], b.max[1], b.max[2]] };
}

// ------------------------------------------------------------ linha do corte (2D)
// corte = { vista, tipo: 'reto'|'desenho', ... }
// reto: { eixo:'x'|'y'|'z', pos (mm, absoluto), angulo (graus), formato:'reto'|'zigue'|'ondas'|'dentes', altura, passo }
// desenho: { vista, pontos: [[a,b],...], suave: bool }

export function vistaDoCorte(c) {
    if (c.tipo === 'desenho') return c.vista;
    return c.eixo === 'y' ? 'lado' : 'frente';
}

// devolve { pontos: [[a,b]...], normal:[na,nb] (lado "A"), plano: bool, centro:[a,b], dir:[ta,tb] }
export function linhaDoCorte(c, lim) {
    const v = VISTAS[vistaDoCorte(c)];
    const a0 = lim.min[v.a], a1 = lim.max[v.a], b0 = lim.min[v.b], b1 = lim.max[v.b];
    const diag = Math.hypot(a1 - a0, b1 - b0) + 10;
    if (c.tipo === 'desenho') {
        let p = (c.pontos || []).slice();
        if (p.length < 2) return null;
        if (c.suave && p.length > 2) p = suavizar(p);
        const ini = p[0], dirC = unit(sub(p[p.length - 1], ini));
        if (!Number.isFinite(dirC[0]) || (dirC[0] === 0 && dirC[1] === 0)) return null;
        const nC = [-dirC[1], dirC[0]];
        // h(s): quanto a linha desenhada se afasta da reta entre o primeiro e o último ponto
        const h = s => {
            const q = add(ini, mul(dirC, s));
            let melhor = NaN;
            for (let i = 0; i < p.length - 1; i++) {
                const a = p[i], b = p[i + 1];
                const ea = dot2(sub(a, q), dirC), eb = dot2(sub(b, q), dirC);
                if ((ea > 0) === (eb > 0) && ea !== 0) continue;
                const t = ea / (ea - eb || 1e-9);
                const u = dot2(sub(a, q), nC) + t * (dot2(sub(b, q), nC) - dot2(sub(a, q), nC));
                if (!Number.isFinite(melhor) || Math.abs(u) < Math.abs(melhor)) melhor = u;
            }
            return melhor;
        };
        let amp = 0; for (const q of p) amp = Math.max(amp, Math.abs(dot2(sub(q, ini), nC)));
        return { pontos: p, plano: false, centro: ini, dir: dirC, normal: nC, h, amp };
    }
    // reto: a linha passa por (centro) com direção t; eixo diz qual coordenada é fixada
    let centro, ang = (c.angulo || 0) * Math.PI / 180, t;
    if (c.eixo === 'z') { centro = [(a0 + a1) / 2, c.pos]; t = [Math.cos(ang), Math.sin(ang)]; }
    else { centro = [c.pos, (b0 + b1) / 2]; t = [-Math.sin(ang), Math.cos(ang)]; }
    const n = [-t[1], t[0]];
    const L = diag;
    const pts = [];
    const f = funcaoFormato(c);
    const passoAmostra = f ? Math.max(0.4, Math.min(2, (c.passo || 10) / 16)) : L;
    for (let s = -L; s <= L + 1e-6; s += passoAmostra) {
        const h = f ? f(s) : 0;
        pts.push([centro[0] + t[0] * s + n[0] * h, centro[1] + t[1] * s + n[1] * h]);
    }
    return { pontos: pts, plano: !f, centro, dir: t, normal: n, h: f || (() => 0), amp: f ? (c.altura || 6) / 2 : 0 };
}

function funcaoFormato(c) {
    const A = (c.altura || 6) / 2, P = Math.max(2, c.passo || 12);
    switch (c.formato) {
        case 'zigue': return s => { const u = ((s / P) % 1 + 1) % 1; return A * (u < 0.5 ? 4 * u - 1 : 3 - 4 * u); };
        case 'ondas': return s => A * Math.sin(2 * Math.PI * s / P);
        case 'dentes': return s => { const u = ((s / P) % 1 + 1) % 1; return u < 0.5 ? A : -A; };
        default: return null;
    }
}

function suavizar(p) {
    // Catmull-Rom passando pelos pontos
    const out = [];
    for (let i = 0; i < p.length - 1; i++) {
        const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
        const n = Math.max(4, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 1.5));
        for (let k = 0; k < n; k++) {
            const t = k / n, t2 = t * t, t3 = t2 * t;
            const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
            out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
        }
    }
    out.push(p[p.length - 1]);
    return out;
}

// prolonga a linha nas pontas e fecha um polígono enorme de um lado ("lado A")
function poligonoLado(pontos, lim, v) {
    const a0 = lim.min[v.a], a1 = lim.max[v.a], b0 = lim.min[v.b], b1 = lim.max[v.b];
    const BIG = (Math.hypot(a1 - a0, b1 - b0) + 20) * 4;
    const p = pontos;
    const ini = p[0], fim = p[p.length - 1];
    const d0 = unit(sub(p[0], p[Math.min(1, p.length - 1)]));
    const d1 = unit(sub(fim, p[Math.max(0, p.length - 2)]));
    const corda = unit(sub(fim, ini));
    const n = [-corda[1], corda[0]];
    const e0 = add(ini, mul(d0, BIG)), e1 = add(fim, mul(d1, BIG));
    const poly = [e0, ...p, e1, add(e1, mul(n, BIG * 2)), add(e0, mul(n, BIG * 2))];
    return poly;
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];
const unit = a => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };

// matriz (coluna) que leva o espaço local (x,y,z) para o mundo: x->a, y->b, z->d
function matVista(v, desloc) {
    const m = new Array(16).fill(0);
    m[v.a] = 1; m[4 + v.b] = 1; m[8 + v.d] = 1; m[15] = 1;
    m[12 + v.d] = desloc || 0;
    return m;
}

function regiaoDoCorte(linha, vistaNome, lim) {
    const v = VISTAS[vistaNome];
    const poly = poligonoLado(linha.pontos, lim, v);
    const cs = W.CrossSection.ofPolygons([poly], 'NonZero');
    const prof = (lim.max[v.d] - lim.min[v.d]) + 40;
    const sol = cs.extrude(prof).transform(matVista(v, lim.min[v.d] - 20));
    cs.delete();
    return sol;
}

// ------------------------------------------------------------ encaixes
// ref plano em 3D: origem o, normal n (aponta para o lado A)
function plano3D(linha, vistaNome, lim) {
    const v = VISTAS[vistaNome];
    const o = [0, 0, 0], n = [0, 0, 0];
    o[v.a] = linha.centro[0]; o[v.b] = linha.centro[1]; o[v.d] = (lim.min[v.d] + lim.max[v.d]) / 2;
    // lado A = lado para onde o polígono foi fechado (normal da corda)
    n[v.a] = linha.normal[0]; n[v.b] = linha.normal[1];
    const t = [0, 0, 0]; t[v.a] = linha.dir[0]; t[v.b] = linha.dir[1];
    return { o, n, t, h: linha.h, amp: linha.amp || 0, plano: linha.plano };
}

function quadro(o, n) {
    // ez = n; ex qualquer perpendicular; ey = ez x ex
    const ez = n;
    let ref = Math.abs(ez[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    let ex = cross(ref, ez); ex = norm3(ex);
    const ey = cross(ez, ex);
    const M = [ex[0], ex[1], ex[2], 0, ey[0], ey[1], ey[2], 0, ez[0], ez[1], ez[2], 0, o[0], o[1], o[2], 1];
    // inversa (ortonormal): R^T, -R^T o
    const inv = [ex[0], ey[0], ez[0], 0, ex[1], ey[1], ez[1], 0, ex[2], ey[2], ez[2], 0,
        -dot(ex, o), -dot(ey, o), -dot(ez, o), 1];
    return { M, inv };
}
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm3 = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

function dentro(pt, polys) {
    let c = false;
    for (const p of polys) for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1];
        if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
}
function distBorda(pt, polys) {
    let d = Infinity;
    for (const p of polys) for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const ax = p[j][0], ay = p[j][1], bx = p[i][0], by = p[i][1];
        const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
        let t = ((pt[0] - ax) * dx + (pt[1] - ay) * dy) / l2; t = Math.max(0, Math.min(1, t));
        d = Math.min(d, Math.hypot(pt[0] - ax - t * dx, pt[1] - ay - t * dy));
    }
    return d;
}

// escolhe pontos para os conectores dentro de uma seção (já encolhida)
function pontosConectores(seccao, qtd, espaco, valida) {
    const polys = seccao.toPolygons().map(p => p.map(q => [q[0], q[1]]));
    if (!polys.length) return [];
    const b = seccao.bounds();
    const w = b.max[0] - b.min[0], h = b.max[1] - b.min[1];
    const N = 36, cand = [];
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
        const p = [b.min[0] + w * i / N, b.min[1] + h * j / N];
        if (dentro(p, polys)) cand.push({ p, d: distBorda(p, polys) });
    }
    if (!cand.length) return [];
    let n = qtd;
    if (!n) { // automático: pelo tamanho
        const area = Math.abs(seccao.area());
        n = area > 2500 ? 3 : area > 900 ? 2 : 1;
    }
    cand.sort((x, y) => y.d - x.d);
    let tentativas = 0;
    const ok = c => { if (!valida) return true; if (c.ok !== undefined) return c.ok; if (tentativas++ > 60) return (c.ok = false); return (c.ok = valida(c.p)); };
    const esc = [];
    for (const c of cand) { if (ok(c)) { esc.push(c.p); break; } if (tentativas > 60) break; }
    if (!esc.length) return [];
    while (esc.length < n) {
        const ordem = [];
        for (const c of cand) {
            if (c.ok === false) continue;
            const dm = Math.min(...esc.map(e => Math.hypot(e[0] - c.p[0], e[1] - c.p[1])));
            if (dm >= espaco) ordem.push({ c, sc: dm + c.d * 0.3 });
        }
        ordem.sort((x, y) => y.sc - x.sc);
        let achou = null;
        for (const o of ordem) { if (ok(o.c)) { achou = o.c.p; break; } if (tentativas > 60) break; }
        if (!achou) break;
        esc.push(achou);
    }
    return esc;
}

// perfil 2D do conector (centrado na origem), "r" = metade da largura
export function perfilConector(forma, r, enc = {}) {
    const CS = W.CrossSection;
    const poli = (n, raio, giro = 0) => { const p = []; for (let i = 0; i < n; i++) { const a = giro + i * 2 * Math.PI / n; p.push([raio * Math.cos(a), raio * Math.sin(a)]); } return CS.ofPolygons([p]); };
    const estrela = (n, raio, interno) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = Math.PI / 2 + i * Math.PI / n; const rr = i % 2 ? raio * interno : raio; p.push([rr * Math.cos(a), rr * Math.sin(a)]); } return CS.ofPolygons([p]); };
    switch (forma) {
        case 'quadrado': return CS.square([r * 2, r * 2], true);
        case 'sextavado': return poli(6, r / Math.cos(Math.PI / 6));
        case 'triangulo': return poli(3, r * 1.25, Math.PI / 2);
        case 'estrela': return estrela(5, r * 1.25, 0.5);
        case 'cruz': { const a = CS.square([r * 2.2, r * 0.9], true), b = CS.square([r * 0.9, r * 2.2], true); const u = a.add(b); a.delete(); b.delete(); return u; }
        case 'd': { const c = CS.circle(r, 32), q = CS.square([r * 2, r * 2], true).translate([0, r * 0.6]); const u = c.intersect(q); c.delete(); q.delete(); return u; }
        case 'personalizado': {
            const n = Math.max(3, Math.min(12, Math.round(enc.lados || 6)));
            return enc.pontas ? estrela(n, r * 1.2, Math.max(0.25, Math.min(0.9, (enc.miolo || 55) / 100))) : poli(n, r / Math.cos(Math.PI / n), Math.PI / 2);
        }
        default: return CS.circle(r, 32); // redondo e cônico
    }
}

// aplica encaixes entre A (lado +n) e B (lado -n). Devolve { A, B, extras:[], aviso }
function aplicarEncaixe(A, B, original, pl, enc) {
    const tipo = enc.tipo || 'nenhum';
    if (tipo === 'nenhum') return { A, B, extras: [] };
    const r = (enc.diametro || 5) / 2, D = enc.profundidade || 6, folga = enc.folga ?? 0.2;
    const { M, inv } = quadro(pl.o, pl.n);
    const local = original.transform(inv);
    const sec = local.slice(0);
    local.delete();
    const comps = sec.decompose();
    let corteA = [], somaB = [], extras = [], aviso = '';
    for (const comp of comps) {
        if (tipo === 'andorinha' && !pl.plano) { aviso = 'Rabo de andorinha só funciona em corte reto liso; use plug ou pino neste corte.'; continue; }
        if (tipo === 'andorinha') {
            const bb = comp.bounds();
            const longoX = (bb.max[0] - bb.min[0]) >= (bb.max[1] - bb.min[1]);
            const larg = enc.diametro || 8;
            const interior = comp.offset(-(larg / 2 + 1.2), 'Miter');
            const pts = pontosConectores(interior, 1, 0);
            interior.delete();
            if (!pts.length) { aviso = 'Uma parte do corte é fina demais para o encaixe.'; continue; }
            const c = pts[0];
            const k = Math.tan(15 * Math.PI / 180) * D;
            const trap = (f, z1) => W.CrossSection.ofPolygons([[
                [-larg / 2 - f, -1], [larg / 2 + f, -1], [larg / 2 + k + f, z1], [-larg / 2 - k - f, z1]]]);
            const comprimento = Math.hypot(bb.max[0] - bb.min[0], bb.max[1] - bb.min[1]) * 3 + 20;
            // prisma em (u,v,w) -> (y,z,x) ou (x,z,y)
            const orienta = longoX
                ? [0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, c[1], 0, 1]   // u->y, v->z, w->x
                : [1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, c[0], 0, 0, 1];  // u->x, v->z, w->-y
            const ajusta = longoX ? [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] : null;
            const tc = trap(0, D - 0.3);
            const chave0 = tc.extrude(comprimento, 0, 0, [1, 1], true).transform(orienta);
            tc.delete();
            const limite = comp.extrude(D + 1).translate([0, 0, -1]);
            const chave = chave0.intersect(limite);
            chave0.delete(); limite.delete();
            const ts = trap(folga, D + folga);
            const rasgo = ts.extrude(comprimento, 0, 0, [1, 1], true).transform(orienta);
            ts.delete();
            void ajusta;
            somaB.push(chave.transform(M)); chave.delete();
            corteA.push(rasgo.transform(M)); rasgo.delete();
            continue;
        }
        const margem = r + Math.max(1.2, r * 0.5);
        const interior = comp.offset(-margem, 'Round');
        // em corte com formato (zigue-zague, ondas, desenhado) a superfície não é plana:
        // o conector vai até a superfície real e só vale se couber inteiro dentro da peça
        const plano = pl.plano;
        const amp = pl.amp || 0;
        const altura = p2 => {
            if (plano) return 0;
            const w = [M[0] * p2[0] + M[4] * p2[1] + M[12], M[1] * p2[0] + M[5] * p2[1] + M[13], M[2] * p2[0] + M[6] * p2[1] + M[14]];
            const sPos = (w[0] - pl.o[0]) * pl.t[0] + (w[1] - pl.o[1]) * pl.t[1] + (w[2] - pl.o[2]) * pl.t[2];
            return pl.h(sPos);
        };
        const cabe = p2 => {
            if (plano) return true;
            const hz = altura(p2);
            if (!Number.isFinite(hz)) return false;
            const z0 = hz - (tipo === 'pino' ? D : amp + 2), z1 = hz + D;
            const teste0 = W.Manifold.cylinder(z1 - z0, r + 0.8, r + 0.8, 16).translate([p2[0], p2[1], z0]);
            const teste = teste0.transform(M); teste0.delete();
            const dentroPeca = teste.intersect(original);
            const ok = !dentroPeca.isEmpty() && dentroPeca.volume() >= teste.volume() * 0.97;
            teste.delete(); dentroPeca.delete();
            return ok;
        };
        const pts = pontosConectores(interior, enc.quantidade || 0, r * 2 + 4, cabe);
        interior.delete();
        if (!pts.length) { aviso = 'Uma parte do corte é fina demais para o encaixe (diminua o diâmetro ou a profundidade).'; continue; }
        for (const p of pts) {
            const hz = altura(p);
            const em = (sol) => { const s = sol.translate([p[0], p[1], 0]); const w = s.transform(M); s.delete(); sol.delete(); return w; };
            const base = plano ? -1 : -(amp + 2); // o plug começa dentro da peça de baixo
            const forma = enc.forma || (tipo === 'quadrado' ? 'quadrado' : 'redondo');
            const conico = forma === 'conico';
            const prof = perfilConector(forma, r, enc);
            const furo = folga > 0 ? prof.offset(folga, 'Round') : prof.offset(0);
            const topo = conico ? 0.7 : 1; // cônico afina na ponta
            if (tipo === 'pino') {
                // pino solto: furo dos dois lados + pino separado
                if (conico) {
                    const metade = (sec2, h) => { const a = sec2.extrude(h, 0, 0, [topo, topo]); const b = a.mirror([0, 0, 1]); const u = a.add(b); a.delete(); b.delete(); return u; };
                    corteA.push(em(metade(furo, D + folga).translate([0, 0, hz])));
                    extras.push(em(metade(prof, D - 0.3).translate([0, 0, hz])));
                } else {
                    corteA.push(em(furo.extrude(D * 2 + folga * 2, 0, 0, [1, 1], true).translate([0, 0, hz])));
                    extras.push(em(prof.extrude(D * 2 - 0.6, 0, 0, [1, 1], true).translate([0, 0, hz])));
                }
            } else {
                // plug preso na peça de baixo, entra no furo da de cima
                const embaixo = hz - base; // parte que fica dentro da peça de baixo
                const plug = prof.extrude(embaixo).translate([0, 0, base]);
                const ponta = prof.extrude(D - 0.3, 0, 0, [topo, topo]).translate([0, 0, hz]);
                const plugTodo = plug.add(ponta); plug.delete(); ponta.delete();
                somaB.push(em(plugTodo));
                const f1 = furo.extrude(embaixo).translate([0, 0, base]);
                const f2 = furo.extrude(D, 0, 0, [topo, topo]).translate([0, 0, hz]);
                const furoTodo = f1.add(f2); f1.delete(); f2.delete();
                corteA.push(em(furoTodo));
            }
            prof.delete(); furo.delete();
        }
    }
    comps.forEach(c => c.delete()); sec.delete();
    if (tipo === 'pino') {
        // furo nos dois lados
        for (const f of corteA) { const a2 = A.subtract(f), b2 = B.subtract(f); A.delete(); B.delete(); A = a2; B = b2; f.delete(); }
        return { A, B, extras, aviso };
    }
    for (const s of somaB) { const b2 = B.add(s); B.delete(); B = b2; }
    for (const f of corteA) { const a2 = A.subtract(f); A.delete(); A = a2; }
    // o plug não pode sair do lado A se a peça for fina: apara o plug pela peça original + profundidade
    somaB.forEach(s => s.delete()); corteA.forEach(f => f.delete());
    return { A, B, extras, aviso };
}

// ------------------------------------------------------------ cortar tudo
// pecas: [{ m: Manifold, nome }]; cortes: lista; devolve { pecas, avisos }
export function aplicarCortes(original, cortes) {
    const lim = limites(original);
    let pecas = [{ m: original.translate([0, 0, 0]), nome: 'Peça' }];
    const avisos = [];
    cortes.forEach((c, ci) => {
        if (c.desligado) return;
        const linha = linhaDoCorte(c, lim);
        if (!linha) return;
        const vn = vistaDoCorte(c);
        const reg = regiaoDoCorte(linha, vn, lim);
        const novas = [];
        for (const p of pecas) {
            if (p.pino) { novas.push(p); continue; }
            let A = p.m.intersect(reg), B = p.m.subtract(reg);
            const vA = A.isEmpty() ? 0 : A.volume(), vB = B.isEmpty() ? 0 : B.volume();
            if (vA < 0.5 || vB < 0.5) { A.delete(); B.delete(); novas.push(p); continue; }
            if (linha.centro && c.encaixe && c.encaixe.tipo !== 'nenhum') {
                const pl = plano3D(linha, vn, lim);
                const r = aplicarEncaixe(A, B, p.m, pl, c.encaixe);
                A = r.A; B = r.B;
                if (r.aviso) avisos.push('Corte ' + (ci + 1) + ': ' + r.aviso);
                r.extras.forEach(e => novas.push({ m: e, nome: 'Pino', pino: true }));
            }
            p.m.delete();
            novas.push({ m: A, nome: 'Peça' }, { m: B, nome: 'Peça' });
        }
        reg.delete();
        pecas = novas;
    });
    // separa pedaços soltos em peças diferentes
    const finais = [];
    for (const p of pecas) {
        const partes = p.m.decompose();
        p.m.delete();
        for (const q of partes) {
            if (q.isEmpty() || q.volume() < 0.3) { q.delete(); continue; }
            finais.push({ m: q, pino: !!p.pino });
        }
    }
    let n = 0, np = 0;
    finais.forEach(f => { f.nome = f.pino ? 'Pino ' + (++np) : 'Peça ' + (++n); });
    return { pecas: finais, avisos };
}
