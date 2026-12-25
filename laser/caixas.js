// caixas.js - geometria do gerador de caixas (papel/papelão dobrável e madeira com dentes)
// Tudo em milímetros. No papel, cada peça é uma árvore de faces: a primeira é a raiz e as
// outras giram em volta de uma dobra (eixo) da face mãe. Daí saem as linhas de corte e de
// dobra (2D) e a montagem (3D). Na madeira, cada peça é um contorno com furos e uma posição
// na caixa montada.

export const MODELOS = [
    { id: 'presente', nome: 'Presente com tampa', madeira: true, campos: [['L', 'Comprimento', 100], ['W', 'Largura', 100], ['H', 'Altura', 60], ['tampa', 'Altura da tampa', 25, 'papel']] },
    { id: 'acoplada', nome: 'Tampa acoplada', madeira: false, campos: [['L', 'Comprimento', 100], ['W', 'Largura', 70], ['H', 'Altura', 40]] },
    { id: 'trava', nome: 'Acoplada com trava', madeira: false, campos: [['L', 'Comprimento', 100], ['W', 'Largura', 70], ['H', 'Altura', 40]] },
    { id: 'correio', nome: 'Caixa correio', madeira: false, campos: [['L', 'Comprimento', 200], ['W', 'Largura', 150], ['H', 'Altura', 60]] },
    { id: 'mercado', nome: 'Caixa de mercado', madeira: false, campos: [['L', 'Comprimento', 200], ['W', 'Largura', 150], ['H', 'Altura', 150]] },
    { id: 'automatico', nome: 'Fundo automático', madeira: false, campos: [['L', 'Comprimento', 80], ['W', 'Largura', 50], ['H', 'Altura', 120]] },
    { id: 'travesseiro', nome: 'Travesseiro', madeira: false, campos: [['L', 'Comprimento', 160], ['W', 'Largura', 80], ['H', 'Espessura', 30]] },
    { id: 'piramide', nome: 'Pirâmide', madeira: false, campos: [['L', 'Base: comprimento', 80], ['W', 'Base: largura', 80], ['H', 'Altura', 90]] },
    { id: 'bombom', nome: 'Bombom', madeira: true, campos: [['L', 'Comprimento', 120], ['W', 'Largura', 120], ['H', 'Altura', 35], ['colunas', 'Colunas', 3], ['linhas', 'Linhas', 3]] },
    { id: 'visor', nome: 'Com visor', madeira: true, campos: [['L', 'Comprimento', 70], ['W', 'Largura', 50], ['H', 'Altura', 100], ['margem', 'Margem do visor', 14]] },
    { id: 'maleta', nome: 'Maleta com alça', madeira: true, campos: [['L', 'Comprimento', 120], ['W', 'Largura', 70], ['H', 'Altura', 90], ['alca', 'Altura da alça', 60]] },
    { id: 'sacola', nome: 'Sacola de presente', madeira: false, campos: [['L', 'Largura', 160], ['W', 'Sanfona (fundo)', 80], ['H', 'Altura', 200]] }
];
export const LIMITES = { L: [15, 600], W: [15, 600], H: [10, 600], tampa: [5, 300], colunas: [1, 10], linhas: [1, 10], margem: [4, 100], alca: [25, 200] };

// ------------------------------------------------------------ vetores e formas
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, s) => [a[0] * s, a[1] * s];
const comp = a => Math.hypot(a[0], a[1]);
const unit = a => { const l = comp(a) || 1; return [a[0] / l, a[1] / l]; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const centro = pts => { let x = 0, y = 0; for (const p of pts) { x += p[0]; y += p[1]; } return [x / pts.length, y / pts.length]; };

function circulo(c, r, n = 40) {
    const out = [];
    for (let i = 0; i < n; i++) { const a = -2 * Math.PI * i / n; out.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
    return out;
}
function retRedondo(x, y, w, h, r, n = 6) {
    r = Math.max(0, Math.min(r, w / 2 - 0.01, h / 2 - 0.01));
    const cs = [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]];
    const out = [];
    for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) { const a = (a0 + 90 * i / n) * Math.PI / 180; out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return out;
}
const rasgo = (cx, cy, w, h) => retRedondo(cx - w / 2, cy - h / 2, w, h, h / 2, 10);

// aba trapezoidal na aresta A-B, para o lado n, com profundidade d e recuos ia (perto de A) e ib (perto de B)
function trap(A, B, n, d, ia, ib) {
    const u = unit(sub(B, A)), L = comp(sub(B, A));
    if (ia + ib > L * 0.92) { const k = L * 0.92 / (ia + ib); ia *= k; ib *= k; }
    return [A, B, add(add(B, mul(n, d)), mul(u, -ib)), add(add(A, mul(n, d)), mul(u, ia))];
}
// lingueta de fecho (cantos arredondados), recuada "ins" das pontas
function lingueta(A, B, n, d, ins) {
    const u = unit(sub(B, A)), L = comp(sub(B, A));
    const a0 = add(A, mul(u, ins)), b0 = add(B, mul(u, -ins));
    const r = Math.min(d * 0.75, (L - 2 * ins) * 0.3);
    const pts = [a0, b0];
    const c1 = add(add(b0, mul(n, d - r)), mul(u, -r));
    for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 * i / 8; pts.push(add(c1, add(mul(u, r * Math.cos(a)), mul(n, r * Math.sin(a))))); }
    const c2 = add(add(a0, mul(n, d - r)), mul(u, r));
    for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 + Math.PI / 2 * i / 8; pts.push(add(c2, add(mul(u, r * Math.cos(a)), mul(n, r * Math.sin(a))))); }
    return pts;
}
// arco de A até B com flecha s, para a esquerda de A->B (lado = 1) ou direita (lado = -1)
function arcoCorda(A, B, s, lado, n = 24) {
    const c = comp(sub(B, A)), R = (c * c / 4 + s * s) / (2 * s);
    const u = unit(sub(B, A)), nl = mul([-u[1], u[0]], lado);
    const M = mul(add(A, B), 0.5), C = add(M, mul(nl, -(R - s)));
    const a0 = Math.atan2(A[1] - C[1], A[0] - C[0]);
    let d = Math.atan2(B[1] - C[1], B[0] - C[0]) - a0;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d <= -Math.PI) d += 2 * Math.PI;
    const out = [A];
    for (let i = 1; i < n; i++) { const a = a0 + d * i / n; out.push([C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)]); }
    out.push(B);
    return out;
}

// ------------------------------------------------------------ peças de papel
// marca a face para a gravação (tampa, frente, tras, esquerda, direita, fundo)
const marcar = (P, i, g) => { if (i != null && i >= 0) P.faces[i].grav = g; return i; };
function Peca(nome, colocar) { return { nome, faces: [], dobras: [], cortes: [], colocar }; }
function face(P, pts, pai = -1, eixo = null, ang = 90, furos = [], extra = {}) {
    P.faces.push({ pts, pai, eixo, ang, furos, ...extra });
    if (eixo) P.dobras.push([eixo[0], eixo[1]]);
    return P.faces.length - 1;
}
// papelão ondulado (2,5 mm ou mais): dobras e encaixes compensam a espessura
export const ONDULADO = 2.5;
// a partir de 1 mm a espessura já atrapalha os encaixes: cada parede que passa por dentro de outra
// recua uma espessura (e) mais a folga abaixo
const GROSSO = 1;
// (a folga vem da espessura; no papelão manual a pessoa pode escolher a dela)
let folgaManual = null;
export const folgaAuto = e => e >= GROSSO ? Math.max(0.5, Math.round(e * 2) / 10) : 0.3;
const folgaEnc = e => folgaManual ?? folgaAuto(e);
// encurta a base A-B de uma aba (ia perto de A, ib perto de B); no material grosso, o canto da aba
// precisa sair da frente da parede vizinha: metade da espessura e um respiro
const encurtar = (A, B, ia, ib) => { const u = unit(sub(B, A)); return [add(A, mul(u, ia)), add(B, mul(u, -ib))]; };
const canto = e => e >= GROSSO ? e / 2 + 0.3 : 0;
const abaCola = (Lmin, e = 0) => e >= ONDULADO ? clamp(Lmin * 0.3, 15, 30) : clamp(Lmin * 0.25, 8, 15);

