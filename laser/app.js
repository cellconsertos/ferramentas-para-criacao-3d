// app.js - área Corte e Gravação a Laser: gerador de caixas
import * as THREE from 'three';
import { OrbitControls } from '../letras/vendor/OrbitControls.js';
import { MODELOS, LIMITES, gerar, linhasFinais, fmt } from './caixas.js?v=5';
import * as EX from './exportar.js?v=5';

const $ = s => document.querySelector(s);
const CHAVE = 'laser-caixas-v1';
const ICONES = {
    presente: '<path d="M7 17h26v17H7z"/><path d="M5 11h30v6H5z"/><path d="M20 11v23"/><path d="M20 11c-3-6-10-6-8-1M20 11c3-6 10-6 8-1"/>',
    acoplada: '<path d="M6 20h28v14H6z"/><path d="M6 20l6-11h28l-6 11"/><path d="M34 20v6"/>',
    trava: '<path d="M6 20h28v14H6z"/><path d="M6 20l6-11h28l-6 11"/><path d="M34 20v6"/><path d="M3 23h5M32 23h5" stroke-width="2.4"/>',
    correio: '<path d="M5 22h30v12H5z"/><path d="M5 22l5-9h30l-5 9"/><path d="M12 28h10M12 31h6"/>',
    automatico: '<path d="M11 9h14v26H11z"/><path d="M11 9l5-4h14l-5 4M25 9l5-4v26l-5 4"/><path d="M11 35l7-6 7 6"/>',
    travesseiro: '<path d="M5 20c6-8 24-8 30 0c-6 8-24 8-30 0z"/><path d="M5 20c2-3 2 3 0 0M35 20c-2-3-2 3 0 0"/><path d="M12 20h16"/>',
    piramide: '<path d="M20 5L5 32l12 4 18-6z"/><path d="M20 5l-3 31M20 5l15 25"/>',
    bombom: '<path d="M6 13h28v20H6z"/><circle cx="13" cy="19" r="2.6"/><circle cx="20" cy="19" r="2.6"/><circle cx="27" cy="19" r="2.6"/><circle cx="13" cy="27" r="2.6"/><circle cx="20" cy="27" r="2.6"/><circle cx="27" cy="27" r="2.6"/>',
    visor: '<path d="M10 5h20v30H10z"/><rect x="14" y="10" width="12" height="15" rx="2"/>',
    maleta: '<path d="M6 17h28v17H6z"/><path d="M13 17V9h14v8"/><rect x="16" y="11" width="8" height="3" rx="1.5"/>',
    sacola: '<path d="M9 14h22l2 21H7z"/><path d="M15 18v-6a5 5 0 0 1 10 0v6"/>'
};
const ESPESSURAS = {
    papel: [[0.3, 'Papel 180 g'], [0.45, 'Cartão 300 g'], [1.5, 'Micro-ondulado'], [3, 'Onda B 3 mm'], [4, 'Onda C 4 mm'], [7, 'Parede dupla BC 7 mm']],
    madeira: [[3, 'MDF 3 mm'], [4, 'Compensado 4 mm'], [6, 'MDF 6 mm']]
};

// ------------------------------------------------------------ estado (fica salvo no aparelho)
const est = {
    material: 'papel', modelo: 'presente', vista: '2d', esp: { papel: 0.45, madeira: 3 }, dente: 10, kerf: 0.1,
    dobra: 'pontilhada', pontTraco: 2, pontEspaco: 2, perfTraco: 4, perfEspaco: 1.5, medidas: {}, montagem: 1, aberta: false
};
try { Object.assign(est, JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (e) {}
for (const m of MODELOS) { est.medidas[m.id] = est.medidas[m.id] || {}; for (const [id, , pad] of m.campos) if (est.medidas[m.id][id] == null) est.medidas[m.id][id] = pad; }
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(est)); } catch (e) {} };
const modeloAtual = () => MODELOS.find(m => m.id === est.modelo) || MODELOS[0];
if (est.material === 'madeira' && !modeloAtual().madeira) est.modelo = 'presente';

let res = null, lin = null, trocouModelo = true;

