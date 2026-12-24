// gravacao.js - arte para gravação a laser: texto em contorno (opentype.js) e imagem em raster ou contorno
// Coordenadas da arte em mm, centradas em (0,0), com y para cima.
import opentype from '../letras/vendor/opentype.module.js';
import { juntar } from './caixas.js?v=6';

export const FONTES = [
    ['Archivo Black', 'ArchivoBlack-Regular.ttf'], ['Alfa Slab One', 'AlfaSlabOne-Regular.ttf'], ['Bowlby One', 'BowlbyOne-Regular.ttf'],
    ['Lobster', 'Lobster-Regular.ttf'], ['Pacifico', 'Pacifico-Regular.ttf'], ['Dancing Script', 'DancingScript-Regular.ttf'],
    ['Kaushan Script', 'KaushanScript-Regular.ttf'], ['Damion', 'Damion-Regular.ttf'], ['Satisfy', 'Satisfy-Regular.ttf'],
    ['Yellowtail', 'Yellowtail-Regular.ttf'], ['Great Vibes', 'GreatVibes-Regular.ttf'], ['Allura', 'Allura-Regular.ttf'], ['Sacramento', 'Sacramento-Regular.ttf']
];
export const FRASES = [
    'Feliz aniversário', 'Com carinho', 'Feito à mão', 'Obrigado pela compra!', 'Feliz Natal', 'Boas festas',
    'Para você', 'Seja bem-vindo', 'Com amor', 'Parabéns!', 'Frágil', 'Este lado para cima', 'Lembrança especial', 'Gratidão'
];

// ------------------------------------------------------------ fontes: do site, do computador e de arquivo
// ref de fonte: 'site:<nome>', 'local:<postscriptName>' ou 'arquivo:<nome>'
const fontes = new Map();
const locais = new Map();                 // postscriptName -> FontData (Local Font Access API)
const CHAVE_ARQ = 'laser-fontes-arquivo';
export const temFontesLocais = () => typeof window !== 'undefined' && 'queryLocalFonts' in window;
export async function listarFontesLocais() {
    const lista = await window.queryLocalFonts();
    const fam = new Map();
    for (const f of lista) {
        locais.set(f.postscriptName, f);
        if (!fam.has(f.family)) fam.set(f.family, []);
        fam.get(f.family).push({ estilo: f.style, ps: f.postscriptName });
    }
    return [...fam.entries()].map(([familia, estilos]) => ({ familia, estilos })).sort((a, b) => a.familia.localeCompare(b.familia));
}
export function fontesArquivo() { try { return Object.keys(JSON.parse(localStorage.getItem(CHAVE_ARQ) || '{}')); } catch (e) { return []; } }
const b64 = buf => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };
const deB64 = t => { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; };
export async function carregarArquivoFonte(arquivo) {
    if (!/\.(ttf|otf)$/i.test(arquivo.name)) throw new Error('use um arquivo .ttf ou .otf');
    const buf = await arquivo.arrayBuffer();
    const f = opentype.parse(buf);
    const nome = (f.names.fullName && (f.names.fullName.pt || f.names.fullName.en)) || arquivo.name.replace(/\.(ttf|otf)$/i, '');
    fontes.set('arquivo:' + nome, Promise.resolve(f));
    try { const m = JSON.parse(localStorage.getItem(CHAVE_ARQ) || '{}'); m[nome] = b64(buf); localStorage.setItem(CHAVE_ARQ, JSON.stringify(m)); } catch (e) { /* sem espaço: fica só nesta visita */ }
    return 'arquivo:' + nome;
}
function carregarFonte(ref) {
    if (!fontes.has(ref)) {
        const [tipo, ...r] = String(ref).split(':'), nome = r.join(':');
        let p;
        if (tipo === 'local') {
            p = (locais.has(nome) ? Promise.resolve() : listarFontesLocais()).then(() => {
                const fd = locais.get(nome); if (!fd) throw new Error('fonte do computador não encontrada');
                return fd.blob().then(b => b.arrayBuffer()).then(b => opentype.parse(b));
            });
        } else if (tipo === 'arquivo') {
            p = Promise.resolve().then(() => { const m = JSON.parse(localStorage.getItem(CHAVE_ARQ) || '{}'); if (!m[nome]) throw new Error('carregue o arquivo da fonte de novo'); return opentype.parse(deB64(m[nome])); });
        } else {
            const arq = (FONTES.find(f => f[0] === nome) || FONTES[0])[1];
            p = fetch('../letras/fontes/' + arq).then(r => { if (!r.ok) throw new Error('fonte não encontrada'); return r.arrayBuffer(); }).then(b => opentype.parse(b));
        }
        fontes.set(ref, p);
        p.catch(() => fontes.delete(ref));
    }
    return fontes.get(ref);
}
// variante de negrito/itálico da mesma família do computador, se houver
function variante(ref, negrito, italico) {
    if (!String(ref).startsWith('local:') || (!negrito && !italico)) return { ref, falsoN: negrito, falsoI: italico };
    const base = locais.get(ref.slice(6));
    if (!base) return { ref, falsoN: negrito, falsoI: italico };
    const irmas = [...locais.values()].filter(f => f.family === base.family);
    const quer = f => { const s = f.style.toLowerCase(); return (negrito === /bold|negrito|black|heavy|semibold/.test(s)) && (italico === /italic|oblique|itálico/.test(s)); };
    const v = irmas.find(quer);
    return v ? { ref: 'local:' + v.postscriptName, falsoN: false, falsoI: false } : { ref, falsoN: negrito, falsoI: italico };
}