// bandeja: fundo com 4 paredes; as paredes da frente e de trás levam abas de cola nas pontas
function bandeja(P, Lb, Wb, Hb, g, op = {}) {
    const fundo = face(P, rect(0, 0, Lb, Wb));
    // q: recuo da frente e de trás, para as abas de cola ficarem por dentro das laterais
    const q = (op.e || 0) >= GROSSO ? op.e : 0, Hf = Hb + (op.dhFrente || 0), Hs = Hb + (op.dhLado || 0);
    const fr = face(P, rect(q, -Hf, Lb - 2 * q, Hf), fundo, [[q, 0], [Lb - q, 0]], 90);
    const tr = face(P, rect(q, Wb, Lb - 2 * q, Hb), fundo, [[q, Wb], [Lb - q, Wb]], 90);
    const es = face(P, rect(-Hs, 0, Hs, Wb), fundo, [[0, 0], [0, Wb]], 90);
    const di = face(P, rect(Lb, 0, Hs, Wb), fundo, [[Lb, 0], [Lb, Wb]], 90);
    let ins = Math.min(g * 0.5, Hb * 0.15);
    if ((op.e || 0) >= ONDULADO) ins = Math.max(ins, op.e);
    const insFr = Math.max(ins, op.topoFrente || 0);
    const cq = canto(op.e || 0);
    const aba = (pai, A0, B0, n, ib = ins) => {
        const [A, B] = encurtar(A0, B0, cq, cq && ib > ins ? ib : cq);
        face(P, trap(A, B, n, g, ins, cq ? ins : ib), pai, [A, B], 92);
    };
    aba(fr, [q, 0], [q, -Hf], [-1, 0], insFr); aba(fr, [Lb - q, 0], [Lb - q, -Hf], [1, 0], insFr);
    aba(tr, [q, Wb], [q, Wb + Hb], [-1, 0]); aba(tr, [Lb - q, Wb], [Lb - q, Wb + Hb], [1, 0]);
    if (!op.semMarcas) { marcar(P, fundo, 'fundo'); marcar(P, fr, 'frente'); marcar(P, tr, 'tras'); marcar(P, es, 'esquerda'); marcar(P, di, 'direita'); }
    return { fundo, fr, tr, es, di };
}

// tubo de 4 painéis (L, W, L, W) com aba de cola no fim
// op.q: recuo do último painel (a aba de cola fica por dentro da frente); op.alt: [y0, y1] de cada painel
function tubo(P, Lp, Wp, Hp, g, furosFrente = [], op = {}) {
    const X = [0, Lp, Lp + Wp, 2 * Lp + Wp, 2 * Lp + 2 * Wp - (op.q || 0)];
    const alt = op.alt || [0, 1, 2, 3].map(() => [0, Hp]);
    const f = [face(P, rect(0, alt[0][0], Lp, alt[0][1] - alt[0][0]), -1, null, 0, furosFrente)];
    for (let i = 1; i < 4; i++) {
        const [a, b] = alt[i], ya = Math.max(a, alt[i - 1][0]), yb = Math.min(b, alt[i - 1][1]);
        f[i] = face(P, rect(X[i], a, X[i + 1] - X[i], b - a), f[i - 1], [[X[i], ya], [X[i], yb]], 90);
    }
    const ins = Math.min(g * 0.6, Hp * 0.15);
    const [c0, c1] = alt[3];
    face(P, trap([X[4], c0], [X[4], c1], [1, 0], g, ins, ins), f[3], [[X[4], c0], [X[4], c1]], 91);
    marcar(P, f[0], 'frente'); marcar(P, f[1], 'direita'); marcar(P, f[2], 'tras'); marcar(P, f[3], 'esquerda');
    return { f, X, alt };
}

// fecho com lingueta: tampa no painel i e abas contra pó nos painéis 1 e 3
// camadas: quantas paredes a lingueta encontra na frente dela (2 quando a aba de cola também está ali)
function fechoLingueta(P, T, i, emCima, Wt, Hp, e = 0, camadas = 1) {
    const Wp = Wt - camadas * e - folgaEnc(e);
    const y = emCima ? Hp : 0, n = emCima ? [0, 1] : [0, -1];
    const x0 = T.X[i], x1 = T.X[i + 1];
    const ab = v => emCima ? { angAberta: v } : {};
    const tampa = face(P, emCima ? rect(x0, Hp, x1 - x0, Wp) : rect(x0, -Wp, x1 - x0, Wp), T.f[i], [[x0, y], [x1, y]], 90, [], ab(-15));
    marcar(P, tampa, emCima ? 'tampa' : 'fundo');
    const yy = emCima ? Hp + Wp : -Wp;
    const gr = e >= ONDULADO;
    const lg = lingueta([x0, yy], [x1, yy], n, gr ? clamp(Wp * 0.4, 15, 35) : clamp(Wp * 0.4, 10, 20), gr ? e + 1 : 1.2);
    face(P, lg, tampa, [lg[0], lg[1]], 92, [], ab(40));
    for (const k of [1, 3]) {
        const a = T.X[k], b = T.X[k + 1], dd = Wt * 0.45, yk = T.alt[k][emCima ? 1 : 0];
        // o lado por onde a lingueta desce recua o que ela ocupa
        const lado = e >= GROSSO ? (camadas + 0.5) * e + folgaEnc(e) + 0.3 : 0, noA = (k === 1) === emCima;
        const [A, B] = encurtar([a, yk], [b, yk], noA ? lado : canto(e), noA ? canto(e) : lado);
        face(P, trap(A, B, n, dd, dd * 0.45, dd * 0.45), T.f[k], [A, B], 93, [], ab(0));
    }
}

// fundo automático (crash lock): 4 abas; as dos painéis 1 e 3 têm um triângulo de cola após a dobra diagonal
function fundoAutomatico(P, T, Lp, Wp) {
    const X = T.X, h = Wp / 2, hA = Math.min(h, Lp * 0.9);
    face(P, [[X[0], 0], [X[1], 0], [X[1], -h], [X[0] + hA, -h]], T.f[0], [[X[0], 0], [X[1], 0]], 90);
    face(P, [[X[1], 0], [X[2], 0], [X[2] - h * 0.5, -h], [X[1], -h]], T.f[1], [[X[1], 0], [X[2], 0]], 88.6);
    face(P, [[X[2], 0], [X[3], 0], [X[3], -h], [X[2] + hA, -h]], T.f[2], [[X[2], 0], [X[3], 0]], 90);
    face(P, [[X[3], 0], [X[4], 0], [X[4] - h * 0.5, -h], [X[3], -h]], T.f[3], [[X[3], 0], [X[4], 0]], 88.6);
    P.dobras.push([[X[1], 0], [X[1] + h, -h]], [[X[3], 0], [X[3] + h, -h]]);
}

