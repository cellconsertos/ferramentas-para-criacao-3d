// geometria.js - motor 2D/2.5D do gerador (mesma lógica do letra_com_nome.scad)
// Usa ClipperLib (global) para uniões, recortes e contornos.
// Todas as medidas da interface estão em mm. Internamente o Clipper usa
// inteiros: 1 mm = ESC unidades.

const CL = globalThis.ClipperLib;
export const ESC = 1000;
const NZ = CL.PolyFillType.pftNonZero;
const EPS = 0.05;

// ------------------------------------------------------------ básicos
export function paraClipper(polys) {
    return polys
        .filter(p => p.length >= 3)
        .map(p => p.map(([x, y]) => ({ X: Math.round(x * ESC), Y: Math.round(y * ESC) })));
}

function executar(tipo, a, b) {
    const c = new CL.Clipper();
    if (a.length) c.AddPaths(a, CL.PolyType.ptSubject, true);
    if (b && b.length) c.AddPaths(b, CL.PolyType.ptClip, true);
    const sol = new CL.Paths();
    c.Execute(tipo, sol, NZ, NZ);
    return sol;
}

export function uniao(...listas) {
    const todos = [].concat(...listas.filter(Boolean));
    return todos.length ? executar(CL.ClipType.ctUnion, todos) : [];
}
export function diferenca(a, b) {
    if (!a.length) return [];
    if (!b || !b.length) return a;
    return executar(CL.ClipType.ctDifference, a, b);
}
export function intersecao(a, b) {
    if (!a.length || !b.length) return [];
    return executar(CL.ClipType.ctIntersection, a, b);
}

// redondo = cantos arredondados; senão cantos vivos (como offset(delta) do OpenSCAD)
export function deslocar(p, mm, redondo = true) {
    if (!mm || !p.length) return p;
    const co = new CL.ClipperOffset(4, 0.03 * ESC);
    co.AddPaths(p, redondo ? CL.JoinType.jtRound : CL.JoinType.jtMiter, CL.EndType.etClosedPolygon);
    const sol = new CL.Paths();
    co.Execute(sol, mm * ESC);
    return sol;
}

// "fechamento": expande e contrai -> une partes separadas por vãos < 2r
export function fechar(p, r) {
    return r > 0 ? deslocar(deslocar(p, r), -r) : p;
}

// suaviza bordas serrilhadas (usado no PNG)
export function suavizar(p, r) {
    return r > 0 ? deslocar(deslocar(deslocar(p, r), -2 * r), r) : p;
}

export function limpar(p, tolMm = 0.005) {
    return CL.Clipper.CleanPolygons(p, tolMm * ESC);
}

// aplica uma função (x,y em mm) -> [x,y] em mm
export function aplicar(p, f) {
    return p.map(c => c.map(pt => {
        const [x, y] = f(pt.X / ESC, pt.Y / ESC);
        return { X: Math.round(x * ESC), Y: Math.round(y * ESC) };
    }));
}

export function caixa(p) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const c of p) for (const pt of c) {
        if (pt.X < x0) x0 = pt.X; if (pt.X > x1) x1 = pt.X;
        if (pt.Y < y0) y0 = pt.Y; if (pt.Y > y1) y1 = pt.Y;
    }
    if (x0 === Infinity) return { x0: 0, y0: 0, x1: 0, y1: 0, l: 0, a: 0 };
    return { x0: x0 / ESC, y0: y0 / ESC, x1: x1 / ESC, y1: y1 / ESC, l: (x1 - x0) / ESC, a: (y1 - y0) / ESC };
}

// envoltória convexa (contorno da letra ignorando furos e reentrâncias)
export function envoltoria(p) {
    const pts = [];
    for (const c of p) for (const pt of c) pts.push([pt.X, pt.Y]);
    if (pts.length < 3) return [];
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cruz = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const baixo = [], cima = [];
    for (const q of pts) {
        while (baixo.length >= 2 && cruz(baixo[baixo.length - 2], baixo[baixo.length - 1], q) <= 0) baixo.pop();
        baixo.push(q);
    }
    for (let i = pts.length - 1; i >= 0; i--) {
        const q = pts[i];
        while (cima.length >= 2 && cruz(cima[cima.length - 2], cima[cima.length - 1], q) <= 0) cima.pop();
        cima.push(q);
    }
    cima.pop(); baixo.pop();
    return [baixo.concat(cima).map(([X, Y]) => ({ X, Y }))];
}

// faixa com pontas redondas ligando dois pontos (mm)
export function capsula(a, b, largura) {
    const co = new CL.ClipperOffset(4, 0.03 * ESC);
    co.AddPath([{ X: Math.round(a[0] * ESC), Y: Math.round(a[1] * ESC) },
                { X: Math.round(b[0] * ESC), Y: Math.round(b[1] * ESC) }],
               CL.JoinType.jtRound, CL.EndType.etOpenRound);
    const sol = new CL.Paths();
    co.Execute(sol, (largura / 2) * ESC);
    return sol;
}

// transforma uma linha (traço de SVG) em área com a largura dada
export function tracar(pontos, largura, fechado) {
    if (pontos.length < 2 || !(largura > 0)) return [];
    const co = new CL.ClipperOffset(4, 0.03 * ESC);
    co.AddPath(pontos.map(([x, y]) => ({ X: Math.round(x * ESC), Y: Math.round(y * ESC) })),
               CL.JoinType.jtRound, fechado ? CL.EndType.etClosedLine : CL.EndType.etOpenRound);
    const sol = new CL.Paths();
    co.Execute(sol, (largura / 2) * ESC);
    return sol;
}