// curvas do opentype viram linhas (y para cima)
function caminhoParaPolys(cmds) {
    const polys = []; let cur = null, x = 0, y = 0;
    const fecha = () => { if (cur && cur.length > 2) polys.push(cur); cur = null; };
    for (const c of cmds) {
        if (c.type === 'M') { fecha(); cur = [[c.x, -c.y]]; x = c.x; y = c.y; }
        else if (c.type === 'L') { cur.push([c.x, -c.y]); x = c.x; y = c.y; }
        else if (c.type === 'Q') { for (let i = 1; i <= 8; i++) { const t = i / 8, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t; cur.push([a * x + b * c.x1 + d * c.x, -(a * y + b * c.y1 + d * c.y)]); } x = c.x; y = c.y; }
        else if (c.type === 'C') { for (let i = 1; i <= 12; i++) { const t = i / 12, a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, d = 3 * (1 - t) * t * t, e = t ** 3; cur.push([a * x + b * c.x1 + d * c.x2 + e * c.x, -(a * y + b * c.y1 + d * c.y2 + e * c.y)]); } x = c.x; y = c.y; }
        else if (c.type === 'Z') fecha();
    }
    fecha();
    return polys;
}
const areaS = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
// negrito falso: engrossa o contorno (furos das letras diminuem)
function engrossar(polys, d) {
    if (!polys.length) return polys;
    const maior = polys.reduce((m, p) => Math.abs(areaS(p)) > Math.abs(areaS(m)) ? p : m, polys[0]), sinal = Math.sign(areaS(maior));
    return polys.map(p => {
        const dd = Math.sign(areaS(p)) === sinal ? d : -d, ccw = areaS(p) > 0, n = p.length, out = [];
        for (let i = 0; i < n; i++) {
            const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n];
            const u1 = [b[0] - a[0], b[1] - a[1]], u2 = [c[0] - b[0], c[1] - b[1]], l1 = Math.hypot(...u1) || 1, l2 = Math.hypot(...u2) || 1;
            let n1 = [u1[1] / l1, -u1[0] / l1], n2 = [u2[1] / l2, -u2[0] / l2];
            if (!ccw) { n1 = [-n1[0], -n1[1]]; n2 = [-n2[0], -n2[1]]; }
            // quina em esquadria, limitada nas pontas muito finas
            const den = Math.max(0.3, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
            out.push([b[0] + (n1[0] + n2[0]) * dd / den, b[1] + (n1[1] + n2[1]) * dd / den]);
        }
        return out;
    });
}