function papel(modelo, p, avisos, notas) {
    const e = p.e, L = p.L, W = p.W, H = p.H;
    const gr = e >= ONDULADO, kt = e >= GROSSO ? 1 : 0, c = folgaEnc(e), folga = Math.max(1, e * 0.3);
    const pecas = [];
    if (modelo === 'presente') {
        const Lb = L + e + 2 * e * kt, Wb = W + e, Hb = H + e * kt / 2;
        const base = Peca('Base', { modo: 'mesa', pos: [0, 0, 0] });
        bandeja(base, Lb, Wb, Hb, abaCola(Math.min(Lb, Wb), e), { e });
        const LiT = L + 2 * e + 2 * e * kt + folga, WiT = W + 2 * e + folga;
        const Lt = LiT + e + 2 * e * kt, Wt = WiT + e, Ht = Math.min(p.tampa, Hb + 2 * e);
        if (p.tampa > Hb + 2 * e) avisos.push('A tampa ficou com a altura da caixa.');
        const tampa = Peca('Tampa', { modo: 'virada', pos: [0, Hb + (kt ? e / 2 : e), 0], abrir: [0, Ht * 1.1 + 10, 0] });
        bandeja(tampa, Lt, Wt, Ht, abaCola(Math.min(Lt, Wt), e), { e, semMarcas: true });
        marcar(tampa, 0, 'tampa');
        pecas.push(base, tampa);
        if (kt) notas.push(`Tampa ${fmt(LiT)} × ${fmt(WiT)} mm por dentro: ${fmt(folga)} mm de folga sobre a base montada.`);
        else notas.push(`Tampa ${fmt(Lt)} × ${fmt(Wt)} mm por dentro: ${fmt(2 * e + 1)} mm de folga sobre a base.`);
    } else if (modelo === 'automatico' || modelo === 'visor' || modelo === 'maleta') {
        const Lp = L + e, Wp = W + e + e * kt, Hp = H + 2 * e + (modelo === 'visor' ? 1 : 2) * e * kt, g = abaCola(Math.min(Lp, Wp), e);
        const P = Peca('Caixa', { modo: 'empe', pos: [0, Hp / 2, 0] });
        let furos = [];
        if (modelo === 'visor') {
            const m = clamp(p.margem, 4, Math.min(Lp, Hp) / 2 - 5);
            if (m < p.margem) avisos.push('A margem do visor foi reduzida para caber.');
            furos = [retRedondo(m, m, Lp - 2 * m, Hp - 2 * m, 4)];
            notas.push(`Visor de ${fmt(Lp - 2 * m)} × ${fmt(Hp - 2 * m)} mm: cole por dentro um acetato de ${fmt(Lp - 2 * m + 10)} × ${fmt(Hp - 2 * m + 10)} mm.`);
        }
        // no material grosso, as abas contra pó dobram uma espessura abaixo da tampa, a frente para embaixo
        // dela, e o último painel recua para a aba de cola entrar por dentro da frente
        const dq = e * kt, fechoB = modelo === 'visor';
        const T = tubo(P, Lp, Wp, Hp, g, furos, { q: dq, alt: [
            [0, modelo === 'maleta' ? Hp : Hp - dq / 2], [fechoB ? dq : 0, Hp - dq],
            [fechoB ? dq / 2 : 0, Hp], [fechoB ? dq : 0, Hp - dq]] });
        if (modelo === 'visor') { fechoLingueta(P, T, 2, true, Wp, Hp, e, 1 + kt); fechoLingueta(P, T, 0, false, Wp, Hp, e); }
        else fundoAutomatico(P, T, Lp, Wp);
        if (modelo === 'automatico') fechoLingueta(P, T, 2, true, Wp, Hp, e, 1 + kt);
        if (modelo === 'maleta') {
            const hh = p.alca, rh = Wp / 2 - Math.max(0.3, e / 2);
            const lw = Math.min(Lp * 0.55, 95), lh = Math.min(24, hh * 0.42);
            for (const i of [0, 2]) {
                const x0 = T.X[i], x1 = T.X[i + 1];
                const teto = face(P, rect(x0, Hp, x1 - x0, rh), T.f[i], [[x0, Hp], [x1, Hp]], 90, [], { angAberta: 0 });
                const furo = rasgo((x0 + x1) / 2, Hp + rh + hh * 0.55, lw, lh);
                face(P, rect(x0, Hp + rh, x1 - x0, hh), teto, [[x0, Hp + rh], [x1, Hp + rh]], -90, [furo], { angAberta: 0, fora: true });
            }
            for (const k of [1, 3]) {
                const a = T.X[k], b = T.X[k + 1], dd = Wp * 0.45, yk = T.alt[k][1];
                const [A, B] = encurtar([a, yk], [b, yk], (k === 1 ? e * kt : 0) + canto(e), canto(e));
                face(P, trap(A, B, [0, 1], dd, dd * 0.4, dd * 0.4), T.f[k], [A, B], 93, [], { angAberta: 0 });
            }
            if (hh < lh + 14) avisos.push('Alça baixa: aumente a altura da alça para o furo ficar firme.');
            notas.push('Cole as duas faces da alça uma na outra.');
        }
        if (modelo !== 'visor') notas.push('Fundo automático: cole os triângulos (entre a dobra diagonal e a borda) nas abas vizinhas antes de colar a lateral.');
        pecas.push(P);
    } else if (modelo === 'mercado') {
        // caixa de transporte (FEFCO 0201): cola só na lateral, 4 abas em cima e 4 embaixo. As abas das
        // laterais fecham primeiro, por dentro; as da frente e de trás vêm por cima e se encontram no meio
        const dq = e * kt, Lp = L + e, Wp = W + e + dq, Hp = H + (kt ? 3 : 2) * e, g = abaCola(Math.min(Lp, Wp), e);
        const P = Peca('Caixa', { modo: 'empe', pos: [0, Hp / 2, 0] });
        // no material grosso as abas de dentro dobram uma espessura antes das de fora
        const T = tubo(P, Lp, Wp, Hp, g, [], { q: dq, alt: [[0, Hp], [dq, Hp - dq], [0, Hp], [dq, Hp - dq]] });
        const vao = Math.max(0.3, e * 0.15), dF = Wp / 2 - vao, dD = Math.min(Wp, Lp) / 2 - vao, rec = Math.max(0.5, canto(e));
        for (const emCima of [false, true]) for (const i of [0, 1, 2, 3]) {
            const dentro = i % 2 === 1, y = T.alt[i][emCima ? 1 : 0], n = emCima ? [0, 1] : [0, -1], d = dentro ? dD : dF;
            const [A, B] = encurtar([T.X[i], y], [T.X[i + 1], y], dentro ? rec : canto(e), dentro ? rec : canto(e));
            face(P, trap(A, B, n, d, 0, 0), T.f[i], [A, B], dentro && !kt ? 91.5 : 90, [], emCima ? { angAberta: dentro ? -25 : -40 } : {});
        }
        pecas.push(P);
        notas.push('Cole só a aba da lateral. Para fechar, dobre primeiro as duas abas das laterais e depois as da frente e de trás, que se encontram no meio. Passe fita na emenda, embaixo e em cima.');
        if (W > 2 * L) avisos.push('Com a largura maior que o dobro do comprimento, as abas de fora ficam muito compridas: troque o comprimento pela largura.');
    } else if (modelo === 'travesseiro') {
        const s = Math.min(H / 2, W * 0.45);
        if (H / 2 > W * 0.45) avisos.push('Espessura grande demais para a largura: foi limitada.');
        const R = (W * W / 4 + s * s) / (2 * s), Pw = 2 * R * Math.asin(W / (2 * R)), Lb = L;
        const P = Peca('Caixa', { modo: 'mesa', pos: [0, 0, 0] });
        P.travesseiro = { W, H: 2 * s, L: Lb, s };
        for (let i = 0; i < 2; i++) {
            const x0 = i * Pw, x1 = x0 + Pw;
            const dobB = arcoCorda([x0, 0], [x1, 0], s, 1), dobT = arcoCorda([x0, Lb], [x1, Lb], s, -1);
            const corB = arcoCorda([x0, 0], [x1, 0], s, -1), corT = arcoCorda([x0, Lb], [x1, Lb], s, 1);
            P.faces.push({ pts: [...dobB, ...dobT.slice().reverse()], pai: -1, furos: [] });
            P.faces.push({ pts: [...dobB, ...corB.slice(1, -1).reverse()], pai: -1, furos: [] });
            P.faces.push({ pts: [...dobT, ...corT.slice(1, -1).reverse()], pai: -1, furos: [] });
            P.dobras.push(dobB, dobT);
        }
        P.dobras.push([[Pw, 0], [Pw, Lb]]);
        P.faces[0].grav = 'frente'; P.faces[3].grav = 'tras';
        const g = abaCola(W, e);
        if (gr) avisos.push('Travesseiro precisa de material fino (até 1,5 mm): o ondulado não faz a dobra curva.');
        P.faces.push({ pts: trap([2 * Pw, 0], [2 * Pw, Lb], [1, 0], g, g * 0.7, g * 0.7), pai: -1, furos: [] });
        P.dobras.push([[2 * Pw, 0], [2 * Pw, Lb]]);
        pecas.push(P);
        notas.push('Dobre as curvas com cuidado (vinque antes, por cima de uma régua curva ou à mão).');
    } else if (modelo === 'piramide') {
        const Lb = L + e, Wb = W + e;
        const P = Peca('Pirâmide', { modo: 'mesa', pos: [0, 0, 0] });
        const b = marcar(P, face(P, rect(0, 0, Lb, Wb)), 'fundo');
        const sF = Math.hypot(H, Wb / 2), sS = Math.hypot(H, Lb / 2);
        const aF = 180 - Math.atan2(H, Wb / 2) * 180 / Math.PI, aS = 180 - Math.atan2(H, Lb / 2) * 180 / Math.PI;
        const nF = [0, -H, Wb / 2], nS = [H, 0, Lb / 2];
        const dot = (nF[2] * nS[2]) / (Math.hypot(...nF) * Math.hypot(...nS));
        const aAba = Math.acos(dot) * 180 / Math.PI + 1;
        const fr = marcar(P, face(P, [[0, 0], [Lb, 0], [Lb / 2, -sF]], b, [[0, 0], [Lb, 0]], aF), 'frente');
        const tr = marcar(P, face(P, [[0, Wb], [Lb / 2, Wb + sF], [Lb, Wb]], b, [[0, Wb], [Lb, Wb]], aF), 'tras');
        marcar(P, face(P, [[0, 0], [-sS, Wb / 2], [0, Wb]], b, [[0, 0], [0, Wb]], aS), 'esquerda');
        marcar(P, face(P, [[Lb, 0], [Lb, Wb], [Lb + sS, Wb / 2]], b, [[Lb, 0], [Lb, Wb]], aS), 'direita');
        const g = clamp(Math.min(Lb, Wb) * 0.18, 7, 14);
        const aba = (pai, A, B, ref) => {
            const u = unit(sub(B, A)); let n = [-u[1], u[0]];
            const m = mul(add(A, B), 0.5); if ((ref[0] - m[0]) * n[0] + (ref[1] - m[1]) * n[1] > 0) n = mul(n, -1);
            face(P, trap(A, B, n, g, g * 0.6, g * 1.4), pai, [A, B], aAba);
        };
        aba(fr, [0, 0], [Lb / 2, -sF], [Lb / 2, -sF / 3]); aba(fr, [Lb, 0], [Lb / 2, -sF], [Lb / 2, -sF / 3]);
        aba(tr, [0, Wb], [Lb / 2, Wb + sF], [Lb / 2, Wb + sF / 3]); aba(tr, [Lb, Wb], [Lb / 2, Wb + sF], [Lb / 2, Wb + sF / 3]);
        pecas.push(P);
    } else if (modelo === 'acoplada' || modelo === 'trava') {
        // peça única: a tampa sai da parede de trás, fecha por cima e a lingueta entra por dentro da frente
        const Lb = L + e + 2 * e * kt, Wb = W + e, Hb = H + e, g = abaCola(Math.min(Lb, Wb), e);
        const trava = modelo === 'trava';
        const fh = clamp(Hb * 0.6, 8, 25), d = clamp(Hb * 0.6, 12, 25) + (trava ? e * kt : 0);
        // a tampa desce entre as laterais: recua as paredes que encontra (lateral e aba de cola) e a folga;
        // no comprimento, para antes da frente. ys = distância da lingueta até a frente
        const rl = e * (1 + kt) + c, ys = e + c, Wl = Wb - ys;
        const g1 = 2 + e * kt, eh = clamp(d * 0.4, 4, 9);
        const P = Peca('Caixa', { modo: 'mesa', pos: [0, 0, 0] });
        // na trava, as abas de canto da frente ficam mais baixas para não bater nas orelhas
        const B = bandeja(P, Lb, Wb, Hb, g, { e, dhLado: e * kt / 2, topoFrente: trava ? g1 + eh + 1.5 + e * kt : 0 });
        const y0 = Wb + Hb, yf = y0 + Wl, x0 = rl, x1 = Lb - rl, yd = y0 + canto(e);
        const tampa = marcar(P, face(P, rect(x0, y0, x1 - x0, Wl), B.tr, [[x0, y0], [x1, y0]], 90, [], { angAberta: 25 }), 'tampa');
        // abas laterais da tampa: entram por dentro das laterais (na trava, deixam livre a passagem das orelhas)
        const yfl = trava ? yf - (e + c + 1.5) : yf;
        face(P, trap([x0, yfl], [x0, yd], [-1, 0], fh, fh * 0.5, Math.max(fh * 0.3, e + 1)), tampa, [[x0, yfl], [x0, yd]], 92);
        face(P, trap([x1, yd], [x1, yfl], [1, 0], fh, Math.max(fh * 0.3, e + 1), fh * 0.5), tampa, [[x1, yd], [x1, yfl]], 92);
        const insL = kt ? e + 0.5 : 1.2;
        if (modelo === 'acoplada') {
            const lg = lingueta([x0, yf], [x1, yf], [0, 1], d, insL);
            face(P, lg, tampa, [lg[0], lg[1]], 92);
        } else {
            // lingueta com orelhas de trava que passam por rasgos nas laterais
            const ia = x0 + insL, ib = x1 - insL, ex = Math.min(5, Lb * 0.05) + e / 2, r = Math.min(d * 0.45, Lb * 0.2);
            const yA = yf + g1, yB = yA + eh;
            const pts = [[ia, yf], [ib, yf], [ib, yA], [Lb + ex, yA + 1], [Lb + ex, yB - 1], [ib, yB]];
            const c1 = [ib - r, yf + d - r];
            for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 * i / 8; pts.push([c1[0] + r * Math.cos(a), c1[1] + r * Math.sin(a)]); }
            const c2 = [ia + r, yf + d - r];
            for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 + Math.PI / 2 * i / 8; pts.push([c2[0] + r * Math.cos(a), c2[1] + r * Math.sin(a)]); }
            pts.push([ia, yB], [-ex, yB - 1], [-ex, yA + 1], [ia, yA]);
            if (yB > yf + d - r) avisos.push('Altura pequena para a trava: aumente a altura da caixa.');
            face(P, pts, tampa, [[ia, yf], [ib, yf]], 92);
            // rasgos nas laterais (na altura das orelhas, logo atrás da frente)
            const h1 = Hb - g1 + 0.5, h2 = Hb - g1 - eh - 0.5;
            if (kt) { const w = e + c; P.cortes.push([...rect(-h1, ys - w / 2, h1 - h2, w), [-h1, ys - w / 2]], [...rect(Lb + h2, ys - w / 2, h1 - h2, w), [Lb + h2, ys - w / 2]]); }
            else P.cortes.push([[-h1, ys], [-h2, ys]], [[Lb + h1, ys], [Lb + h2, ys]]);
            notas.push('Trava: ao fechar, passe as orelhas da lingueta pelos rasgos das laterais.');
        }
        pecas.push(P);
        notas.push('Tampa e caixa numa peça só: a tampa dobra por cima e a lingueta entra por dentro da frente.');
    } else if (modelo === 'correio') {
        // caixa correio (FEFCO 0427): sem cola. Frente e laterais são duplas: a parte de dentro
        // dobra por cima das orelhas e trava com linguetas nos rasgos do fundo
        const Lb = L + 5 * e, Wb = W + 3 * e + c * kt, Hb = H + e, Hi = Hb - Math.max(e, 0.5);
        const P = Peca('Caixa', { modo: 'mesa', pos: [0, 0, 0] });
        const fundo = marcar(P, face(P, rect(0, 0, Lb, Wb)), 'fundo');
        // ordem das paredes, de fora para dentro: laterais = parede, orelha, parede de dentro (e lingueta da
        // tampa); frente = parede, vão para a lingueta da tampa, parede de dentro. Cada camada fica a uma espessura da anterior, e no
        // material grosso as paredes duplas viram por cima com duas dobras (sF e sL = distância entre elas).
        const q = e * kt, sF = kt ? 2 * e + c : 0, sL = 2 * q, Hin = kt ? Hb - e / 2 - 0.5 : Hi;
        // a frente é uma espessura mais baixa: a tampa apoia em cima dela e a lingueta desce pelo rasgo da borda
        const Hf = Hb - e;
        // os dentes atravessam o fundo e param rente a ele; o rasgo é a espessura x a largura do dente, mais a folga
        const td = kt ? e + 0.5 : e + 2, fd = c, cf = w => Math.min(td * 0.4, w * 0.2);
        // painel com linguetas na borda livre: base de A a B (dobra), largura h para o lado n
        const comLinguetas = (A, B, n, h, posicoes, tw, ia = 0, ib = 0) => {
            const u = unit(sub(B, A)), Lr = comp(sub(B, A));
            const a0 = add(A, mul(u, ia)), b0 = add(B, mul(u, -ib));
            const pts = [a0, b0, add(b0, mul(n, h))], ch = cf(tw);
            // o contorno volta de B para A: os dentes têm que vir do mais longe para o mais perto de A,
            // senão a linha vai e volta e corta a base deles
            for (const k of posicoes.slice().sort((m, o) => o - m)) {
                const m = ia + (Lr - ia - ib) * k, base = add(A, add(mul(u, m), mul(n, h)));
                pts.push(add(base, mul(u, tw / 2)), add(add(base, mul(u, tw / 2 - ch)), mul(n, td)), add(add(base, mul(u, -tw / 2 + ch)), mul(n, td)), add(base, mul(u, -tw / 2)));
            }
            pts.push(add(a0, mul(n, h)));
            return pts;
        };
        const rasgo2 = (x0, y0, w, h) => [...rect(x0, y0, w, h), [x0, y0]];
        // frente dupla
        const twF = clamp(Lb * 0.18, 10, 40);
        // parede dupla: tira entre as duas dobras (só no material grosso) e parede de dentro com os dentes
        const dupla = (pai, A, B, n, larg, pos, tw, h = Hin, furos = []) => {
            if (larg) {
                const A2 = add(A, mul(n, larg)), B2 = add(B, mul(n, larg));
                pai = face(P, [A, B, B2, A2], pai, [A, B], 90, furos);
                A = A2; B = B2;
            }
            face(P, comLinguetas(A, B, n, h, pos, tw), pai, [A, B], larg ? 90 : 178);
        };
        // rasgo no fundo, onde a parede de dentro desce: começa em "ini" a partir da dobra
        const ini = m => kt ? m - e / 2 - c / 4 : -0.3, lr = m => kt ? e + c : (m + 1) * e + 0.6 + c;
        const fr = marcar(P, face(P, rect(q, -Hf, Lb - 2 * q, Hf), fundo, [[q, 0], [Lb - q, 0]], 90), 'frente');
        const iL = 2 * e + 0.5;
        // rasgo na borda de cima da frente, por onde entra a lingueta da tampa (twT = largura dela)
        const xT = 3 * e + c, twT = (Lb - 2 * xT) * 0.6, r0 = Lb / 2 - twT / 2 - c, r1 = Lb / 2 + twT / 2 + c;
        const rasgoT = kt ? [rect(r0, -Hf - sF / 2 - (e + c) / 2, r1 - r0, e + c)] : [];
        dupla(fr, [iL, -Hf], [Lb - iL, -Hf], [0, -1], sF, [0.25, 0.75], twF, Hin - e, rasgoT);
        // material fino: não há borda, então o rasgo é um corte na própria dobra
        if (!kt) P.dobras.splice(P.dobras.length - 1, 1, [[iL, -Hf], [r0, -Hf]], [[r1, -Hf], [Lb - iL, -Hf]]);
        notas.push('Para fechar, passe a lingueta da tampa pelo rasgo da borda da frente: ela desce entre as duas paredes e prende a tampa.');
        for (const k of [0.25, 0.75]) { const xc = iL + (Lb - 2 * iL) * k; P.cortes.push(rasgo2(xc - twF / 2 - fd / 2, ini(sF), twF + fd, lr(1))); }
        if (kt) notas.push(`Rasgos do fundo: ${fmt(e + c)} mm de largura (papelão de ${fmt(e)} + ${fmt(c)} de folga).`);
        // fundo de trás
        const tr = marcar(P, face(P, rect(q, Wb, Lb - 2 * q, Hb), fundo, [[q, Wb], [Lb - q, Wb]], 90), 'tras');
        // orelhas nas pontas da frente e de trás (ficam presas dentro das laterais duplas)
        const de = clamp(Wb * 0.3, 10, 45), iaO = e + 0.5, ibO = Math.max(2, e + 1);
        const orelha = (pai, A0, B0, n) => { const [A, B] = encurtar(A0, B0, canto(e), canto(e)); face(P, trap(A, B, n, de, iaO, ibO), pai, [A, B], 92); };
        orelha(fr, [q, 0], [q, -Hf], [-1, 0]); orelha(fr, [Lb - q, 0], [Lb - q, -Hf], [1, 0]);
        orelha(tr, [q, Wb], [q, Wb + Hb], [-1, 0]); orelha(tr, [Lb - q, Wb], [Lb - q, Wb + Hb], [1, 0]);
        // laterais duplas
        const iF = (kt ? sF + e : 2 * e) + 1, iT = e + 1, twL = clamp(Wb * 0.18, 10, 40);
        const le = marcar(P, face(P, rect(-Hb, 0, Hb, Wb), fundo, [[0, 0], [0, Wb]], 90), 'esquerda');
        const ld = marcar(P, face(P, rect(Lb, 0, Hb, Wb), fundo, [[Lb, 0], [Lb, Wb]], 90), 'direita');
        dupla(le, [-Hb, Wb - iT], [-Hb, iF], [-1, 0], sL, [0.7, 0.3], twL);
        dupla(ld, [Lb + Hb, iF], [Lb + Hb, Wb - iT], [1, 0], sL, [0.3, 0.7], twL);
        for (const k of [0.3, 0.7]) {
            const yc = iF + (Wb - iF - iT) * k;
            P.cortes.push(rasgo2(ini(sL), yc - twL / 2 - fd / 2, lr(2), twL + fd), rasgo2(Lb - ini(sL) - lr(2), yc - twL / 2 - fd / 2, lr(2), twL + fd));
        }
        // tampa acoplada com abas laterais e lingueta de encaixe na frente
        // (a tampa desce entre as laterais duplas e apoia na frente; a lingueta entra pelo rasgo, entre as duas paredes)
        const y0 = Wb + Hb, Wl = Wb - (kt ? sF / 2 : e / 2), x0 = xT, x1 = Lb - x0, yd = y0 + canto(e);
        const tampa = marcar(P, face(P, rect(x0, y0, x1 - x0, Wl), tr, [[x0, y0], [x1, y0]], 90, [], { angAberta: 25 }), 'tampa');
        const fh = clamp(Hb * 0.5, 8, 35), yf = y0 + Wl;
        // as abas laterais param antes da parede de dentro da frente
        const yfl = y0 + Wb - sF - e / 2 - c - 0.5;
        face(P, trap([x0, yfl], [x0, yd], [-1, 0], fh, fh * 0.5, Math.max(fh * 0.3, e + 1)), tampa, [[x0, yfl], [x0, yd]], 92);
        face(P, trap([x1, yd], [x1, yfl], [1, 0], fh, Math.max(fh * 0.3, e + 1), fh * 0.5), tampa, [[x1, yd], [x1, yfl]], 92);
        const lg = lingueta([x0, yf], [x1, yf], [0, 1], Math.min(clamp(Hb * 0.7, 12, 45), Hb - e - 1), (x1 - x0 - twT) / 2);
        face(P, lg, tampa, [lg[0], lg[1]], 92);
        pecas.push(P);
        notas.push('Sem cola: dobre as orelhas da frente e de trás para dentro, depois role as laterais e a frente por cima delas e encaixe as linguetas nos rasgos do fundo.');
        if (e < 0.3) avisos.push('Material muito fino para a caixa correio: use cartão ou ondulado.');
        if (Hb < 3 * td + 5) avisos.push('Altura baixa para as travas: aumente a altura.');
    } else if (modelo === 'bombom') {
        const Lb = L + e + 2 * e * kt, Wb = W + e, Hb = H + e, g = abaCola(Math.min(Lb, Wb), e);
        const P = Peca('Caixa', { modo: 'mesa', pos: [0, 0, 0] });
        const B = bandeja(P, Lb, Wb, Hb, g, { e, dhFrente: -e * kt / 2, dhLado: -e * kt / 2 }), bq = e * kt;
        // tampa por fora: as abas descem uma espessura (+ folga) para fora das paredes
        const m = e + c, y0 = Wb + Hb, Wl = Wb + m, x0 = -m, x1 = Lb + m, yt = y0 + Wl - canto(e);
        const tampa = marcar(P, face(P, rect(x0, y0, x1 - x0, Wl), B.tr, [[bq, y0], [Lb - bq, y0]], 90, [], { angAberta: 25 }), 'tampa');
        const fh = clamp(Hb * 0.5, 10, 25);
        const lg = lingueta([x0, y0 + Wl], [x1, y0 + Wl], [0, 1], fh, 1);
        face(P, lg, tampa, [lg[0], lg[1]], 92);
        face(P, trap([x0, yt], [x0, y0], [-1, 0], fh, fh * 0.5, fh * 0.3), tampa, [[x0, yt], [x0, y0]], 90);
        face(P, trap([x1, y0], [x1, yt], [1, 0], fh, fh * 0.3, fh * 0.5), tampa, [[x1, y0], [x1, yt]], 90);
        // berço com furos
        const Li = gr ? L - e - folga : Lb - 2 * e - 1, Wi = gr ? W - e - folga : Wb - 2 * e - 1, hb = Math.max(6, Hb * 0.45);
        const nc = Math.round(p.colunas), nl = Math.round(p.linhas);
        const r = Math.min(Li / nc, Wi / nl) * 0.36;
        const furos = [];
        for (let i = 0; i < nc; i++) for (let j = 0; j < nl; j++) furos.push(circulo([Li * (i + 0.5) / nc, Wi * (j + 0.5) / nl], r));
        const be = Peca('Berço', { modo: 'virada', pos: [0, hb, 0] });
        const top = face(be, rect(0, 0, Li, Wi), -1, null, 0, furos);
        face(be, rect(0, -hb, Li, hb), top, [[0, 0], [Li, 0]], 90);
        face(be, rect(0, Wi, Li, hb), top, [[0, Wi], [Li, Wi]], 90);
        const bc = canto(e);
        face(be, rect(-hb, bc, hb, Wi - 2 * bc), top, [[0, bc], [0, Wi - bc]], 90);
        face(be, rect(Li, bc, hb, Wi - 2 * bc), top, [[Li, bc], [Li, Wi - bc]], 90);
        pecas.push(P, be);
        notas.push(`Berço com ${nc * nl} furos de ${fmt(2 * r)} mm.`);
    } else if (modelo === 'sacola') {
        const g = abaCola(Math.min(L, W), e), hm = clamp(H * 0.12, 20, 40);
        if (gr) avisos.push('Sacola é para papel ou cartão (até 1,5 mm): a barra dobrada não fecha no ondulado.');
        const P = Peca('Sacola', { modo: 'empe', pos: [0, H / 2, 0] });
        const T = tubo(P, L, W, H, g);
        const X = T.X;
        for (let i = 0; i < 4; i++) {
            const furos = [];
            if (i === 0 || i === 2) {
                const w = X[i + 1] - X[i];
                for (const k of [0.3, 0.7]) furos.push(circulo([X[i] + w * k, H + hm / 2], 2.5, 20));
                P.faces[T.f[i]].furos.push(...[0.3, 0.7].map(k => circulo([X[i] + w * k, H - hm / 2], 2.5, 20)));
            }
            face(P, rect(X[i], H, X[i + 1] - X[i], hm), T.f[i], [[X[i], H], [X[i + 1], H]], 178, furos);
        }
        const dA = W / 2 + Math.min(15, W * 0.2);
        face(P, rect(X[0], -dA, L, dA), T.f[0], [[X[0], 0], [X[1], 0]], 90);
        face(P, rect(X[2], -dA, L, dA), T.f[2], [[X[2], 0], [X[3], 0]], 89);
        for (const k of [1, 3]) {
            const a = X[k], b = X[k + 1], dd = W / 2 - 1;
            face(P, trap([a, 0], [b, 0], [0, -1], dd, dd * 0.9, dd * 0.9), T.f[k], [[a, 0], [b, 0]], 88);
            const xm = (a + b) / 2;
            P.dobras.push([[xm, 0], [xm, H + hm]], [[a, 0], [xm, W / 2]], [[b, 0], [xm, W / 2]]);
        }
        pecas.push(P);
        notas.push('Passe a cordinha ou a fita pelos 4 furos depois de dobrar a barra para dentro.');
    }
    if (gr) notas.push(`Ondulado de ${fmt(e)} mm: painéis, abas e folgas já compensam a espessura (as medidas continuam internas). Traços da dobra com no mínimo ${fmt(e)} mm. Dobre com o vinco para dentro.`);
    return pecas;
}