// ponto do contorno mais próximo de (x, y)
export function pontoMaisProximo(p, x, y) {
    let melhor = null, dMin = Infinity;
    for (const c of p) for (let i = 0; i < c.length; i++) {
        const a = c[i], b = c[(i + 1) % c.length];
        const ax = a.X / ESC, ay = a.Y / ESC, bx = b.X / ESC, by = b.Y / ESC;
        const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
        let t = l2 ? ((x - ax) * dx + (y - ay) * dy) / l2 : 0;
        t = Math.max(0, Math.min(1, t));
        const px = ax + t * dx, py = ay + t * dy, d = (px - x) ** 2 + (py - y) ** 2;
        if (d < dMin) { dMin = d; melhor = [px, py]; }
    }
    return melhor;
}

function arvore(p) {
    const c = new CL.Clipper();
    c.StrictlySimple = true;   // separa furos que encostam no contorno
    if (p.length) c.AddPaths(p, CL.PolyType.ptSubject, true);
    const pt = new CL.PolyTree();
    c.Execute(CL.ClipType.ctUnion, pt, NZ, NZ);
    return pt;
}

// quantas peças separadas existem
export function contarPecas(p) {
    let n = 0;
    const visitar = no => { n++; for (const b of no.Childs()) for (const i of b.Childs()) visitar(i); };
    for (const no of arvore(p).Childs()) visitar(no);
    return n;
}

// cada peça separada: [contorno externo + seus furos] e a área (mm²)
export function pecasSeparadas(p) {
    const r = [];
    const visitar = no => {
        const caminhos = [no.Contour()];
        for (const b of no.Childs()) { caminhos.push(b.Contour()); for (const i of b.Childs()) visitar(i); }
        r.push({ caminhos, area: areaTotal(caminhos) });
    };
    for (const no of arvore(p).Childs()) visitar(no);
    return r;
}

// remove pontos repetidos e pontos alinhados (numa reta) - senão o
// triangulador some com eles só na tampa e a malha fica com frestas
function semAlinhados(c) {
    let pts = c.slice();
    let mudou = true;
    while (mudou && pts.length > 3) {
        mudou = false;
        const out = [];
        for (let i = 0; i < pts.length; i++) {
            const a = out.length ? out[out.length - 1] : pts[pts.length - 1];
            const b = pts[i], d = pts[(i + 1) % pts.length];
            const cruz = (b.X - a.X) * (d.Y - a.Y) - (b.Y - a.Y) * (d.X - a.X);
            if ((b.X === a.X && b.Y === a.Y) || cruz === 0) { mudou = true; continue; }
            out.push(b);
        }
        pts = out;
    }
    return pts;
}

// converte para [{contorno:[[x,y]], buracos:[[[x,y]]]}] em mm (para extrudar)
export function paraFormas(p) {
    const formas = [];
    const mm = c => semAlinhados(c).map(pt => [pt.X / ESC, pt.Y / ESC]);
    const visitar = no => {
        const f = { contorno: mm(no.Contour()), buracos: [] };
        for (const b of no.Childs()) {
            f.buracos.push(mm(b.Contour()));
            for (const ilha of b.Childs()) visitar(ilha);
        }
        formas.push(f);
    };
    // encolhe 0,005 mm: separa pontos onde a forma encosta em si mesma
    // (estrangulamentos), que deixariam a malha "não-manifold"
    for (const no of arvore(limpar(deslocar(limpar(p), -0.005, false))).Childs()) visitar(no);
    return formas;
}

// ------------------------------------------------------------ texto
function achatar(cmds, saida) {
    let atual = null, px = 0, py = 0;
    const fecha = () => { if (atual && atual.length > 2) saida.push(atual); atual = null; };
    for (const c of cmds) {
        if (c.type === 'M') { fecha(); atual = [[c.x, -c.y]]; px = c.x; py = c.y; }
        else if (c.type === 'L') { atual.push([c.x, -c.y]); px = c.x; py = c.y; }
        else if (c.type === 'Q') {
            const n = 8;
            for (let i = 1; i <= n; i++) {
                const t = i / n, u = 1 - t;
                atual.push([u * u * px + 2 * u * t * c.x1 + t * t * c.x,
                            -(u * u * py + 2 * u * t * c.y1 + t * t * c.y)]);
            }
            px = c.x; py = c.y;
        } else if (c.type === 'C') {
            const n = 10;
            for (let i = 1; i <= n; i++) {
                const t = i / n, u = 1 - t;
                atual.push([u * u * u * px + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t * t * t * c.x,
                            -(u * u * u * py + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t * t * t * c.y)]);
            }
            px = c.x; py = c.y;
        } else if (c.type === 'Z') fecha();
    }
    fecha();
}

// texto -> caminhos (tamanho 100, linha de base em y = 0), com cache por fonte
const cacheTexto = new WeakMap();
export function textoCaminhos(fonte, texto, espacamento = 1) {
    return textoGlifos(fonte, texto, espacamento).tudo;
}

// mesmo texto, com cada letra separada: { glifos: [caminhos por letra], tudo }
export function textoGlifos(fonte, texto, espacamento = 1) {
    if (!cacheTexto.has(fonte)) cacheTexto.set(fonte, new Map());
    const cache = cacheTexto.get(fonte), chave = texto + '\u0000' + espacamento;
    if (!cache.has(chave)) {
        if (cache.size > 50) cache.clear();
        cache.set(chave, textoCaminhosSemCache(fonte, texto, espacamento));
    }
    return cache.get(chave);
}