// el: { texto, fonte (ref), tam (altura das maiúsculas, mm), negrito, italico, curva (-100..100) }
export async function arteTexto(el) {
    const v = variante(el.fonte || 'site:Archivo Black', !!el.negrito, !!el.italico);
    let fonte, aviso = null;
    try { fonte = await carregarFonte(v.ref); } catch (e) { fonte = await carregarFonte('site:Archivo Black'); aviso = 'A fonte escolhida não abriu (' + e.message + '); usei Archivo Black. Fontes do computador: clique em "Usar fontes do computador" de novo.'; }
    const os2 = fonte.tables.os2 || {}, upm = fonte.unitsPerEm || 1000;
    const cap = os2.sCapHeight > 0 ? os2.sCapHeight : upm * 0.7;
    const tam = upm, k = el.tam / cap;                // trabalha em unidades da fonte e escala no fim
    const linhas = String(el.texto || ' ').split('\n'), passo = upm * 1.2;
    const curva = Math.max(-100, Math.min(100, Number(el.curva) || 0)) / 100 * Math.PI;   // ângulo total do arco
    let polys = [];
    linhas.forEach((ln, li) => {
        const gl = fonte.stringToGlyphs(ln), adv = [];
        let x = 0;
        gl.forEach((g, i) => { const a = g.advanceWidth || 0; const kern = i + 1 < gl.length ? fonte.getKerningValue(g, gl[i + 1]) : 0; adv.push([x, a]); x += a + kern; });
        const W = x, yb = -li * passo;
        const R = Math.abs(curva) > 0.01 ? W / Math.abs(curva) : 0;
        gl.forEach((g, i) => {
            const [x0, a] = adv[i], xc = x0 + a / 2 - W / 2;
            let ps = caminhoParaPolys(g.getPath(-a / 2, 0, tam).commands);   // glifo com o centro em x=0, linha de base em y=0
            if (v.falsoI) ps = ps.map(p => p.map(q => [q[0] + q[1] * 0.21, q[1]]));
            if (!R) { polys.push(...ps.map(p => p.map(q => [q[0] + xc, q[1] + yb]))); return; }
            const phi = xc / R;
            const [P, ang] = curva > 0 ? [[(R + yb) * Math.sin(phi), (R + yb) * Math.cos(phi) - R], -phi] : [[(R - yb) * Math.sin(phi), R - (R - yb) * Math.cos(phi)], phi];
            const c = Math.cos(ang), s = Math.sin(ang);
            polys.push(...ps.map(p => p.map(q => [P[0] + q[0] * c - q[1] * s, P[1] + q[0] * s + q[1] * c])));
        });
    });
    if (v.falsoN) polys = engrossar(polys, upm * 0.022);
    polys = polys.map(p => p.map(q => [q[0] * k, q[1] * k]));
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    for (const p of polys) for (const q of p) { a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0]); d = Math.max(d, q[1]); }
    if (!isFinite(a)) return { polys: [], w: 1, h: 1, regra: 'nonzero' };
    const cx = (a + c) / 2, cy = (b + d) / 2;
    return { polys: polys.map(p => p.map(q => [q[0] - cx, q[1] - cy])), w: c - a, h: d - b, regra: 'nonzero', aviso };
}