// ------------------------------------------------------------ linhas de uma peça de papel
const EPS = 1e-3;
function subtrair(ints, a, b) {
    const out = [];
    for (const [x, y] of ints) {
        if (b <= x || a >= y) { out.push([x, y]); continue; }
        if (a > x) out.push([x, a]);
        if (b < y) out.push([b, y]);
    }
    return out;
}
function cobertura(P, Q, A, B) {
    const d = sub(Q, P), L2 = d[0] * d[0] + d[1] * d[1];
    if (L2 < 1e-12) return null;
    const L = Math.sqrt(L2);
    const dist = X => Math.abs((X[0] - P[0]) * d[1] - (X[1] - P[1]) * d[0]) / L;
    if (dist(A) > EPS || dist(B) > EPS) return null;
    let ta = ((A[0] - P[0]) * d[0] + (A[1] - P[1]) * d[1]) / L2, tb = ((B[0] - P[0]) * d[0] + (B[1] - P[1]) * d[1]) / L2;
    if (ta > tb) [ta, tb] = [tb, ta];
    if (tb <= EPS / L || ta >= 1 - EPS / L) return null;
    return [ta, tb];
}
const segs = pl => { const o = []; for (let i = 0; i + 1 < pl.length; i++) o.push([pl[i], pl[i + 1]]); return o; };