// ------------------------------------------------------------ painel
function deslizar(range, num, get, set) {
    const mostra = () => { range.value = get(); num.value = get(); };
    range.addEventListener('input', () => { set(Number(range.value)); num.value = range.value; atualizar(); });
    num.addEventListener('change', () => { const v = Math.min(Number(num.max), Math.max(Number(num.min), Number(num.value) || get())); set(v); mostra(); atualizar(); });
    mostra();
    return mostra;
}
const mostraEsp = deslizar($('#espessura'), $('#espessura-n'), () => est.esp[est.material], v => { est.esp[est.material] = v; marcarEsp(); });
deslizar($('#dente'), $('#dente-n'), () => est.dente, v => est.dente = v);
deslizar($('#kerf'), $('#kerf-n'), () => est.kerf, v => est.kerf = v);

function marcarEsp() { [...$('#espessuras').children].forEach(b => b.classList.toggle('ativo', Number(b.dataset.v) === est.esp[est.material])); }
function montarEspessuras() {
    $('#espessuras').innerHTML = ESPESSURAS[est.material].map(([v, n]) => `<button data-v="${v}">${n}</button>`).join('');
    [...$('#espessuras').children].forEach(b => b.onclick = () => { est.esp[est.material] = Number(b.dataset.v); mostraEsp(); marcarEsp(); atualizar(); });
    marcarEsp();
}

$('#material').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    est.material = b.dataset.material;
    if (est.material === 'madeira' && !modeloAtual().madeira) est.modelo = 'presente';
    trocouModelo = true; montarPainel(); atualizar();
});
$('#modelos').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b || b.disabled) return;
    est.modelo = b.dataset.modelo; trocouModelo = true; montarPainel(); atualizar();
});
$('#dobra').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    est.dobra = b.dataset.dobra; montarPainel(); atualizar();
});
const trChave = () => est.dobra === 'perfurada' ? ['perfTraco', 'perfEspaco'] : ['pontTraco', 'pontEspaco'];
$('#traco-n').addEventListener('change', e => { est[trChave()[0]] = Math.max(0.2, Number(e.target.value) || 1); atualizar(); });
$('#espaco-n').addEventListener('change', e => { est[trChave()[1]] = Math.max(0.2, Number(e.target.value) || 1); atualizar(); });

function montarPainel() {
    const mad = est.material === 'madeira';
    [...$('#material').children].forEach(b => b.classList.toggle('ativo', b.dataset.material === est.material));
    $('#campos-madeira').hidden = !mad;
    $('#grupo-linhas').hidden = mad;
    $('#leg-dobra').hidden = mad;
    $('#espessura').max = $('#espessura-n').max = mad ? 12 : 8;
    montarEspessuras(); mostraEsp();
    $('#modelos').innerHTML = MODELOS.map(m => `<button class="modelo${m.id === est.modelo ? ' ativo' : ''}" data-modelo="${m.id}"${mad && !m.madeira ? ' disabled' : ''}><svg viewBox="0 0 40 40">${ICONES[m.id]}</svg>${m.nome}${mad && !m.madeira ? '<small>só papel</small>' : ''}</button>`).join('');
    const md = est.medidas[est.modelo];
    $('#medidas').innerHTML = '';
    for (const [id, nome, , so] of modeloAtual().campos) {
        if (so === 'papel' && mad) continue;
        const [a, b] = LIMITES[id], inteiro = id === 'colunas' || id === 'linhas';
        const c = document.createElement('div');
        c.className = 'campo';
        c.innerHTML = `<label>${nome}</label><div class="deslizar"><input type="range" min="${a}" max="${inteiro ? b : Math.min(b, 400)}" step="${inteiro ? 1 : 1}"><input type="number" min="${a}" max="${b}" step="${inteiro ? 1 : 0.5}"><small>${inteiro ? '' : 'mm'}</small></div>`;
        $('#medidas').appendChild(c);
        const [r, n] = c.querySelectorAll('input');
        deslizar(r, n, () => md[id], v => md[id] = v);
    }
    [...$('#dobra').children].forEach(b => b.classList.toggle('ativo', b.dataset.dobra === est.dobra));
    $('#tracos').hidden = est.dobra === 'vinco';
    const [kt, ke] = trChave();
    $('#traco-n').value = est[kt]; $('#espaco-n').value = est[ke];
    $('#nota-dobra').textContent = {
        pontilhada: 'Traços na camada azul (DOBRA): use potência baixa para só marcar o papel.',
        perfurada: 'Traços que atravessam o material, com pontes entre eles. Na camada azul (DOBRA), use a potência de corte.',
        vinco: 'Linha contínua na camada azul (DOBRA): use potência bem baixa, só para vincar.'
    }[est.dobra];
}