// ------------------------------------------------------------ imagens
export function lerImagem(arquivo, max = 700) {
    return new Promise((ok, erro) => {
        const leitor = new FileReader();
        leitor.onerror = () => erro(new Error('não consegui ler a imagem'));
        leitor.onload = () => {
            const im = new Image();
            im.onerror = () => erro(new Error('formato de imagem não suportado'));
            im.onload = () => {
                const k = Math.min(1, max / Math.max(im.width, im.height));
                const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(im.width * k)); cv.height = Math.max(1, Math.round(im.height * k));
                cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
                ok(cv.toDataURL('image/png'));
            };
            im.src = leitor.result;
        };
        leitor.readAsDataURL(arquivo);
    });
}
const imagens = new Map();
function abrirImagem(url) {
    if (!imagens.has(url)) imagens.set(url, new Promise((ok, erro) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => erro(new Error('imagem inválida')); im.src = url; }));
    return imagens.get(url);
}
// tons de cinza (0 = preto) com o fundo transparente virando branco
function cinza(im, maxLado) {
    const k = Math.min(1, maxLado / Math.max(im.width, im.height));
    const w = Math.max(1, Math.round(im.width * k)), h = Math.max(1, Math.round(im.height * k));
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const cx = cv.getContext('2d'); cx.drawImage(im, 0, 0, w, h);
    const d = cx.getImageData(0, 0, w, h).data, g = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) { const a = d[i * 4 + 3] / 255, l = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]; g[i] = l * a + 255 * (1 - a); }
    return { w, h, g };
}
// contorno das áreas escuras (marching squares) + simplificação
function tracar(G, limiar, inverter) {
    const { w, h, g } = G;
    const preto = (x, y) => { if (x < 0 || y < 0 || x >= w || y >= h) return false; const v = g[y * w + x] < limiar; return inverter ? !v : v; };
    const segs = [];
    for (let y = -1; y < h; y++) for (let x = -1; x < w; x++) {
        const a = preto(x, y), b = preto(x + 1, y), c = preto(x + 1, y + 1), d = preto(x, y + 1);
        const k = (a ? 8 : 0) | (b ? 4 : 0) | (c ? 2 : 0) | (d ? 1 : 0);
        if (k === 0 || k === 15) continue;
        const T = [x + 0.5, y], R = [x + 1, y + 0.5], B = [x + 0.5, y + 1], L = [x, y + 0.5];
        const casos = { 1: [[L, B]], 2: [[B, R]], 3: [[L, R]], 4: [[T, R]], 5: [[L, T], [B, R]], 6: [[T, B]], 7: [[L, T]], 8: [[T, L]], 9: [[T, B]], 10: [[T, R], [L, B]], 11: [[T, R]], 12: [[L, R]], 13: [[B, R]], 14: [[L, B]] };
        for (const s of casos[k]) segs.push(s);
    }
    const laços = juntar(segs).filter(p => p.length > 4);
    const rdp = (pts, tol) => {
        if (pts.length < 3) return pts;
        const [A, B] = [pts[0], pts[pts.length - 1]], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1;
        let im = 0, dm = 0;
        for (let i = 1; i < pts.length - 1; i++) { const dd = Math.abs((pts[i][0] - A[0]) * dy - (pts[i][1] - A[1]) * dx) / L; if (dd > dm) { dm = dd; im = i; } }
        return dm > tol ? [...rdp(pts.slice(0, im + 1), tol).slice(0, -1), ...rdp(pts.slice(im), tol)] : [A, B];
    };
    const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s / 2); };
    return laços.map(p => { const m = Math.floor(p.length / 2); return [...rdp(p.slice(0, m + 1), 0.6).slice(0, -1), ...rdp(p.slice(m), 0.6).slice(0, -1)]; })
        .filter(p => p.length > 2 && area(p) > 3)
        .map(p => p.map(q => [q[0], -q[1]]));      // y para cima
}

export async function arteImagem(el) {
    const im = await abrirImagem(el.imagem);
    const asp = im.width / im.height, h = el.tam, w = h * asp;
    const lim = el.limiar ?? 128, inv = !!el.inverter;
    // contorno (também usado no DXF quando a imagem é raster)
    const G = cinza(im, 360);
    const k = h / G.h;
    const polys = tracar(G, lim, inv).map(p => p.map(q => [(q[0] - G.w / 2) * k, (q[1] + G.h / 2) * k]));
    const arte = { w, h, polys, regra: 'evenodd' };
    if (el.modoImg === 'raster') {
        const R = cinza(im, 900);
        const cv = document.createElement('canvas'); cv.width = R.w; cv.height = R.h;
        const cx = cv.getContext('2d'), id = cx.createImageData(R.w, R.h);
        for (let i = 0; i < R.w * R.h; i++) {
            let v = R.g[i];
            if (inv) v = 255 - v;
            id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255;
        }
        cx.putImageData(id, 0, 0);
        arte.raster = cv;
        arte.png = cv.toDataURL('image/png');
        const jpg = atob(cv.toDataURL('image/jpeg', 0.92).split(',')[1]);
        arte.jpeg = { bytes: jpg, w: R.w, h: R.h };
    }
    return arte;
}