function linhasPapel(P) {
    const dob = P.dobras.flatMap(segs);
    const cortes = [];
    for (const f of P.faces) {
        const pts = f.pts;
        for (let i = 0; i < pts.length; i++) {
            const A = pts[i], B = pts[(i + 1) % pts.length];
            let ints = [[0, 1]];
            for (const [a, b] of dob) { const c = cobertura(A, B, a, b); if (c) ints = subtrair(ints, c[0], c[1]); if (!ints.length) break; }
            for (const [a, b] of cortes) { if (!ints.length) break; const c = cobertura(A, B, a, b); if (c) ints = subtrair(ints, c[0], c[1]); }
            const L = comp(sub(B, A));
            for (const [x, y] of ints) if ((y - x) * L > 0.01) cortes.push([add(A, mul(sub(B, A), x)), add(A, mul(sub(B, A), y))]);
        }
    }
    const furos = P.faces.flatMap(f => f.furos.map(h => [...h, h[0]]));
    return { corte: [...juntar(cortes), ...furos, ...P.cortes], dobra: juntar(dob) };
}

// junta segmentos soltos em linhas contínuas (o laser corta mais rápido e sem pontinhos)
export function juntar(lista) {
    const k = p => Math.round(p[0] * 100) + ',' + Math.round(p[1] * 100);
    const mapa = new Map();
    lista.forEach((s, i) => { for (const p of s) { const c = k(p); if (!mapa.has(c)) mapa.set(c, []); mapa.get(c).push(i); } });
    const usado = new Array(lista.length).fill(false), out = [];
    const prox = p => { for (const i of mapa.get(k(p)) || []) if (!usado[i]) return i; return -1; };
    for (let i = 0; i < lista.length; i++) {
        if (usado[i]) continue;
        usado[i] = true;
        const pl = [lista[i][0], lista[i][1]];
        for (let fim = 0; fim < 2; fim++) {
            for (;;) {
                const ponta = pl[pl.length - 1], j = prox(ponta);
                if (j < 0) break;
                usado[j] = true;
                const s = lista[j];
                pl.push(k(s[0]) === k(ponta) ? s[1] : s[0]);
            }
            pl.reverse();
        }
        out.push(pl);
    }
    return out;
}