// ------------------------------------------------------------ gerar
let pendente = false;
function atualizar() {
    if (pendente) return;
    pendente = true;
    requestAnimationFrame(() => { pendente = false; regenerar(); });
}
function regenerar() {
    salvar();
    const o = { material: est.material, modelo: est.modelo, espessura: est.esp[est.material], dente: est.dente, kerf: est.kerf, medidas: est.medidas[est.modelo] };
    res = gerar(o);
    lin = linhasFinais(res, est);
    const c = res.caixa, w = c.x1 - c.x0, h = c.y1 - c.y0;
    const cabe = (a, b) => (w <= a && h <= b) || (w <= b && h <= a);
    const folha = cabe(200, 287) ? 'cabe em A4' : cabe(287, 410) ? 'cabe em A3' : cabe(400, 600) ? 'cabe em 40 × 60 cm' : 'maior que 40 × 60 cm';
    $('#medida').innerHTML = `${res.tipo === 'madeira' ? 'Chapa' : 'Folha'}: <b>${fmt(w)} × ${fmt(h)} mm</b> · ${folha}`;
    let r = `${res.pecas.length} ${res.pecas.length === 1 ? 'peça' : 'peças'}`;
    if (res.tipo === 'madeira') {
        r += ` em ${fmt(res.p.e)} mm. Medida externa: ${fmt(res.p.L + 2 * res.p.e)} × ${fmt(res.p.W + 2 * res.p.e)} × ${fmt(res.p.H + res.p.e)} mm.`;
        r += '<br>' + res.pecas.map(pc => { const xs = pc.contorno.map(q => q[0]), ys = pc.contorno.map(q => q[1]); return `${pc.nome}: ${fmt(Math.max(...xs) - Math.min(...xs))} × ${fmt(Math.max(...ys) - Math.min(...ys))}`; }).join('<br>');
    } else r += ': ' + res.pecas.map(p => p.nome).join(', ') + '.';
    $('#resumo').innerHTML = r;
    $('#avisos').innerHTML = res.avisos.join('<br>');
    $('#notas').innerHTML = res.notas.map(n => `<li>${n}</li>`).join('');
    if (trocouModelo) v2.manual = false;
    if (!v2.manual) ajustar2D();
    desenhar2D();
    cena3d.sujo = true;
    if (est.vista === '3d') montar3D();
    trocouModelo = false;
}