function textoCaminhosSemCache(fonte, texto, espacamento) {
    const tam = 100, esc = tam / fonte.unitsPerEm;
    let glifos;
    try {
        glifos = fonte.stringToGlyphs(texto);        // com ligaduras da fonte
    } catch {
        glifos = Array.from(texto).map(ch => fonte.charToGlyph(ch));   // letra por letra
    }
    const porLetra = [];
    let x = 0;
    for (let i = 0; i < glifos.length; i++) {
        const g = glifos[i];
        const contornos = [];
        achatar(g.getPath(x, 0, tam).commands, contornos);
        const c = uniao(paraClipper(contornos));
        if (c.length) porLetra.push(c);
        let avanco = (g.advanceWidth || 0) * esc * espacamento;
        if (i < glifos.length - 1) avanco += fonte.getKerningValue(g, glifos[i + 1]) * esc;
        x += avanco;
    }
    return { glifos: porLetra, tudo: uniao(...porLetra) };
}

// ------------------------------------------------------------ padrões do fundo
function poligonoRegular(cx, cy, r, n, giro = 0) {
    const p = [];
    for (let k = 0; k < n; k++) {
        const a = giro + (2 * Math.PI * k) / n;
        p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return p;
}

// Padrão de furos SEM giro, centrado na origem, cobrindo um círculo de raio R.
// As coordenadas são arredondadas para a grade do Clipper de forma que bordas
// alinhadas de furos vizinhos fiquem EXATAMENTE na mesma reta (isso evita
// defeitos na malha). O giro do padrão é aplicado depois, na malha pronta.
const arred = v => Math.round(v * ESC) / ESC;
export function padraoFuros(tipo, furo, parede, R) {
    const polys = [];
    if (tipo === 'colmeia') {
        const r = furo / 2, rp = r + parede / Math.sqrt(3);
        const dx = 1.5 * rp, dy = Math.sqrt(3) * rp;
        const ni = Math.ceil(R / dx), nj = Math.ceil(R / dy) + 1;
        for (let i = -ni; i <= ni; i++) for (let j = -nj; j <= nj; j++)
            polys.push(poligonoRegular(i * dx, j * dy + (Math.abs(i) % 2 ? dy / 2 : 0), r, 6));
    } else if (tipo === 'circulos') {
        const p = furo + parede, dy = p * Math.sqrt(3) / 2;
        const ni = Math.ceil(R / p) + 1, nj = Math.ceil(R / dy);
        for (let j = -nj; j <= nj; j++) for (let i = -ni; i <= ni; i++)
            polys.push(poligonoRegular(i * p + (Math.abs(j) % 2 ? p / 2 : 0), j * dy, furo / 2, 24));
    } else if (tipo === 'losangos') {
        // furo = diagonal do losango; centros numa grade girada 45°
        const h = arred(furo / 2);                               // meia diagonal
        const q = arred((furo / Math.SQRT2 + parede) / Math.SQRT2);
        const n = Math.ceil(R / q / 2) + 2;
        for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
            const cx = (i - j) * q, cy = (i + j) * q;
            polys.push([[cx + h, cy], [cx, cy + h], [cx - h, cy], [cx, cy - h]]);
        }
    } else { // quadrados
        const a = arred(furo / 2), p = arred(furo + parede), n = Math.ceil(R / p);
        for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++)
            polys.push([[i * p - a, j * p - a], [i * p + a, j * p - a], [i * p + a, j * p + a], [i * p - a, j * p + a]]);
    }
    return paraClipper(polys);
}

// leva caminhos do sistema do padrão para o mundo
export function paraMundo(p, g) {
    const co = Math.cos(g.ang), si = Math.sin(g.ang);
    return aplicar(p, (x, y) => [x * co - y * si + g.mx, x * si + y * co + g.my]);
}

// ------------------------------------------------------------ contornos (auxiliares)
const PI2 = Math.PI * 2;
const emMm = c => c.map(pt => [pt.X / ESC, pt.Y / ESC]);

// só os contornos externos (sem os furos)
export function externos(p) { return p.filter(c => CL.Clipper.Orientation(c)); }
// tampa os furos
export function preencher(p) { return p.length ? uniao(externos(uniao(p))) : []; }

export function areaTotal(p) {
    let a = 0;
    for (const c of p) a += CL.Clipper.Area(c);
    return a / ESC / ESC;
}

function perimetro(c) {
    let s = 0;
    for (let i = 0; i < c.length; i++) {
        const a = c[i], b = c[(i + 1) % c.length];
        s += Math.hypot(b[0] - a[0], b[1] - a[1]);
    }
    return s;
}