// ------------------------------------------------------------ madeira (encaixe tipo dente)
const nSeg = (len, fw) => { let n = Math.max(3, Math.floor(len / fw)); if (n % 2 === 0) n--; return n; };
// painel w x h; tipos das bordas [baixo, direita, cima, esquerda]: M (dente para fora nas pontas),
// F (o contrário), S (reta), T (reta com "tampo" = lista de pontos de w,h até 0,h)
function painel(w, h, tipos, t, fw, tampo) {
    const C = [[0, 0], [w, 0], [w, h], [0, h]], U = [[1, 0], [0, 1], [-1, 0], [0, -1]], N = [[0, 1], [-1, 0], [0, -1], [1, 0]];
    const lens = [w, h, w, h];
    const ns = tipos.map((tp, i) => (tp === 'M' || tp === 'F') ? nSeg(lens[i], fw) : 1);
    const off = (i, k) => { const tp = tipos[i]; if (tp !== 'M' && tp !== 'F') return 0; const par = k % 2 === 0; return tp === 'M' ? (par ? 0 : t) : (par ? t : 0); };
    const canto = i => { const j = (i + 3) % 4, a = off(j, ns[j] - 1), b = off(i, 0); return [C[i][0] + N[j][0] * a + N[i][0] * b, C[i][1] + N[j][1] * a + N[i][1] * b]; };
    const pts = [];
    for (let i = 0; i < 4; i++) {
        pts.push(canto(i));
        if (tipos[i] === 'T') { pts.push(...tampo); continue; }
        for (let k = 1; k < ns[i]; k++) {
            const s = lens[i] * k / ns[i], p = [C[i][0] + U[i][0] * s, C[i][1] + U[i][1] * s], a = off(i, k - 1), b = off(i, k);
            if (a !== b) pts.push([p[0] + N[i][0] * a, p[1] + N[i][1] * a], [p[0] + N[i][0] * b, p[1] + N[i][1] * b]);
        }
    }
    return limpar(pts);
}
function limpar(pts) {
    const o = [];
    for (const p of pts) { const q = o[o.length - 1]; if (!q || Math.abs(q[0] - p[0]) > 1e-6 || Math.abs(q[1] - p[1]) > 1e-6) o.push(p); }
    const a = o[0], z = o[o.length - 1];
    if (o.length > 1 && Math.abs(a[0] - z[0]) < 1e-6 && Math.abs(a[1] - z[1]) < 1e-6) o.pop();
    return o;
}
const area = pts => { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
// desloca o contorno d mm para fora (d < 0: para dentro), com quina viva
function deslocar(pts, d) {
    if (!d) return pts;
    const ccw = area(pts) > 0, n = pts.length, out = [];
    for (let i = 0; i < n; i++) {
        const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n];
        const u1 = unit(sub(b, a)), u2 = unit(sub(c, b));
        let n1 = [u1[1], -u1[0]], n2 = [u2[1], -u2[0]];
        if (!ccw) { n1 = mul(n1, -1); n2 = mul(n2, -1); }
        const dd = 1 + n1[0] * n2[0] + n1[1] * n2[1];
        if (dd < 0.05) { out.push(add(b, mul(n1, d))); continue; }
        out.push(add(b, mul(add(n1, n2), d / dd)));
    }
    return out;
}
// divisória com rasgos (de cima ou de baixo) nas posições xs
function divisoria(a, hd, xs, sw, deCima) {
    xs = xs.slice().sort((p, q) => p - q);
    if (deCima) {
        const pts = [[0, 0], [a, 0], [a, hd]];
        for (const x of xs.slice().reverse()) pts.push([x + sw / 2, hd], [x + sw / 2, hd / 2], [x - sw / 2, hd / 2], [x - sw / 2, hd]);
        pts.push([0, hd]);
        return pts;
    }
    const pts = [[0, 0]];
    for (const x of xs) pts.push([x - sw / 2, 0], [x - sw / 2, hd / 2], [x + sw / 2, hd / 2], [x + sw / 2, 0]);
    pts.push([a, 0], [a, hd], [0, hd]);
    return pts;
}