// ------------------------------------------------------------ prévia 2D
const tela2 = $('#tela2d');
const cv = document.createElement('canvas'); tela2.appendChild(cv);
const ctx = cv.getContext('2d');
const v2 = { s: 1, ox: 0, oy: 0, manual: false };
function tamanho2D() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.max(1, tela2.clientWidth * dpr); cv.height = Math.max(1, tela2.clientHeight * dpr);
    if (!v2.manual) ajustar2D();
    desenhar2D();
}
new ResizeObserver(tamanho2D).observe(tela2);
function ajustar2D() {
    if (!res) return;
    const c = res.caixa, W = cv.width, H = cv.height, m = 40 * Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, c.x1 - c.x0), h = Math.max(1, c.y1 - c.y0);
    v2.s = Math.min((W - 2 * m) / w, (H - 2 * m) / h);
    v2.ox = W / 2 - (c.x0 + w / 2) * v2.s;
    v2.oy = H / 2 + (c.y0 + h / 2) * v2.s;
}
const sx = x => v2.ox + x * v2.s, sy = y => v2.oy - y * v2.s;
function caminho(pl, fechar) { ctx.moveTo(sx(pl[0][0]), sy(pl[0][1])); for (let i = 1; i < pl.length; i++) ctx.lineTo(sx(pl[i][0]), sy(pl[i][1])); if (fechar) ctx.closePath(); }
function desenhar2D() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#16171a'; ctx.fillRect(0, 0, cv.width, cv.height);
    if (!res) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    // grade de 10 mm
    const passo = v2.s * (v2.s * 10 < 6 * dpr ? 100 : 10);
    if (passo > 5 * dpr) {
        ctx.strokeStyle = '#202227'; ctx.lineWidth = 1; ctx.beginPath();
        for (let x = ((v2.ox % passo) + passo) % passo; x < cv.width; x += passo) { ctx.moveTo(x, 0); ctx.lineTo(x, cv.height); }
        for (let y = ((v2.oy % passo) + passo) % passo; y < cv.height; y += passo) { ctx.moveTo(0, y); ctx.lineTo(cv.width, y); }
        ctx.stroke();
    }
    ctx.fillStyle = res.tipo === 'madeira' ? '#c99a63' : (res.p.e >= 1 ? '#cfa878' : '#ece6da');
    ctx.beginPath();
    if (res.tipo === 'madeira') for (const pc of res.pecas) { const [dx, dy] = pc.desloc; for (const pl of [pc.contorno, ...pc.furos]) caminho(pl.map(q => [q[0] + dx, q[1] + dy]), true); }
    else for (const pc of res.pecas) for (const f of pc.faces) { caminho(f.pts, true); for (const h of f.furos) caminho(h, true); }
    ctx.fill('evenodd');
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.lineWidth = 1.6 * dpr;
    ctx.strokeStyle = '#1e88e5'; ctx.beginPath(); for (const pl of lin.dobra) caminho(pl); ctx.stroke();
    ctx.strokeStyle = '#e53935'; ctx.beginPath(); for (const pl of lin.corte) caminho(pl); ctx.stroke();
    ctx.fillStyle = 'rgba(60,40,20,.75)'; ctx.font = `600 ${12 * dpr}px "Segoe UI", system-ui, sans-serif`; ctx.textAlign = 'center';
    if (res.pecas.length > 1 && v2.s > 0.6 * dpr) for (const pc of res.pecas) ctx.fillText(pc.nome, sx(pc.rotulo[0]), sy(pc.rotulo[1]));
}
// arrastar, roda do mouse e pinça
const toques = new Map();
let pinca = null;
tela2.addEventListener('pointerdown', e => { tela2.setPointerCapture(e.pointerId); toques.set(e.pointerId, [e.offsetX, e.offsetY]); pinca = null; });
tela2.addEventListener('pointermove', e => {
    if (!toques.has(e.pointerId)) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), ant = toques.get(e.pointerId), atual = [e.offsetX, e.offsetY];
    toques.set(e.pointerId, atual);
    if (toques.size === 1) { v2.ox += (atual[0] - ant[0]) * dpr; v2.oy += (atual[1] - ant[1]) * dpr; }
    else if (toques.size === 2) {
        const [a, b] = [...toques.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2 * dpr, (a[1] + b[1]) / 2 * dpr];
        if (pinca) zoom(d / pinca.d, m), v2.ox += m[0] - pinca.m[0], v2.oy += m[1] - pinca.m[1];
        pinca = { d, m };
    }
    v2.manual = true; desenhar2D();
});
const solta = e => { toques.delete(e.pointerId); pinca = null; };
tela2.addEventListener('pointerup', solta); tela2.addEventListener('pointercancel', solta);
function zoom(f, [x, y]) { v2.ox = x - (x - v2.ox) * f; v2.oy = y - (y - v2.oy) * f; v2.s *= f; }
tela2.addEventListener('wheel', e => { e.preventDefault(); const dpr = Math.min(2, window.devicePixelRatio || 1); zoom(Math.exp(-e.deltaY * 0.0015), [e.offsetX * dpr, e.offsetY * dpr]); v2.manual = true; desenhar2D(); }, { passive: false });
tela2.addEventListener('dblclick', () => { v2.manual = false; ajustar2D(); desenhar2D(); });