// n pontos igualmente espaçados num contorno fechado (mm), com a normal para fora
function reamostrar(c, n) {
    const m = c.length, acum = [0];
    for (let i = 0; i < m; i++) {
        const a = c[i], b = c[(i + 1) % m];
        acum.push(acum[i] + Math.hypot(b[0] - a[0], b[1] - a[1]));
    }
    const tot = acum[m], pts = [];
    let j = 0;
    for (let k = 0; k < n; k++) {
        const s = k * tot / n;
        while (j < m - 1 && acum[j + 1] < s) j++;
        const a = c[j], b = c[(j + 1) % m], seg = acum[j + 1] - acum[j] || 1, t = (s - acum[j]) / seg;
        pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    const anti = CL.Clipper.Orientation(c.map(([x, y]) => ({ X: x, Y: y }))) ? 1 : -1;
    return pts.map((p, k) => {
        const a = pts[(k - 1 + n) % n], b = pts[(k + 1) % n];
        const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
        return { p, n: [anti * ty / l, -anti * tx / l] };
    });
}

// pontos a cada "passo" mm ao longo de todos os contornos
export function pontosDoContorno(p, passo = 1) {
    const r = [];
    for (const c of p) {
        const mm = emMm(c);
        if (mm.length < 3) continue;
        for (const q of reamostrar(mm, Math.max(8, Math.ceil(perimetro(mm) / passo)))) r.push(q.p);
    }
    return r;
}

// ------------------------------------------------------------ transformação de enfeites
// base centrada na origem com largura w0 -> mundo
export function transformarEnfeite(base, w0, largura, giroGraus, x, y) {
    const s = largura / (w0 || 1), a = giroGraus * Math.PI / 180, c = Math.cos(a), si = Math.sin(a);
    return aplicar(base, (px, py) => [(px * c - py * si) * s + x, (px * si + py * c) * s + y]);
}

// ------------------------------------------------------------ nome com as letras emendadas
// Devolve o nome no tamanho final, centrado na origem e sem giro.
// "União": as letras ficam inteiras e no lugar (miolo do a, d, o... continua
// aberto). Só se acrescenta material entre letras diferentes, perto de onde
// elas se encostam ou quase se encostam: as "pontes" são o fechamento
// (expande e contrai) limitado à região a menos de r de duas letras.
// Procura o menor r que deixa o nome numa peça só (uma por palavra); a força
// soma um pouco mais para engrossar os pontos de contato.
// Em letras retas (Arial...) o vão entre duas hastes é todo "perto"; para não
// emendar a haste inteira, cada região de contato é limitada a um pescoço
// (círculo de raio 'pescoco') em volta do seu ponto mais baixo, perto da base.
function pontesEntreLetras(glifos, tudo, r, pescoco) {
    if (r <= 0 || glifos.length < 2) return [];
    const ext = glifos.map(g => deslocar(g, r));
    const perto = [];   // pontos a menos de r de duas letras diferentes
    for (let i = 0; i < ext.length - 1; i++) {
        const z = intersecao(ext[i], uniao(...ext.slice(i + 1)));
        if (z.length) perto.push(...z);
    }
    if (!perto.length) return [];
    const zonas = [];
    for (const peca of pecasSeparadas(uniao(perto))) {
        let baixo = null;
        for (const pt of peca.caminhos[0]) if (!baixo || pt.Y < baixo.Y) baixo = pt;
        const disco = paraClipper([poligonoRegular(baixo.X / ESC, baixo.Y / ESC + pescoco * 0.6, pescoco, 32)]);
        zonas.push(...intersecao(peca.caminhos, disco));
    }
    if (!zonas.length) return [];
    return intersecao(fechar(tudo, r), deslocar(uniao(zonas), r));
}

const cacheNome = new WeakMap();
export function nomeUnido(P, fonte) {
    const unir = P.unirNome !== false, forca = unir ? (P.forcaUniao ?? 50) / 100 : 0;
    const esp = P.espacamento;
    const chave = [P.nome, esp, P.larguraNome, P.esticarNome, P.engrossar, unir, forca].join('|');
    if (!cacheNome.has(fonte)) cacheNome.set(fonte, new Map());
    const cache = cacheNome.get(fonte);
    if (cache.has(chave)) return cache.get(chave);
    if (cache.size > 30) cache.clear();

    let local = [];
    const { glifos: g0, tudo: base } = textoGlifos(fonte, P.nome, esp);
    const cb = caixa(base);
    if (cb.l > 0) {
        const sx = P.larguraNome / cb.l, sy = sx * P.esticarNome;
        const mx = (cb.x0 + cb.x1) / 2, my = (cb.y0 + cb.y1) / 2;
        const ajustar = p => {
            let q = limpar(aplicar(p, (x, y) => [(x - mx) * sx, (y - my) * sy]), 0.02);
            if (P.engrossar) q = limpar(deslocar(q, P.engrossar), 0.01);
            return q;
        };
        const porLetra = g0.map(ajustar).filter(g => g.length);
        local = uniao(...porLetra);
        // unidades a emendar: cada pedaço de cada letra (fontes com sombra/3D têm
        // letras em vários pedaços)
        const glifos = [];
        for (const g of porLetra) for (const pc of pecasSeparadas(g)) glifos.push(pc.caminhos);
        if (unir && glifos.length > 1) {
            // pingos e acentos pequenos não forçam a união (precisariam de raios enormes)
            const grandes = p => {
                const ps = pecasSeparadas(p), maior = Math.max(...ps.map(x => x.area));
                return ps.filter(x => x.area > 0.04 * maior).length;
            };
            // pescoço: ~6% da altura do nome (mín. 1,2 mm), maior com mais força
            const pescoco = Math.max(1.2, 0.06 * caixa(local).a) * (1 + forca);
            const com = r => uniao(local, pontesEntreLetras(glifos, local, r, pescoco));
            const rMax = Math.max(1, 0.15 * caixa(local).a);
            let r = 0;
            // menor raio que chega ao melhor resultado possível (1 peça; com espaço
            // entre palavras, 1 peça por palavra)
            const alvo = grandes(com(rMax));
            if (grandes(local) > alvo) {
                let lo = 0, hi = rMax;
                for (let i = 0; i < 8; i++) { const m = (lo + hi) / 2; if (grandes(com(m)) > alvo) lo = m; else hi = m; }
                r = hi;
            }
            local = limpar(com(r + 0.15 + 0.85 * forca), 0.01);
        }
    }
    cache.set(chave, local);
    return local;
}

// ------------------------------------------------------------ modelo completo
// P = parâmetros; fontes = {letra, nome} (opentype.Font); enfeites = lista preparada pelo app
// Retorna { prismas: [{parte, nome, caminhos, z0, z1, objeto?}], stl, pecas, caixa, caixaTotal, encaixe, separados, aviso }
// objeto: 'principal' (padrão), 'encaixe' ou 'enfeiteN' (peças que saem separadas)
export function gerarModelo(P, fontes, enfeites, desenhoFundo) {
    const prismas = [];
    const stl = [];
    const pegadas = [];
    const contorno = P.modo === 'contorno';
    const L = P.alturaLetra, N = P.alturaNome;
    // fundo do Contorno: altura própria ou acompanhando a altura da peça
    const F = P.fundoAcompanha ? L : P.espessuraFundo;
    const ER = P.espRelevoNome ?? 4;   // espessura do relevo do nome (estilo Relevo)

    // --- letra
    let letra = fontes.letra && P.letra.trim() ? textoCaminhos(fontes.letra, P.letra, 1) : [];
    if (!letra.length) return { prismas, stl, pecas: 0, caixa: null, aviso: 'Digite uma letra.' };
    const cl = caixa(letra);
    // largura dos traços: engrossa/afina o contorno e mantém a altura escolhida
    // (o deslocamento soma 2 x grossura na altura; a escala desconta isso)
    const gL = P.grossuraLetra || 0;
    const s = Math.max(1, P.tamanhoLetra - 2 * gL) / (cl.a || 1);
    const lmx = (cl.x0 + cl.x1) / 2, lmy = (cl.y0 + cl.y1) / 2;
    letra = aplicar(letra, (x, y) => [(x - lmx) * s, (y - lmy) * s]);
    if (gL) {
        // cantos retos (como a fonte); "Arredondar cantos" continua separado
        letra = limpar(deslocar(letra, gL, false), 0.01);
        const cg = caixa(letra), k = P.tamanhoLetra / (cg.a || 1);   // acerto fino da altura
        if (letra.length && Math.abs(k - 1) > 1e-4) {
            const gx = (cg.x0 + cg.x1) / 2, gy = (cg.y0 + cg.y1) / 2;
            letra = aplicar(letra, (x, y) => [(x - gx) * k, (y - gy) * k]);
        }
    }
    if (!letra.length) return { prismas, stl, pecas: 0, caixa: null, aviso: 'Traços finos demais: a letra sumiu.' };
    if (P.arredondar > 0) letra = deslocar(deslocar(letra, -P.arredondar, false), P.arredondar, true);
    const interior = deslocar(letra, -P.borda, false);
    const moldura = diferenca(letra, interior);

    // --- nome (flutuante: não é cortado pela letra, a não ser no Gravado ou se pedido)
    let nomeLivre = [];
    if (fontes.nome && P.nome.trim()) {
        const local = nomeUnido(P, fontes.nome);
        const ang = P.giroNome * Math.PI / 180, co = Math.cos(ang), si = Math.sin(ang);
        nomeLivre = aplicar(local, (x, y) => [x * co - y * si + P.nomeX, x * si + y * co + P.nomeY]);
    }
    // Encaixe: o nome é uma peça própria, sempre inteira (nunca cortada pela letra)
    const modoEncaixe = P.modo === 'encaixe';
    const nomeRecortado = !modoEncaixe && (P.modo === 'gravado' || !!P.recortarNome);
    let nome;
    if (!nomeRecortado) nome = nomeLivre;
    else if (contorno) nome = diferenca(intersecao(deslocar(letra, -P.borda + EPS, false), nomeLivre), deslocar(moldura, -EPS, false));
    else nome = intersecao(letra, nomeLivre);

    // --- fundo
    // fundoLocal fica no sistema do padrão (sem giro); 'giroFundo' leva ao mundo
    let fundo = [], fundoLocal = [], giroFundo = null;
    if (contorno && P.fundo !== 'nenhum') {
        const area = deslocar(letra, -P.borda + EPS, false);
        if (P.fundo === 'liso') fundoLocal = area;
        else if (P.fundo === 'vazado') {
            const cA = caixa(area);
            const mx = arred((cA.x0 + cA.x1) / 2), my = arred((cA.y0 + cA.y1) / 2);
            const ang = P.giroPadrao * Math.PI / 180, co = Math.cos(ang), si = Math.sin(ang);
            giroFundo = { ang, mx, my };
            const areaLocal = aplicar(area, (x, y) => [(x - mx) * co + (y - my) * si, -(x - mx) * si + (y - my) * co]);
            const furos = padraoFuros(P.padrao, P.furo, P.parede, Math.hypot(cA.l, cA.a) / 2 + P.furo * 2);
            fundoLocal = diferenca(areaLocal, intersecao(deslocar(areaLocal, -P.margemFundo, false), furos));
        } else if (P.fundo === 'desenho' && desenhoFundo) {
            const d = transformarEnfeite(desenhoFundo.base, desenhoFundo.w0, P.desenhoLargura, P.desenhoGiro, P.desenhoX, P.desenhoY);
            fundoLocal = intersecao(area, d);
        }
        // remove lascas mais finas que 0,4 mm (não imprimem e estragam a malha) e
        // separa pontos onde um furo encosta no contorno (0,01 mm, invisível).
        // O fundo passa por baixo do nome (sem recorte): assim nenhuma ilha
        // dentro das letras do nome fica solta.
        fundoLocal = deslocar(deslocar(fundoLocal, -0.2, false), 0.19, false);
        fundo = giroFundo ? paraMundo(fundoLocal, giroFundo) : fundoLocal;
    }

    // --- peças da letra e do nome
    const NOME = { parte: 'nome', nome: 'Nome', arrastarNome: true };
    if (P.modo === 'contorno') {
        prismas.push({ parte: 'letra', nome: 'Letra', caminhos: moldura, z0: 0, z1: L });
        // fora da borda: em pé na mesa; sobre a borda: passa por cima dela
        // se o fundo for mais alto que o nome, o nome sobe por cima dele (como faz
        // por cima da borda), senão ficaria escondido dentro do fundo
        const nomeTopo = fundoLocal.length && F >= N ? F + P.nomeSobreBorda : N;
        prismas.push({ ...NOME, caminhos: nomeRecortado ? nome : diferenca(nome, moldura), z0: 0, z1: nomeTopo });
        if (!nomeRecortado) {
            const sobre = intersecao(nome, moldura);
            if (sobre.length) prismas.push({ ...NOME, nome: 'Nome (sobre a borda)', caminhos: sobre, z0: L - 0.02, z1: Math.max(nomeTopo, L + P.nomeSobreBorda) });
        }
    } else if (P.modo === 'relevo') {
        prismas.push({ parte: 'letra', nome: 'Letra', caminhos: letra, z0: 0, z1: L });
        // só um relevo por cima, com espessura própria; a parte fora da letra
        // fica na mesma altura, flutuando (imprime com suporte)
        prismas.push({ ...NOME, caminhos: nome, z0: L - 0.02, z1: L + ER });
    }
    let encaixeBase = [], encaixeAltura = 0;
    if (P.modo === 'gravado') {
        const prof = Math.min(N, L - 0.4);
        prismas.push({ parte: 'letra', nome: 'Letra', caminhos: diferenca(letra, nome), z0: 0, z1: L });
        prismas.push({ parte: 'letra', nome: 'Letra (fundo do nome)', caminhos: nome, z0: 0, z1: L - prof, arrastarNome: true });
        // letras soltas para imprimir em outra cor e encaixar no recorte
        if (P.pecasEncaixe && nome.length) {
            encaixeBase = limpar(P.folga > 0 ? deslocar(nome, -P.folga, false) : nome, 0.01);
            encaixeAltura = prof;
        }
    }
    // Encaixe: lacuna na letra no formato do nome (com folga), só onde o nome
    // fica por cima dela; o nome sai inteiro como objeto separado, ao lado.
    let lacuna = [], profLacuna = 0;
    if (modoEncaixe) {
        profLacuna = Math.max(0.2, Math.min(P.profEncaixe ?? 2, L - 0.6));
        if (nome.length) {
            const area = P.folga > 0 ? deslocar(nome, P.folga) : nome;
            // topo da letra sem lascas finas (< 0,4 mm) entre a lacuna e a borda:
            // essas lascas viram parte da lacuna
            // (só perto do nome: pontas finas da própria letra, longe dele, ficam)
            const aberto = deslocar(deslocar(diferenca(letra, area), -0.2, false), 0.2, false);
            lacuna = intersecao(letra, area).length
                ? limpar(intersecao(diferenca(letra, aberto), deslocar(area, 0.5)), 0.01) : [];
            const topo = lacuna.length ? limpar(diferenca(letra, lacuna), 0.01) : letra;
            prismas.push({ parte: 'letra', nome: 'Letra', caminhos: topo, z0: 0, z1: L });
            if (lacuna.length) prismas.push({ parte: 'letra', nome: 'Letra (fundo do encaixe)', caminhos: lacuna, z0: 0, z1: L - profLacuna, arrastarNome: true });
            // prévia: o nome no lugar, transparente (não vai para o arquivo)
            if (P.verEncaixado !== false)
                prismas.push({ parte: 'nome', nome: 'Nome (prévia encaixado)', caminhos: nome, z0: L - profLacuna + 0.02, z1: L - profLacuna + N, fantasma: true, arrastarNome: true });
        } else prismas.push({ parte: 'letra', nome: 'Letra', caminhos: letra, z0: 0, z1: L });
    }

    if (fundoLocal.length) prismas.push({ parte: 'fundo', nome: 'Fundo', caminhos: fundoLocal, giro: giroFundo, z0: 0, z1: F });

    if (modoEncaixe) pegadas.push(letra);
    else pegadas.push(contorno ? moldura : letra, nome, fundo);
    let solido = contorno ? uniao(moldura, nome, fundo) : modoEncaixe ? letra : uniao(letra, nome);

    // nome (ou pedaço dele) fora da letra sem encostar em nada: ponte até a letra
    if (!nomeRecortado && !modoEncaixe && nome.length) {
        const base = contorno ? uniao(moldura, fundo) : letra;
        const pontes = [];
        for (const peca of pecasSeparadas(nome)) {
            if (intersecao(peca.caminhos, base).length) continue;
            let melhor = null;
            for (const [x, y] of pontosDoContorno(peca.caminhos, 1)) {
                const q = pontoMaisProximo(letra, x, y);
                if (!q) continue;
                const d = Math.hypot(q[0] - x, q[1] - y);
                if (!melhor || d < melhor.d) melhor = { p: [x, y], q, d };
            }
            if (!melhor) continue;
            const ux = (melhor.q[0] - melhor.p[0]) / (melhor.d || 1), uy = (melhor.q[1] - melhor.p[1]) / (melhor.d || 1);
            const entra = contorno ? P.borda / 2 : 2;
            pontes.push(...capsula([melhor.p[0] - ux, melhor.p[1] - uy], [melhor.q[0] + ux * entra, melhor.q[1] + uy * entra], P.larguraPonte));
        }
        if (pontes.length) {
            const ponte = uniao(pontes);
            // no Relevo a ponte flutua na altura do nome, como ele
            prismas.push({ parte: 'nome', nome: 'Nome (ponte)', caminhos: ponte, ...(P.modo === 'relevo' ? { z0: L - 0.02, z1: L + ER } : { z0: 0, z1: contorno ? Math.min(N, L) : L }) });
            pegadas.push(ponte);
            solido = uniao(solido, ponte);
        }
    }

    // --- enfeites: "colado" (ponte automática até a letra, mesma peça) ou
    // "separado" (objeto próprio, posto ao lado na mesa para outra cor)
    const separados = [];
    enfeites.forEach((e, i) => {
        if (!e.pronto) return;
        const rotulo = `Enfeite ${i + 1}`;
        const sep = e.prender === 'separado';
        const x = sep ? 0 : e.x, y = sep ? 0 : e.y;
        const pegada = transformarEnfeite(e.base, e.w0, e.largura, e.giro, x, y);
        let h, item;
        if (e.tipo === 'stl') {
            const sxy = e.largura / (e.w0 || 1);
            const sz = e.altura > 0 ? e.altura / (e.h0 || 1) : sxy;
            h = e.h0 * sz;
            item = { indice: i, nome: rotulo, sxy, sz, giro: e.giro, x, y };
        } else {
            h = e.altura > 0 ? e.altura : L;
            item = { parte: 'enfeites', nome: rotulo, caminhos: pegada, z0: 0, z1: h };
        }
        if (sep) { separados.push({ i, item, pegada, h, malha: e.tipo === 'stl' }); return; }
        if (e.tipo === 'stl') stl.push(item); else prismas.push(item);
        pegadas.push(pegada);
        // ponte automática: só se o enfeite não encosta em nada
        if (!intersecao(pegada, solido).length) {
            const p = pontoMaisProximo(letra, e.x, e.y);
            if (p) {
                const dx = p[0] - e.x, dy = p[1] - e.y, d = Math.hypot(dx, dy) || 1;
                const entra = contorno ? P.borda / 2 : 2;
                const ponte = capsula([e.x, e.y], [p[0] + dx / d * entra, p[1] + dy / d * entra], P.larguraPonte);
                prismas.push({ parte: 'enfeites', nome: `${rotulo} (ponte)`, caminhos: ponte, z0: 0, z1: Math.min(L, h) });
                pegadas.push(ponte);
            }
        }
    });

    const tudo = uniao(...pegadas);
    const cx = caixa(tudo);
    let zMax = 0;
    for (const p of prismas) if (p.caminhos.length && !p.fantasma) zMax = Math.max(zMax, p.z1);
    // Encaixe: o nome inteiro, sem giro, vai para a mesa ao lado da letra
    if (modoEncaixe && nome.length) {
        encaixeBase = limpar(nomeUnido(P, fontes.nome), 0.01);
        encaixeAltura = N;
    }
    for (const e of stl) zMax = Math.max(zMax, enfeites[e.indice].h0 * e.sz);
    const caixaPeca = { ...cx, z: zMax };

    // --- letras de encaixe: ao lado da peça (ou embaixo, o que ocupar menos a mesa)
    let encaixe = null, caixaTotal = caixaPeca;
    if (encaixeBase.length) {
        const ci = caixa(encaixeBase), vao = 10;
        // no Encaixe, a prévia do nome no lugar pode passar para fora da letra
        const cx = modoEncaixe ? caixa(uniao(tudo, nome)) : caixaPeca;
        const lado = Math.max(cx.l + vao + ci.l, Math.max(cx.a, ci.a));
        const baixo = Math.max(Math.max(cx.l, ci.l), cx.a + vao + ci.a);
        // Encaixe: o nome vai sempre ao lado, a menos que não caiba na mesa da A1
        const aoLado = modoEncaixe ? cx.l + vao + ci.l <= 256 || lado <= baixo : lado <= baixo;
        const dx = aoLado ? cx.x1 + vao - ci.x0 : (cx.x0 + cx.x1) / 2 - (ci.x0 + ci.x1) / 2;
        const dy = aoLado ? (cx.y0 + cx.y1) / 2 - (ci.y0 + ci.y1) / 2 : cx.y0 - vao - ci.y1;
        const movido = aplicar(encaixeBase, (x, y) => [x + arred(dx), y + arred(dy)]);
        prismas.push({ parte: 'nome', nome: modoEncaixe ? 'Nome' : 'Letras de encaixe', objeto: 'encaixe', caminhos: movido, z0: 0, z1: encaixeAltura });
        const cm = caixa(movido);
        encaixe = { pecas: contarPecas(movido), folga: P.folga, nome: modoEncaixe, prof: profLacuna, semLacuna: modoEncaixe && !lacuna.length };
        const x0 = Math.min(cx.x0, cm.x0), x1 = Math.max(cx.x1, cm.x1), y0 = Math.min(cx.y0, cm.y0), y1 = Math.max(cx.y1, cm.y1);
        caixaTotal = { x0, x1, y0, y1, l: x1 - x0, a: y1 - y0, z: zMax };
    } else if (P.modo === 'gravado' && P.pecasEncaixe && nome.length) {
        encaixe = { pecas: 0, folga: P.folga };   // folga grande demais: as letras sumiram
    }
    // --- base para a letra ficar em pé (peça separada, outra cor)
    // A letra fica em pé apoiada na borda de baixo; a espessura dela (altura
    // da peça) vira a profundidade do encaixe. A base sai deitada, com a
    // fenda para cima no formato do pé da letra, e vai para baixo de tudo na mesa.
    let base = null;
    if (P.base) {
        const t = L, folgaB = 0.15;                         // encaixe firme
        const H = Math.max(4, P.alturaBase), fenda = Math.min(H - 2, Math.max(3, 0.6 * H));
        // pés da letra: o que ela tem na faixa de baixo, projetado no eixo X
        const cL = caixa(letra);
        const faixa = intersecao(letra, paraClipper([[[cL.x0 - 1, cL.y0 - 1], [cL.x1 + 1, cL.y0 - 1], [cL.x1 + 1, cL.y0 + fenda], [cL.x0 - 1, cL.y0 + fenda]]]));
        const trechos = pecasSeparadas(faixa).map(pc => { const c = caixa(pc.caminhos); return [c.x0, c.x1]; }).sort((u, v) => u[0] - v[0]);
        const juntos = [];
        for (const tr of trechos) {
            const ult = juntos[juntos.length - 1];
            if (ult && tr[0] <= ult[1] + 2 * folgaB) ult[1] = Math.max(ult[1], tr[1]); else juntos.push([...tr]);
        }
        const pe0 = juntos.length ? juntos[0][0] : cL.x0, pe1 = juntos.length ? juntos[juntos.length - 1][1] : cL.x1;
        let W = Math.max(P.larguraBase, pe1 - pe0 + 8), Dp = Math.max(P.profBase, t + 8);
        const meio = (pe0 + pe1) / 2;
        if (P.formatoBase === 'oval') {
            // a elipse cresce o mínimo para a fenda caber com 2 mm de parede nas pontas
            const hx = (pe1 - pe0) / 2 + folgaB + 2, hy = t / 2 + folgaB + 2;
            const k = Math.hypot(hx / (W / 2), hy / (Dp / 2)) * 1.01;
            if (k > 1) { W *= k; Dp *= k; }
        }
        let forma;
        if (P.formatoBase === 'oval') {
            // elipse que ainda cobre as pontas da fenda com folga
            forma = paraClipper([Array.from({ length: 96 }, (_, i) => { const a = i / 96 * 2 * Math.PI; return [meio + W / 2 * Math.cos(a), Dp / 2 * Math.sin(a)]; })]);
        } else {
            const rr = P.formatoBase === 'arredondada' ? Math.min(8, Dp / 3, W / 3) : 0;
            const ret = paraClipper([[[meio - W / 2 + rr, -Dp / 2 + rr], [meio + W / 2 - rr, -Dp / 2 + rr], [meio + W / 2 - rr, Dp / 2 - rr], [meio - W / 2 + rr, Dp / 2 - rr]]]);
            forma = rr ? deslocar(ret, rr, true) : ret;
        }
        const fendas = paraClipper(juntos.map(([x0, x1]) => [[x0 - folgaB, -t / 2 - folgaB], [x1 + folgaB, -t / 2 - folgaB], [x1 + folgaB, t / 2 + folgaB], [x0 - folgaB, t / 2 + folgaB]]));
        // no oval, a fenda precisa ficar dentro com pelo menos 2 mm de parede
        const cabe = !diferenca(deslocar(uniao(fendas), 2, false), forma).length;
        // posição na mesa: embaixo do conjunto, centrada
        const ct = caixaTotal, vao = 10;
        const dx = arred((ct.x0 + ct.x1) / 2 - meio), dy = arred(ct.y0 - vao - Dp / 2);
        const mover = p => aplicar(p, (x, y) => [x + dx, y + dy]);
        const fundoB = mover(forma), topoB = mover(diferenca(forma, fendas));
        prismas.push({ parte: 'base', nome: 'Base', objeto: 'base', caminhos: topoB, z0: 0, z1: H });
        prismas.push({ parte: 'base', nome: 'Base (fundo da fenda)', objeto: 'base', caminhos: diferenca(fundoB, topoB), z0: 0, z1: H - fenda });
        const cb = caixa(fundoB);
        const x0 = Math.min(ct.x0, cb.x0), x1 = Math.max(ct.x1, cb.x1), y0 = Math.min(ct.y0, cb.y0), y1 = Math.max(ct.y1, cb.y1);
        caixaTotal = { x0, x1, y0, y1, l: x1 - x0, a: y1 - y0, z: Math.max(ct.z, H) };
        base = { largura: W, profundidade: Dp, altura: H, fenda, pes: juntos.length, cabe, ajustouLargura: W > P.larguraBase, ajustouProf: Dp > P.profBase };
    }
    if (separados.length) {
        const vao = 8, ct = caixaTotal;
        let x0 = ct.x0, x1 = ct.x1, y0 = ct.y0, y1 = ct.y1, z = ct.z;
        let px = ct.x1 + vao, py = ct.y1, largCol = 0;
        for (const s of separados) {
            const cs = caixa(s.pegada);
            if (largCol > 0 && py - cs.a < ct.y0) { px += largCol + vao; py = ct.y1; largCol = 0; }   // coluna nova
            const dx = arred(px - cs.x0), dy = arred(py - cs.y1);
            const objeto = 'enfeite' + s.i;
            if (s.malha) stl.push({ ...s.item, x: dx, y: dy, objeto });
            else prismas.push({ ...s.item, caminhos: aplicar(s.pegada, (u, v) => [u + dx, v + dy]), objeto });
            x0 = Math.min(x0, px); x1 = Math.max(x1, px + cs.l); y0 = Math.min(y0, py - cs.a); y1 = Math.max(y1, py);
            z = Math.max(z, s.h);
            py -= cs.a + vao; largCol = Math.max(largCol, cs.l);
        }
        caixaTotal = { x0, x1, y0, y1, l: x1 - x0, a: y1 - y0, z };
    }
    return { prismas, stl, pecas: contarPecas(tudo), caixa: caixaPeca, caixaTotal, encaixe, base, separados: separados.length, aviso: '' };
}