function madeira(modelo, p, avisos, notas) {
    const t = p.e, fw = Math.max(p.dente, 2 * t), L = p.L, W = p.W, H = p.H;
    const Lo = L + 2 * t, Wo = W + 2 * t, Ho = H + t;
    if (Math.min(Lo, Wo, Ho) / 3 < t * 1.2) avisos.push('Caixa pequena para essa espessura: os dentes ficam muito finos.');
    const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], mZ = [0, 0, -1];
    const pecas = [];
    const add3 = (nome, contorno, furos, O, ex, ey, extra = {}) => pecas.push({ nome, contorno, furos, O, ex, ey, ...extra });
    add3('Fundo', painel(Lo, Wo, ['M', 'M', 'M', 'M'], t, fw), [], [0, 0, Wo], X, mZ, { grav: 'fundo' });
    add3('Frente', painel(Lo, Ho, ['F', 'M', 'S', 'M'], t, fw), [], [0, 0, Wo - t], X, Y, { grav: 'frente' });
    add3('Trás', painel(Lo, Ho, ['F', 'M', 'S', 'M'], t, fw), [], [0, 0, 0], X, Y, { grav: 'tras' });
    let lado, furosLado = [];
    if (modelo === 'maleta') {
        const hh = p.alca, r = Math.min(Wo / 2, hh);
        const tampo = [[Wo, Ho]];
        for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16; tampo.push([Wo / 2 + (Wo / 2) * Math.cos(a), Ho + hh - r + r * Math.sin(a)]); }
        tampo.push([0, Ho]);
        lado = painel(Wo, Ho, ['F', 'F', 'T', 'F'], t, fw, tampo);
        const hp = clamp(hh * 0.6, 30, 50), vb = Math.max(Ho - hp * 0.3, Ho + hh - r * 0.35 - hp - 4);
        furosLado = [rect(Wo / 2 - t / 2 - 0.1, vb + hp * 0.2 - 0.1, t + 0.2, hp * 0.6 + 0.2)];
        const comp2 = Lo - 2 * t, lw = Math.min(95, comp2 * 0.5), lh = Math.min(24, hp * 0.45);
        const alca = [[0, 0], [comp2, 0], [comp2, hp * 0.2], [comp2 + t, hp * 0.2], [comp2 + t, hp * 0.8], [comp2, hp * 0.8], [comp2, hp], [0, hp], [0, hp * 0.8], [-t, hp * 0.8], [-t, hp * 0.2], [0, hp * 0.2]];
        add3('Alça', alca, [rasgo(comp2 / 2, hp / 2, lw, lh)], [t, vb, Wo / 2 - t / 2], X, Y);
        if (hp < lh + 12) avisos.push('Alça baixa: aumente a altura da alça.');
        notas.push('A alça encaixa nos rasgos das laterais: monte as laterais com a alça antes de fechar a frente e o fundo.');
    } else lado = painel(Wo, Ho, ['F', 'F', 'S', 'F'], t, fw);
    add3('Lateral esquerda', lado, furosLado, [t, 0, 0], Z, Y, { grav: 'esquerda' });
    add3('Lateral direita', lado, furosLado, [Lo, 0, 0], Z, Y, { grav: 'direita' });
    if (modelo === 'presente' || modelo === 'visor' || modelo === 'bombom') {
        const fol = 0.3, gL = Lo - 2 * t - 2 * fol, gW = Wo - 2 * t - 2 * fol;
        let furoT = [], furoG = [];
        if (modelo === 'visor') {
            const m = clamp(p.margem, t + 9, Math.min(Lo, Wo) / 2 - 5);
            if (m > p.margem) avisos.push(`A margem do visor na madeira precisa de pelo menos ${fmt(t + 9)} mm.`);
            furoT = [retRedondo(m, m, Lo - 2 * m, Wo - 2 * m, 3)];
            const d = t + fol, aL = Lo - 2 * m + 8, aW = Wo - 2 * m + 8;
            furoG = [rect(m - 4 - d, m - 4 - d, aL, aW)];
            notas.push(`Visor: acrílico de ${fmt(aL)} × ${fmt(aW)} mm (até ${fmt(t)} mm de espessura), encaixado no recorte da guia e colado sob a tampa.`);
        }
        add3('Tampa', rect(0, 0, Lo, Wo), furoT, [0, Ho, Wo], X, mZ, { tampa: true, grav: 'tampa' });
        add3('Guia da tampa', rect(0, 0, gL, gW), furoG, [t + fol, Ho - t, Wo - t - fol], X, mZ, { tampa: true });
        notas.push('A guia é colada embaixo da tampa e encaixa por dentro da caixa.');
    }
    if (modelo === 'bombom') {
        const nc = Math.round(p.colunas), nl = Math.round(p.linhas), hd = H * 0.8, sw = t + 0.2, fol = 0.2;
        const cx = L / nc, cz = W / nl;
        const xsX = [], xsZ = [];
        for (let i = 1; i < nc; i++) xsX.push(i * cx - fol);
        for (let j = 1; j < nl; j++) xsZ.push(j * cz - fol);
        for (let j = 1; j < nl; j++) add3(`Divisória ${j}`, divisoria(L - 2 * fol, hd, xsX, sw, true), [], [t + fol, t, t + j * cz - t / 2], X, Y);
        for (let i = 1; i < nc; i++) add3(`Divisória ${nl - 1 + i}`, divisoria(W - 2 * fol, hd, xsZ, sw, false), [], [t + i * cx + t / 2, t, t + fol], Z, Y);
        if (nc > 1 || nl > 1) notas.push(`${nc * nl} espaços de ${fmt(cx - t)} × ${fmt(cz - t)} mm.`);
    }
    return pecas;
}