// ------------------------------------------------------------ prévia 3D
const cena3d = { pronto: false, sujo: true };
let render, cena, cam, ctrl, grupo, grupoCotas, grade, objetos = [];
let abert = est.aberta ? 1 : 0, ultimo = 0;          // abertura da tampa (0 fechada, 1 aberta), animada
const cotas = [];                                    // rótulos das medidas: { el, p: Vector3 }
function iniciar3D() {
    const tela = $('#tela3d');
    render = new THREE.WebGLRenderer({ antialias: true });
    render.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    tela.appendChild(render.domElement);
    cena = new THREE.Scene(); cena.background = new THREE.Color('#16171a');
    cena.add(new THREE.HemisphereLight(0xffffff, 0x404048, 1.5));
    const l1 = new THREE.DirectionalLight(0xffffff, 1.5); l1.position.set(2, 3, 2.5); cena.add(l1);
    const l2 = new THREE.DirectionalLight(0xffffff, 0.5); l2.position.set(-2, 1, -1.5); cena.add(l2);
    cam = new THREE.PerspectiveCamera(38, 1, 1, 20000);
    ctrl = new OrbitControls(cam, render.domElement); ctrl.enableDamping = true;
    grupo = new THREE.Group(); cena.add(grupo);
    grupoCotas = new THREE.Group(); cena.add(grupoCotas);
    const tam = () => { const w = tela.clientWidth, h = tela.clientHeight; if (!w || !h) return; render.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    new ResizeObserver(tam).observe(tela); tam();
    const laco = agora => {
        requestAnimationFrame(laco);
        const dt = Math.min(0.1, (agora - (ultimo || agora)) / 1000); ultimo = agora;
        if (est.vista !== '3d') return;
        const alvo = est.aberta ? 1 : 0;
        if (abert !== alvo) { const passo = dt / 0.7; abert = Math.abs(alvo - abert) <= passo ? alvo : abert + Math.sign(alvo - abert) * passo; posicionar3D(); }
        ctrl.update(); render.render(cena, cam); moverCotas();
    };
    requestAnimationFrame(laco);
    cena3d.pronto = true;
}
const R0 = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
const ROT = {
    mesa: R0,
    virada: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI).multiply(R0),
    empe: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI)
};
const centro2 = pts => { let x = 0, y = 0; for (const p of pts) { x += p[0]; y += p[1]; } return [x / pts.length, y / pts.length]; };
function forma(pts, furos = []) {
    const s = new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1])));
    for (const h of furos) s.holes.push(new THREE.Path(h.map(q => new THREE.Vector2(q[0], q[1]))));
    return s;
}
function contornoLinhas(pls, cor) {
    const v = [];
    for (const pl of pls) for (let i = 0; i < pl.length; i++) { const a = pl[i], b = pl[(i + 1) % pl.length]; v.push(a[0], a[1], 0.05, b[0], b[1], 0.05); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: cor }));
}
function limpar3D() {
    for (const o of objetos) { o.obj.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) x.material.dispose(); }); grupo.remove(o.obj); }
    objetos = [];
    while (grupoCotas.children.length) { const c = grupoCotas.children.pop(); c.geometry.dispose(); c.material.dispose(); }
    for (const c of cotas) c.el.remove();
    cotas.length = 0;
}
const temAbrir = () => res.tipo === 'madeira' ? res.pecas.some(p => p.tampa) : res.pecas.some(p => p.colocar.abrir || p.faces.some(f => f.angAberta != null));
function montar3D() {
    if (!cena3d.pronto) iniciar3D();
    if (!cena3d.sujo) return;
    cena3d.sujo = false;
    limpar3D();
    const mad = res.tipo === 'madeira';
    const trav = !mad && res.pecas[0].travesseiro;
    $('#montagem').hidden = false;
    $('#montagem-nome').parentElement.hidden = !!trav;
    $('#montagem-nome').textContent = mad ? 'Montar' : 'Dobrar';
    $('#abrir').hidden = !temAbrir();
    if (trav) {
        const m = malhaTravesseiro(trav);
        grupo.add(m); objetos.push({ obj: m });
    } else if (mad) {
        const corMad = new THREE.MeshStandardMaterial({ color: 0xc99a63, roughness: 0.85, side: THREE.DoubleSide });
        for (const pc of res.pecas) {
            const g = new THREE.ExtrudeGeometry(forma(pc.contorno, pc.furos), { depth: res.p.e, bevelEnabled: false, curveSegments: 4 });
            const m = new THREE.Mesh(g, corMad.clone());
            const aresta = new THREE.LineSegments(new THREE.EdgesGeometry(g, 25), new THREE.LineBasicMaterial({ color: 0x5b3d1e }));
            const o = new THREE.Group(); o.add(m, aresta); o.matrixAutoUpdate = false;
            grupo.add(o); objetos.push({ obj: o, pc });
        }
    } else {
        const cor = res.p.e >= 1 ? 0xcfa878 : 0xf1ece2;
        for (const pc of res.pecas) pc.faces.forEach((f, i) => {
            const m = new THREE.Mesh(new THREE.ShapeGeometry(forma(f.pts, f.furos)), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.9, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
            const o = new THREE.Group(); o.add(m, contornoLinhas([f.pts, ...f.furos], 0x6b5135)); o.matrixAutoUpdate = false;
            grupo.add(o); objetos.push({ obj: o, pc, i });
        });
    }
    transparencia();
    montarCotas();
    posicionar3D();
    if (trocouModelo || !cena3d.enquadrado) enquadrar();
}
function matrizesPeca(pc, t, a) {
    const M = [];
    pc.faces.forEach((f, i) => {
        if (f.pai < 0) {
            const c = centro2(pc.faces[0].pts), c3 = new THREE.Vector3(c[0], c[1], 0);
            const q = new THREE.Quaternion().slerpQuaternions(R0, ROT[pc.colocar.modo], t);
            const p1 = new THREE.Vector3(...pc.colocar.pos);
            if (pc.colocar.abrir) p1.add(new THREE.Vector3(...pc.colocar.abrir).multiplyScalar(a));
            const p = c3.clone().applyQuaternion(R0).lerp(p1, t);
            M[i] = new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1)).multiply(new THREE.Matrix4().makeTranslation(-c[0], -c[1], 0));
            return;
        }
        const [A, B] = f.eixo, c = centro2(f.pts);
        let ax = [B[0] - A[0], B[1] - A[1]];
        if (ax[0] * (c[1] - A[1]) - ax[1] * (c[0] - A[0]) < 0) ax = [-ax[0], -ax[1]];
        const base = f.angAberta != null ? f.ang + (f.angAberta - f.ang) * a : f.ang;
        const R = new THREE.Matrix4().makeTranslation(A[0], A[1], 0)
            .multiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(ax[0], ax[1], 0).normalize(), base * t * Math.PI / 180))
            .multiply(new THREE.Matrix4().makeTranslation(-A[0], -A[1], 0));
        M[i] = M[f.pai].clone().multiply(R);
    });
    return M;
}
function aplicar(t, a) {
    if (res.tipo === 'madeira') {
        const e = res.p.e, Lo = res.p.L + 2 * e, Wo = res.p.W + 2 * e, Ho = res.p.H + e;
        const meio = new THREE.Vector3(Lo / 2, Ho / 2, Wo / 2), maior = Math.max(Lo, Wo, Ho);
        for (const o of objetos) {
            const pc = o.pc;
            const ex = new THREE.Vector3(...pc.ex), ey = new THREE.Vector3(...pc.ey), ez = ex.clone().cross(ey);
            const M = new THREE.Matrix4().makeBasis(ex, ey, ez).setPosition(...pc.O);
            const c = centro2(pc.contorno);
            const cm = new THREE.Vector3(c[0], c[1], e / 2).applyMatrix4(M);
            const dir = pc.tampa ? new THREE.Vector3(0, 1, 0) : cm.sub(meio).normalize();
            const des = dir.multiplyScalar((1 - t) * maior * 0.6);
            if (pc.tampa) des.y += Ho * 0.7 * a;
            o.obj.matrix.copy(new THREE.Matrix4().makeTranslation(des.x, des.y, des.z).multiply(M));
        }
    } else {
        const cache = new Map();
        for (const o of objetos) {
            if (!cache.has(o.pc)) cache.set(o.pc, matrizesPeca(o.pc, t, a));
            o.obj.matrix.copy(cache.get(o.pc)[o.i]);
        }
    }
}
// o centro é medido com a tampa fechada, para a caixa não "andar" quando a tampa abre
function posicionar3D() {
    if (!objetos.length) return;
    const t = est.montagem;
    if (objetos[0].pc) aplicar(t, 0);
    grupo.position.set(0, 0, 0); grupo.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(grupo);
    if (objetos[0].pc && abert) { aplicar(t, abert); grupo.updateMatrixWorld(true); }
    if (!b.isEmpty()) { const c = b.getCenter(new THREE.Vector3()); grupo.position.set(-c.x, -b.min.y, -c.z); grupo.updateMatrixWorld(true); }
    grupoCotas.position.copy(grupo.position);
    const ver = est.cotas && (t >= 0.98 || !objetos[0].pc);
    grupoCotas.visible = ver;
    for (const c of cotas) c.el.hidden = !ver;
}
// caixa do corpo montado (sem a alça), nas coordenadas do grupo antes de centralizar
function caixaCorpo() {
    const p = res.p;
    if (res.tipo === 'madeira') return new THREE.Box3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(p.L + 2 * p.e, p.H + p.e, p.W + 2 * p.e));
    if (!objetos[0].pc) { const g = objetos[0].obj.geometry; g.computeBoundingBox(); return g.boundingBox.clone(); }
    const b = new THREE.Box3(), M = matrizesPeca(res.pecas[0], 1, 0), v = new THREE.Vector3();
    res.pecas[0].faces.forEach((f, i) => { if (!f.fora) for (const q of f.pts) b.expandByPoint(v.set(q[0], q[1], 0).applyMatrix4(M[i])); });
    return b;
}
function volumeInterno() {
    const p = res.p, trav = res.tipo === 'papel' && res.pecas[0].travesseiro;
    if (trav) {   // integral da espessura da malha do travesseiro
        const n = 120; let s = 0;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
            const u = -1 + 2 * (i + 0.5) / n, v = -1 + 2 * (j + 0.5) / n, k = 1 - u * u;
            s += trav.H * k * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(v), 6))) * (trav.W / 2) * (trav.L / 2 - trav.s * 0.9 * k);
        }
        return { v: s * 4 / (n * n), aprox: true };
    }
    if (res.modelo === 'piramide') return { v: p.L * p.W * p.H / 3 };
    return { v: p.L * p.W * p.H };
}
function textoVolume(v) {
    const cm3 = v / 1000, l = cm3 / 1000;
    const n = x => x.toLocaleString('pt-BR', { maximumFractionDigits: x < 10 ? 2 : x < 100 ? 1 : 0 });
    return l >= 1 ? `${n(l)} litros (${n(cm3)} cm³)` : `${n(cm3)} cm³ (${n(l)} L)`;
}
function montarCotas() {
    const b = caixaCorpo(), tam = b.getSize(new THREE.Vector3()), m = Math.max(tam.x, tam.y, tam.z) * 0.09, tk = m * 0.35;
    const modelo = MODELOS.find(x => x.id === res.modelo), nome = id => modelo.campos.find(c => c[0] === id)[1];
    const trav = res.tipo === 'papel' && res.pecas[0].travesseiro;
    const [x0, y0, z0, x1, y1, z1] = [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z];
    const v = [], seg = (a, c) => v.push(...a, ...c);
    // ao longo de X (frente, embaixo)
    const zf = z1 + m;
    seg([x0, y0, zf], [x1, y0, zf]); seg([x0, y0, z1], [x0, y0, zf + tk]); seg([x1, y0, z1], [x1, y0, zf + tk]);
    // ao longo de Z (lado direito, embaixo)
    const xd = x1 + m;
    seg([xd, y0, z0], [xd, y0, z1]); seg([x1, y0, z0], [xd + tk, y0, z0]); seg([x1, y0, z1], [xd + tk, y0, z1]);
    // altura (canto da frente, à esquerda)
    const xe = x0 - m;
    seg([xe, y0, z1], [xe, y1, z1]); seg([x0, y0, z1], [xe - tk, y0, z1]); seg([x0, y1, z1], [xe - tk, y1, z1]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    const linhas = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xffd54a, depthTest: false, transparent: true }));
    linhas.renderOrder = 10; grupoCotas.add(linhas);
    const p = res.p;
    const rot = trav ? [[nome('W'), p.W], [nome('L'), p.L], [nome('H'), trav.H]] : [[nome('L'), p.L], [nome('W'), p.W], [nome('H'), p.H]];
    const pos = [[(x0 + x1) / 2, y0, zf], [xd, y0, (z0 + z1) / 2], [xe, (y0 + y1) / 2, z1]];
    rot.forEach(([n, val], i) => {
        const el = document.createElement('div'); el.className = 'cota';
        el.innerHTML = `${n} <b>${fmt(val)} mm</b>`;
        $('#cotas3d').appendChild(el);
        cotas.push({ el, p: new THREE.Vector3(...pos[i]) });
    });
    const vol = volumeInterno();
    const ext = trav ? null : `Externa: ${fmt(tam.x)} × ${fmt(tam.z)} × ${fmt(tam.y)} mm`;
    $('#info3d').innerHTML = `Volume interno${vol.aprox ? ' (aprox.)' : ''}: <b>${textoVolume(vol.v)}</b>${ext ? '<br>' + ext : ''}`;
}
function moverCotas() {
    if (!cotas.length || !grupoCotas.visible) return;
    const w = render.domElement.clientWidth, h = render.domElement.clientHeight, v = new THREE.Vector3();
    for (const c of cotas) {
        v.copy(c.p).add(grupoCotas.position).project(cam);
        const fora = v.z > 1 || v.z < -1;
        c.el.style.display = fora ? 'none' : '';
        // o rótulo não sai da tela
        const lw = c.el.offsetWidth / 2 + 4, lh = c.el.offsetHeight / 2 + 4;
        c.el.style.left = Math.min(w - lw, Math.max(lw, (v.x + 1) / 2 * w)) + 'px';
        c.el.style.top = Math.min(h - lh, Math.max(lh, (1 - v.y) / 2 * h)) + 'px';
    }
}
function transparencia() {
    const tr = !!est.transparente;
    grupo.traverse(o => {
        if (!o.isMesh) return;
        o.material.transparent = tr; o.material.opacity = tr ? 0.32 : 1; o.material.depthWrite = !tr; o.material.needsUpdate = true;
    });
}
function enquadrar() {
    const b = new THREE.Box3().setFromObject(grupo), tam = b.getSize(new THREE.Vector3()), r = Math.max(tam.x, tam.y, tam.z, 20);
    // tela estreita (celular em pé): afasta a câmera e sobe a caixa, para caber acima da barra de controles
    const estreita = cam.aspect < 1, k = estreita ? 1.25 / cam.aspect : 1;
    cam.position.set(r * 1.55 * k, r * 1.25 * k, r * 2.0 * k);
    ctrl.target.set(0, estreita ? tam.y * 0.15 : tam.y / 2, 0); ctrl.update();
    if (grade) { cena.remove(grade); grade.geometry.dispose(); }
    const g = Math.ceil(r * 2.5 / 100) * 100;
    grade = new THREE.GridHelper(g, g / 10, 0x2f6b45, 0x2a2c31); cena.add(grade);
    cena3d.enquadrado = true;
}
function malhaTravesseiro({ W, H, L, s }) {
    const nu = 40, nv = 60, pos = [], idx = [];
    for (const lado of [1, -1]) {
        const base = pos.length / 3;
        for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
            const u = -1 + 2 * i / nu, v = -1 + 2 * j / nv, k = 1 - u * u;
            const zf = L / 2 - s * 0.9 * k;
            const y = lado * (H / 2) * k * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(v), 6)));
            pos.push(u * W / 2, y + H / 2, v * zf);
        }
        for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
            const a = base + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
            idx.push(a, c, b, b, c, d);
        }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: res.p.e >= 1 ? 0xcfa878 : 0xf1ece2, roughness: 0.85, side: THREE.DoubleSide }));
}
$('#dobrar').value = est.montagem;
$('#dobrar').addEventListener('input', e => { est.montagem = Number(e.target.value); if (cena3d.pronto) posicionar3D(); salvar(); });
const textoAbrir = () => { $('#abrir').textContent = est.aberta ? 'Fechar tampa' : 'Abrir tampa'; };
textoAbrir();
$('#abrir').addEventListener('click', () => { est.aberta = !est.aberta; textoAbrir(); salvar(); });
if (est.cotas == null) est.cotas = true;
$('#cotas').checked = est.cotas;
$('#cotas').addEventListener('change', e => { est.cotas = e.target.checked; if (cena3d.pronto) posicionar3D(); salvar(); });
$('#transparente').checked = !!est.transparente;
$('#transparente').addEventListener('change', e => { est.transparente = e.target.checked; if (cena3d.pronto) transparencia(); salvar(); });