// ------------------------------------------------------------ montagem das folhas
export const fmt = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
function caixa2(pls) {
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    for (const pl of pls) for (const q of pl) { if (q[0] < a) a = q[0]; if (q[1] < b) b = q[1]; if (q[0] > c) c = q[0]; if (q[1] > d) d = q[1]; }
    return { x0: a, y0: b, x1: c, y1: d };
}
const mover = (pl, dx, dy) => pl.map(q => [q[0] + dx, q[1] + dy]);

// distribui as peças em fileiras e devolve o deslocamento de cada uma
function distribuir(caixas, folga = 6) {
    const areaT = caixas.reduce((s, c) => s + (c.x1 - c.x0) * (c.y1 - c.y0), 0);
    const larg = Math.max(...caixas.map(c => c.x1 - c.x0), Math.sqrt(areaT) * 1.5);
    const ordem = caixas.map((c, i) => i).sort((i, j) => (caixas[j].y1 - caixas[j].y0) - (caixas[i].y1 - caixas[i].y0));
    const des = [];
    let x = 0, y = 0, alt = 0;
    for (const i of ordem) {
        const c = caixas[i], w = c.x1 - c.x0, h = c.y1 - c.y0;
        if (x > 0 && x + w > larg) { x = 0; y -= alt + folga; alt = 0; }
        des[i] = [x - c.x0, y - h - c.y0];
        x += w + folga; alt = Math.max(alt, h);
    }
    return des;
}

export function gerar(o) {
    const modelo = MODELOS.find(m => m.id === o.modelo) || MODELOS[0];
    const avisos = [], notas = [];
    folgaManual = o.folga != null && o.folga >= 0 ? Number(o.folga) : null;
    const p = { e: o.espessura, dente: o.dente };
    for (const [id, , pad] of modelo.campos) { const [a, b] = LIMITES[id]; p[id] = clamp(Number(o.medidas[id] ?? pad) || pad, a, b); }
    if (o.material === 'madeira' && modelo.madeira) {
        const pecas = madeira(modelo.id, p, avisos, notas);
        const k = (o.kerf || 0) / 2;
        const linhas = pecas.map(pc => [[...deslocar(pc.contorno, k)], ...pc.furos.map(f => deslocar(f, -k))]);
        const des = distribuir(linhas.map(l => caixa2(l)));
        const corte = [];
        pecas.forEach((pc, i) => {
            pc.desloc = des[i];
            for (const pl of linhas[i]) corte.push(mover([...pl, pl[0]], des[i][0], des[i][1]));
            pc.rotulo = [centro(pc.contorno)[0] + des[i][0], centro(pc.contorno)[1] + des[i][1]];
        });
        return { tipo: 'madeira', modelo: modelo.id, pecas, corte, dobra: [], caixa: caixa2(corte), avisos, notas, p };
    }
    const pecas = papel(modelo.id, p, avisos, notas);
    const lin = pecas.map(linhasPapel);
    const des = distribuir(lin.map(l => caixa2([...l.corte, ...l.dobra])), 10);
    const corte = [], dobra = [];
    pecas.forEach((pc, i) => {
        const [dx, dy] = des[i];
        for (const f of pc.faces) { f.pts = mover(f.pts, dx, dy); f.furos = f.furos.map(h => mover(h, dx, dy)); if (f.eixo) f.eixo = mover(f.eixo, dx, dy); }
        for (const pl of lin[i].corte) corte.push(mover(pl, dx, dy));
        for (const pl of lin[i].dobra) dobra.push(mover(pl, dx, dy));
        const raiz = pc.faces[0].pts;
        pc.rotulo = centro(raiz);
    });
    return { tipo: 'papel', modelo: modelo.id, pecas, corte, dobra, caixa: caixa2([...corte, ...dobra]), avisos, notas, p };
}

// linha pontilhada/perfurada: traços de "traco" mm com "espaco" mm entre eles, centrados na linha
export function tracejar(pl, traco, espaco) {
    const L = []; let tot = 0;
    for (let i = 0; i + 1 < pl.length; i++) { const l = comp(sub(pl[i + 1], pl[i])); L.push(l); tot += l; }
    if (tot < 1e-6) return [];
    const passo = traco + espaco;
    let n = Math.floor((tot + espaco) / passo), ini, tr = traco;
    if (n < 1) { n = 1; tr = Math.min(traco, tot * 0.6); ini = (tot - tr) / 2; }
    else ini = (tot - (n * passo - espaco)) / 2;
    const ponto = s => { for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) return add(pl[i], mul(sub(pl[i + 1], pl[i]), L[i] ? Math.min(1, s / L[i]) : 0)); s -= L[i]; } };
    const out = [];
    for (let k = 0; k < n; k++) {
        const a = ini + k * passo, b = a + tr;
        const pts = [ponto(a)];
        let acc = 0;
        for (let i = 0; i < L.length; i++) { acc += L[i]; if (acc > a && acc < b) pts.push(pl[i + 1]); }
        pts.push(ponto(b));
        out.push(pts);
    }
    return out;
}

// linhas finais para a prévia e para os arquivos
export function linhasFinais(res, o) {
    let dobra = res.dobra;
    if (res.tipo === 'papel' && o.dobra !== 'vinco') {
        let [tr, es] = o.dobra === 'perfurada' ? [o.perfTraco, o.perfEspaco] : [o.pontTraco, o.pontEspaco];
        if (res.p.e >= ONDULADO) { tr = Math.max(tr, res.p.e); es = Math.max(es, res.p.e * 0.6); }
        dobra = dobra.flatMap(pl => tracejar(pl, Math.max(0.2, tr), Math.max(0.2, es)));
    }
    return { corte: res.corte, dobra };
}