// ------------------------------------------------------------ vistas e arquivos
function mostrarVista() {
    [...$('#vistas').children].forEach(b => b.classList.toggle('ativo', b.dataset.vista === est.vista));
    const v3 = est.vista === '3d';
    $('#tela2d').hidden = v3; $('#tela3d').hidden = !v3; $('#ajustar').hidden = false;
    $('#montagem').hidden = !v3;
    $('#info3d').hidden = !v3; $('#cotas3d').hidden = !v3;
    if (v3) montar3D(); else { tamanho2D(); }
}
$('#vistas').addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; est.vista = b.dataset.vista; salvar(); mostrarVista(); });
$('#ajustar').addEventListener('click', () => { if (est.vista === '3d') enquadrar(); else { v2.manual = false; ajustar2D(); desenhar2D(); } });

function nomeArquivo(ext) {
    const p = res.p, m = res.modelo;
    let n = `caixa-${m}-${fmt(p.L)}x${fmt(p.W)}x${fmt(p.H)}mm`;
    n += `-${res.tipo}-${String(Math.round(p.e * 100) / 100)}mm`;
    return n.replace(/,/g, '.') + '.' + ext;
}
$('#btn-svg').onclick = () => EX.baixar(EX.svg(lin), nomeArquivo('svg'), 'image/svg+xml');
$('#btn-dxf').onclick = () => EX.baixar(EX.dxf(lin), nomeArquivo('dxf'), 'application/dxf');
$('#btn-pdf').onclick = () => EX.baixar(EX.pdf(lin), nomeArquivo('pdf'), 'application/pdf');

montarPainel();
regenerar();
mostrarVista();
window.__laser = { est, get res() { return res; }, get lin() { return lin; }, EX };
