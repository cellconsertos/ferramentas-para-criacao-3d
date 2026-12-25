// app.js - área Corte e Gravação a Laser: gerador de caixas
import * as THREE from 'three';
import { OrbitControls } from '../letras/vendor/OrbitControls.js';
import { MODELOS, LIMITES, gerar, linhasFinais, fmt, folgaAuto } from './caixas.js?v=9';
import * as EX from './exportar.js?v=9';
import * as GR from './gravacao.js?v=9';

const $ = s => document.querySelector(s);
const CHAVE = 'laser-caixas-v1';
const ICONES = {
    presente: '<path d="M7 17h26v17H7z"/><path d="M5 11h30v6H5z"/><path d="M20 11v23"/><path d="M20 11c-3-6-10-6-8-1M20 11c3-6 10-6 8-1"/>',
    acoplada: '<path d="M6 20h28v14H6z"/><path d="M6 20l6-11h28l-6 11"/><path d="M34 20v6"/>',
    trava: '<path d="M6 20h28v14H6z"/><path d="M6 20l6-11h28l-6 11"/><path d="M34 20v6"/><path d="M3 23h5M32 23h5" stroke-width="2.4"/>',
    correio: '<path d="M5 22h30v12H5z"/><path d="M5 22l5-9h30l-5 9"/><path d="M12 28h10M12 31h6"/>',
    mercado: '<path d="M8 16h24v18H8z"/><path d="M8 16l-5-6h11l6 6M32 16l5-6H26l-6 6"/><path d="M20 16v18" stroke-dasharray="3 3"/>',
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
    material: 'papel', modelo: 'presente', vista: '2d', esp: { papel: 0.45, madeira: 3 }, manual: false, folga: null, dente: 10, kerf: 0.1,
    dobra: 'pontilhada', pontTraco: 2, pontEspaco: 2, perfTraco: 4, perfEspaco: 1.5, medidas: {}, montagem: 1, aberta: false,
    grav: { elementos: [], sel: null }
};
try { Object.assign(est, JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (e) {}
if (!est.grav || !Array.isArray(est.grav.elementos)) est.grav = { elementos: [], sel: null };
for (const m of MODELOS) { est.medidas[m.id] = est.medidas[m.id] || {}; for (const [id, , pad] of m.campos) if (est.medidas[m.id][id] == null) est.medidas[m.id][id] = pad; }
// se as imagens não couberem no armazenamento do navegador, salva o resto sem elas
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(est)); } catch (e) { try { localStorage.setItem(CHAVE, JSON.stringify({ ...est, grav: { ...est.grav, elementos: est.grav.elementos.filter(x => x.tipo !== 'imagem') } })); } catch (e2) {} } };
const modeloAtual = () => MODELOS.find(m => m.id === est.modelo) || MODELOS[0];
if (est.material === 'madeira' && !modeloAtual().madeira) est.modelo = 'presente';

let res = null, lin = null, trocouModelo = true;
let folha = null, quadros = [], instancias = [], espelho = new Map(), avisosGrav = [];   // gravação: veja a seção personalização

// ------------------------------------------------------------ painel
function deslizar(range, num, get, set) {
    const mostra = () => { range.value = get(); num.value = get(); };
    range.addEventListener('input', () => { set(Number(range.value)); num.value = range.value; atualizar(); });
    num.addEventListener('change', () => { const v = Math.min(Number(num.max), Math.max(Number(num.min), Number(num.value) || get())); set(v); mostra(); atualizar(); });
    mostra();
    return mostra;
}
const mostraEsp = deslizar($('#espessura'), $('#espessura-n'), () => est.esp[est.material], v => { est.esp[est.material] = v; marcarEsp(); mostraFolga(); });
deslizar($('#dente'), $('#dente-n'), () => est.dente, v => est.dente = v);
deslizar($('#kerf'), $('#kerf-n'), () => est.kerf, v => est.kerf = v);

// papelão manual: espessura medida na chapa e folga do encaixe escolhida pela pessoa (null = automática)
const ehManual = () => est.manual && est.material === 'papel';
function mostraFolga() { $('#folga').value = $('#folga-n').value = est.folga ?? folgaAuto(est.esp.papel); }
deslizar($('#folga'), $('#folga-n'), () => est.folga ?? folgaAuto(est.esp.papel), v => est.folga = v);
$('#folga-auto').onclick = () => { est.folga = null; mostraFolga(); atualizar(); };
function marcarEsp() {
    const m = ehManual();
    [...$('#espessuras').children].forEach(b => b.classList.toggle('ativo', b.dataset.v === 'manual' ? m : !m && Number(b.dataset.v) === est.esp[est.material]));
    $('#campo-folga').hidden = $('#nota-manual').hidden = !m;
}
function montarEspessuras() {
    $('#espessuras').innerHTML = ESPESSURAS[est.material].map(([v, n]) => `<button data-v="${v}">${n}</button>`).join('') + (est.material === 'papel' ? '<button data-v="manual">Papelão manual</button>' : '');
    [...$('#espessuras').children].forEach(b => b.onclick = () => {
        est.manual = b.dataset.v === 'manual';
        if (!est.manual) est.esp[est.material] = Number(b.dataset.v);
        mostraEsp(); marcarEsp(); mostraFolga(); atualizar();
        if (est.manual) $('#espessura-n').select();
    });
    marcarEsp(); mostraFolga();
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
    const o = { material: est.material, modelo: est.modelo, espessura: est.esp[est.material], dente: est.dente, kerf: est.kerf, folga: ehManual() ? est.folga : null, medidas: est.medidas[est.modelo] };
    res = gerar(o);
    lin = linhasFinais(res, est);
    quadros = calcularQuadros();
    montarFolha();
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
    mostrarAvisos();
    $('#notas').innerHTML = res.notas.map(n => `<li>${n}</li>`).join('');
    if (trocouModelo) { v2.manual = false; montarGrav(); }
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
    // peças gravadas podem sair espelhadas (veja montarFolha)
    const vira = (j, pl) => { const ex = espelho.get(j); return ex ? pl.map(q => [2 * ex.xm - q[0], q[1]]) : pl; };
    ctx.beginPath();
    if (res.tipo === 'madeira') res.pecas.forEach((pc, j) => { const [dx, dy] = pc.desloc; for (const pl of [pc.contorno, ...pc.furos]) caminho(vira(j, pl.map(q => [q[0] + dx, q[1] + dy])), true); });
    else res.pecas.forEach((pc, j) => { for (const f of pc.faces) { caminho(vira(j, f.pts), true); for (const h of f.furos) caminho(vira(j, h), true); } });
    ctx.fill('evenodd');
    desenharArte2D(dpr);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.lineWidth = 1.6 * dpr;
    ctx.strokeStyle = '#1e88e5'; ctx.beginPath(); for (const pl of folha.dobra) caminho(pl); ctx.stroke();
    ctx.strokeStyle = '#e53935'; ctx.beginPath(); for (const pl of folha.corte) caminho(pl); ctx.stroke();
    ctx.fillStyle = 'rgba(60,40,20,.75)'; ctx.font = `600 ${12 * dpr}px "Segoe UI", system-ui, sans-serif`; ctx.textAlign = 'center';
    if (res.pecas.length > 1 && v2.s > 0.6 * dpr) res.pecas.forEach((pc, j) => { const [p] = vira(j, [pc.rotulo]); ctx.fillText(pc.nome, sx(p[0]), sy(p[1])); });
    desenharAlcas2D(dpr);
}
// arrastar, roda do mouse e pinça
const toques = new Map();
let pinca = null;
const dprAtual = () => Math.min(2, window.devicePixelRatio || 1);
tela2.addEventListener('pointerdown', e => {
    tela2.setPointerCapture(e.pointerId);
    if (!toques.size && !arrasto) {   // pegou um elemento da gravação?
        const px = e.offsetX * dprAtual(), py = e.offsetY * dprAtual(), hit = acertar(px, py);
        if (hit) { comecarArrasto(hit, px, py); arrasto.id = e.pointerId; desenhar2D(); return; }
    }
    toques.set(e.pointerId, [e.offsetX, e.offsetY]); pinca = null;
});
tela2.addEventListener('pointermove', e => {
    if (arrasto) { if (e.pointerId === arrasto.id) moverArrasto(e.offsetX * dprAtual(), e.offsetY * dprAtual(), e.shiftKey); return; }
    if (!toques.size && e.pointerType === 'mouse') { const h = acertar(e.offsetX * dprAtual(), e.offsetY * dprAtual()); tela2.style.cursor = h ? (h.modo === 'mover' ? 'move' : h.modo === 'girar' ? 'alias' : 'nwse-resize') : ''; }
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
const solta = e => { if (arrasto && e.pointerId === arrasto.id) { acabarArrasto(); return; } toques.delete(e.pointerId); pinca = null; };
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
    gravar3D();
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
        if (o.userData.grav) { o.material.opacity = tr ? 0.5 : 1; return; }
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
$('#btn-svg').onclick = () => EX.baixar(EX.svg(folha), nomeArquivo('svg'), 'image/svg+xml');
$('#btn-dxf').onclick = () => EX.baixar(EX.dxf(folha), nomeArquivo('dxf'), 'application/dxf');
$('#btn-pdf').onclick = () => EX.baixar(EX.pdf(folha), nomeArquivo('pdf'), 'application/pdf');

// ------------------------------------------------------------ personalização: gravação a laser
// Cada elemento (texto ou imagem) vai em uma ou várias faces, sempre na mesma posição relativa ao centro da face,
// medida "olhando a face por fora, com a caixa em pé". A arte é gerada com altura de referência 10 mm e escalada.
const NOMES_FACE = { tampa: 'Tampa', frente: 'Frente', tras: 'Trás', esquerda: 'Lateral esq.', direita: 'Lateral dir.', fundo: 'Fundo' };
const NOMES_LONGOS = { tampa: 'tampa', frente: 'frente', tras: 'trás', esquerda: 'lateral esquerda', direita: 'lateral direita', fundo: 'fundo' };
const ORDEM_FACE = ['tampa', 'frente', 'tras', 'esquerda', 'direita', 'fundo'];
const REF = 10;
const V3 = (a = 0, b = 0, c = 0) => new THREE.Vector3(a, b, c);
const caixaPts = pts => { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (const q of pts) { a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0]); d = Math.max(d, q[1]); } return { x0: a, y0: b, x1: c, y1: d }; };
const m2 = (A, B) => [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]];
const ap2 = (A, v) => [A[0] * v[0] + A[1] * v[1], A[2] * v[0] + A[3] * v[1]];
const tr2 = A => [A[0], A[2], A[1], A[3]];
const rot2 = g => { const r = g * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [c, -s, s, c]; };

// faces que aceitam gravação, com o referencial de cada uma: q.A leva (direita, cima) da face vista de fora para a folha
function calcularQuadros() {
    const lista = [];
    if (res.tipo === 'madeira') {
        const p = res.p, centro = V3((p.L + 2 * p.e) / 2, (p.H + p.e) / 2, (p.W + 2 * p.e) / 2);
        res.pecas.forEach((pc, j) => {
            if (!pc.grav) return;
            const ex = V3(...pc.ex), ey = V3(...pc.ey), ez = ex.clone().cross(ey), b = caixaPts(pc.contorno), c = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2];
            const mundo = V3(...pc.O).addScaledVector(ex, c[0]).addScaledVector(ey, c[1]).addScaledVector(ez, p.e / 2);
            lista.push({ grav: pc.grav, j, i: -1, c, d: pc.desloc, pts: pc.contorno, ex, ey, ez, mundo });
        });
        orientar(lista, centro);
    } else if (res.pecas[0].travesseiro) {
        const pc = res.pecas[0];
        for (const i of [0, 3]) {
            const f = pc.faces[i], b = caixaPts(f.pts);
            lista.push({ grav: f.grav, j: 0, i, c: [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2], d: [0, 0], pts: f.pts, A: [0, 1, 1, 0], espelho: true });
        }
    } else {
        const Ms = res.pecas.map(pc => matrizesPeca(pc, 1, 0)), caixa = new THREE.Box3(), v = V3();
        res.pecas.forEach((pc, j) => pc.faces.forEach((f, i) => { if (!f.fora) for (const q of f.pts) caixa.expandByPoint(v.set(q[0], q[1], 0).applyMatrix4(Ms[j][i])); }));
        const centro = caixa.getCenter(V3());
        res.pecas.forEach((pc, j) => pc.faces.forEach((f, i) => {
            if (!f.grav) return;
            const M = Ms[j][i], b = caixaPts(f.pts), c = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2];
            lista.push({ grav: f.grav, j, i, c, d: [0, 0], pts: f.pts, furos: f.furos, ex: V3(1, 0, 0).transformDirection(M), ey: V3(0, 1, 0).transformDirection(M), ez: V3(0, 0, 1).transformDirection(M), mundo: V3(c[0], c[1], 0).applyMatrix4(M) });
        }));
        orientar(lista, centro);
    }
    // contorno da face no referencial da própria face (para avisar quando a arte passa da borda)
    for (const q of lista) q.caixaFace = caixaPts(q.pts.map(p => ap2(tr2(q.A), [p[0] - q.c[0], p[1] - q.c[1]])));
    return lista;
}
function orientar(lista, centro) {
    const fr = lista.find(q => q.grav === 'frente');
    const frente = fr ? fr.mundo.clone().sub(centro).setY(0).normalize() : V3(0, 0, 1);
    for (const q of lista) {
        const sinal = Math.sign(q.mundo.clone().sub(centro).dot(q.ez)) || -1, nf = q.ez.clone().multiplyScalar(sinal);
        let U = q.grav === 'tampa' ? frente.clone().negate() : q.grav === 'fundo' ? frente.clone() : V3(0, 1, 0);
        U.addScaledVector(nf, -U.dot(nf));
        if (U.length() < 0.2) { U = V3(0, 0, -1).addScaledVector(nf, nf.z); if (U.length() < 0.2) U = V3(1, 0, 0); }
        U.normalize();
        const R = U.clone().cross(nf).normalize();
        const r = [R.dot(q.ex), R.dot(q.ey)], u = [U.dot(q.ex), U.dot(q.ey)], lr = Math.hypot(...r) || 1, lu = Math.hypot(...u) || 1;
        q.A = [r[0] / lr, u[0] / lu, r[1] / lr, u[1] / lu];
        q.espelho = sinal < 0;            // o lado de fora é o de baixo da folha desenhada
    }
}

// arte (texto ou imagem), gerada em segundo plano e guardada
const artes = new Map();
const chaveArte = el => el.tipo === 'texto' ? JSON.stringify([el.texto, el.fonte, el.negrito, el.italico, el.curva]) : JSON.stringify([el.imgVer, el.modoImg, el.limiar, el.inverter]);
function arteDe(el) {
    const ch = chaveArte(el), c = artes.get(el.id);
    if (c && c.chave === ch) return c.arte;
    const nova = { chave: ch, arte: c ? c.arte : null, erro: null };
    artes.set(el.id, nova);
    (el.tipo === 'texto' ? GR.arteTexto({ ...el, tam: REF }) : GR.arteImagem({ ...el, tam: REF })).then(a => {
        if (artes.get(el.id) !== nova) return;
        tinta(a); nova.arte = a; nova.erro = a.aviso || null;
        if (el.ajustar) ajustarTam(el, a);
        mostrarErroEl(el); montarFolha(); desenhar2D(); cena3d.sujo = true; if (est.vista === '3d') montar3D();
    }).catch(err => { if (artes.get(el.id) !== nova) return; nova.erro = err.message || String(err); mostrarErroEl(el); });
    return nova.arte;
}
// elemento novo: tamanho que cabe nas faces escolhidas (até 80% da menor)
function ajustarTam(el, a) {
    delete el.ajustar;
    let lim = Infinity;
    for (const q of quadros) if (el.faces.includes(q.grav)) { const c = q.caixaFace; lim = Math.min(lim, 0.8 * (c.x1 - c.x0) / (a.w / REF), 0.8 * (c.y1 - c.y0) / (a.h / REF)); }
    if (isFinite(lim) && lim < el.tam) el.tam = Math.max(2, Math.floor(lim * 2) / 2);
    salvar(); mostrarCamposEl(el);
}
// versão da imagem raster para a prévia 3D: marrom com transparência pelo tom
function tinta(a) {
    if (!a.raster) return;
    const cv = document.createElement('canvas'); cv.width = a.raster.width; cv.height = a.raster.height;
    const cx = cv.getContext('2d'), d = a.raster.getContext('2d').getImageData(0, 0, cv.width, cv.height), o = cx.createImageData(cv.width, cv.height);
    for (let i = 0; i < d.data.length; i += 4) { o.data[i] = 60; o.data[i + 1] = 35; o.data[i + 2] = 15; o.data[i + 3] = (255 - d.data[i]) * 0.92; }
    cx.putImageData(o, 0, 0); a.tinta = cv;
}

// eixo de espelhamento de cada peça (no centro dela) e a folha final para o laser
function eixoPeca(j) {
    const pc = res.pecas[j];
    const b = res.tipo === 'madeira' ? caixaPts(pc.contorno.map(q => [q[0] + pc.desloc[0], q[1] + pc.desloc[1]])) : caixaPts(pc.faces.flatMap(f => f.pts));
    return { ...b, xm: (b.x0 + b.x1) / 2 };
}
function montarFolha() {
    instancias = []; espelho = new Map(); avisosGrav = [];
    const els = est.grav.elementos;
    for (const el of els) for (const g of el.faces) for (const q of quadros) if (q.grav === g && q.espelho && !espelho.has(q.j)) espelho.set(q.j, eixoPeca(q.j));
    for (const el of els) {
        const arte = arteDe(el), k = el.tam / REF;
        for (const g of el.faces) for (const q of quadros) {
            if (q.grav !== g) continue;
            const ex = espelho.get(q.j), S = ex ? [-1, 0, 0, 1] : [1, 0, 0, 1];
            const F = m2(S, q.A), oc = [q.c[0] + q.d[0], q.c[1] + q.d[1]], o0 = ap2(S, oc);
            const o = ex ? [o0[0] + 2 * ex.xm, o0[1]] : o0;            // origem da face na folha final
            const L = m2(F, m2(rot2(el.rot), [k, 0, 0, k])), pos = ap2(F, [el.x, el.y]);
            instancias.push({ el, q, arte, k, F, o, L, t: [o[0] + pos[0], o[1] + pos[1]] });
            if (arte) {   // passa da borda da face?
                const R = rot2(el.rot), cf = q.caixaFace;
                const fora = [[-1, -1], [1, -1], [1, 1], [-1, 1]].some(([a, b]) => { const p = ap2(R, [a * arte.w / 2 * k, b * arte.h / 2 * k]); const x = p[0] + el.x, y = p[1] + el.y; return x < cf.x0 - 0.5 || x > cf.x1 + 0.5 || y < cf.y0 - 0.5 || y > cf.y1 + 0.5; });
                if (fora) avisosGrav.push(`“${nomeEl(el)}” passa da borda da face ${NOMES_LONGOS[g]}.`);
            }
        }
    }
    avisosGrav = [...new Set(avisosGrav)];
    if (!espelho.size) folha = { corte: lin.corte, dobra: lin.dobra };
    else {
        const caixas = res.pecas.map((pc, j) => eixoPeca(j));
        const dono = pl => caixas.findIndex(b => pl[0][0] >= b.x0 - 2 && pl[0][0] <= b.x1 + 2 && pl[0][1] >= b.y0 - 2 && pl[0][1] <= b.y1 + 2);
        const virar = pl => { const ex = espelho.get(dono(pl)); return ex ? pl.map(q => [2 * ex.xm - q[0], q[1]]) : pl; };
        folha = { corte: lin.corte.map(virar), dobra: lin.dobra.map(virar) };
    }
    const vet = [], img = [], contornoImg = [];
    for (const it of instancias) {
        const a = it.arte; if (!a) continue;
        const leva = p => { const v = ap2(it.L, p); return [v[0] + it.t[0], v[1] + it.t[1]]; };
        if (a.raster) {
            const kk = it.k, A = m2(it.L, [1 / kk, 0, 0, 1 / kk]);
            img.push({ png: a.png, jpeg: a.jpeg, A, t: it.t, w: a.w * kk, h: a.h * kk });
            for (const p of a.polys) contornoImg.push(p.map(leva));
        } else for (const p of a.polys) vet.push({ pts: p.map(leva), regra: a.regra });
    }
    if (instancias.length) folha.grav = { vet, img, contornoImg };
    $('#leg-grav').hidden = !instancias.length;
    mostrarAvisos();
}
function mostrarAvisos() { $('#avisos').innerHTML = [...res.avisos, ...avisosGrav].join('<br>'); }

// desenho da arte na prévia 2D (coordenadas da folha final) e das alças do elemento escolhido
function desenharArte2D(dpr) {
    const cor = res.tipo === 'madeira' ? 'rgba(58,32,12,.9)' : 'rgba(55,32,14,.88)';
    for (const it of instancias) {
        const a = it.arte; if (!a) continue;
        const L = it.L, s = v2.s;
        ctx.save();
        ctx.setTransform(s * L[0], -s * L[2], s * L[1], -s * L[3], v2.ox + s * it.t[0], v2.oy - s * it.t[1]);
        if (a.raster) { ctx.globalCompositeOperation = 'multiply'; ctx.transform(1, 0, 0, -1, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(a.raster, -a.w / 2, -a.h / 2, a.w, a.h); }
        else { ctx.fillStyle = cor; ctx.beginPath(); for (const p of a.polys) { ctx.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) ctx.lineTo(p[i][0], p[i][1]); ctx.closePath(); } ctx.fill(a.regra); }
        ctx.restore();
    }
}
function alcas(it) {
    const a = it.arte, w = a.w / 2, h = a.h / 2;
    const tela = p => { const v = ap2(it.L, p); return [sx(v[0] + it.t[0]), sy(v[1] + it.t[1])]; };
    const cantos = [[-w, -h], [w, -h], [w, h], [-w, h]].map(tela), topo = tela([0, h]), centro = tela([0, 0]);
    const dpr = Math.min(2, window.devicePixelRatio || 1), dx = topo[0] - centro[0], dy = topo[1] - centro[1], l = Math.hypot(dx, dy) || 1;
    return { cantos, girar: [topo[0] + dx / l * 22 * dpr, topo[1] + dy / l * 22 * dpr], topo, escala: cantos[2] };
}
function desenharAlcas2D(dpr) {
    const sel = est.grav.sel;
    for (const it of instancias) {
        if (!it.arte || it.el.id !== sel) continue;
        const h = alcas(it);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.strokeStyle = '#f0a030'; ctx.lineWidth = 1.5 * dpr; ctx.setLineDash([5 * dpr, 4 * dpr]);
        ctx.beginPath(); h.cantos.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); ctx.stroke();
        ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(...h.topo); ctx.lineTo(...h.girar); ctx.stroke();
        ctx.fillStyle = '#f0a030';
        ctx.beginPath(); ctx.arc(...h.girar, 6 * dpr, 0, 7); ctx.fill();
        ctx.fillRect(h.escala[0] - 6 * dpr, h.escala[1] - 6 * dpr, 12 * dpr, 12 * dpr);
    }
}
// ponto da tela -> referencial da face da instância
function naFace(it, px, py) {
    const X = (px - v2.ox) / v2.s, Y = (v2.oy - py) / v2.s;
    return ap2(tr2(it.F), [X - it.o[0], Y - it.o[1]]);
}
function acertar(px, py) {
    const dpr = Math.min(2, window.devicePixelRatio || 1), perto = (p, r) => Math.hypot(p[0] - px, p[1] - py) <= r * dpr;
    for (const it of instancias) if (it.arte && it.el.id === est.grav.sel) {
        const h = alcas(it);
        if (perto(h.girar, 12)) return { modo: 'girar', it };
        if (perto(h.escala, 12)) return { modo: 'escala', it };
    }
    for (let n = instancias.length - 1; n >= 0; n--) {
        const it = instancias[n]; if (!it.arte) continue;
        const f = naFace(it, px, py), l = ap2(rot2(-it.el.rot), [f[0] - it.el.x, f[1] - it.el.y]), m = 2;
        if (Math.abs(l[0]) <= it.arte.w / 2 * it.k + m && Math.abs(l[1]) <= it.arte.h / 2 * it.k + m) return { modo: 'mover', it };
    }
    return null;
}
let arrasto = null;
function comecarArrasto(hit, px, py) {
    const el = hit.it.el, f = naFace(hit.it, px, py);
    arrasto = { ...hit, f0: f, x0: el.x, y0: el.y, tam0: el.tam, d0: Math.hypot(f[0] - el.x, f[1] - el.y) || 1 };
    if (est.grav.sel !== el.id) { est.grav.sel = el.id; montarGrav(); }
}
function moverArrasto(px, py, livre) {
    const el = arrasto.it.el, f = naFace(arrasto.it, px, py);
    if (arrasto.modo === 'mover') { el.x = Math.round((arrasto.x0 + f[0] - arrasto.f0[0]) * 10) / 10; el.y = Math.round((arrasto.y0 + f[1] - arrasto.f0[1]) * 10) / 10; }
    else if (arrasto.modo === 'girar') {
        let g = Math.atan2(f[1] - el.y, f[0] - el.x) * 180 / Math.PI - 90;
        if (!livre) { const r = Math.round(g / 15) * 15; if (Math.abs(r - g) < 4) g = r; }
        g = ((g + 540) % 360) - 180; el.rot = Math.round(g * 10) / 10;
    } else {
        const d = Math.hypot(f[0] - el.x, f[1] - el.y);
        el.tam = Math.round(Math.min(400, Math.max(2, arrasto.tam0 * d / arrasto.d0)) * 10) / 10;
    }
    montarFolha(); desenhar2D(); mostrarCamposEl(el);
}
function acabarArrasto() { arrasto = null; salvar(); cena3d.sujo = true; }

// ------------------------------------------------------------ painel da personalização
let novoId = Date.now();
const facesDisponiveis = () => ORDEM_FACE.filter(g => quadros.some(q => q.grav === g));
const nomeEl = el => el.tipo === 'imagem' ? (el.nome || 'Imagem') : (String(el.texto || '').split('\n')[0] || 'Texto');
const elSel = () => est.grav.elementos.find(e => e.id === est.grav.sel);
let fontesLocais = null;                                            // [{familia, estilos}] depois de liberar
function facePadrao() { const d = facesDisponiveis(); return [d.includes('tampa') ? 'tampa' : d.includes('frente') ? 'frente' : d[0]].filter(Boolean); }
function tamPadrao(f, frac) { const q = quadros.find(q => q.grav === f); if (!q) return 12; const c = q.caixaFace; return Math.max(3, Math.round(Math.min(c.x1 - c.x0, c.y1 - c.y0) * frac)); }
function adicionar(el) {
    const faces = facePadrao();
    el = { id: 'e' + (novoId++), faces, x: 0, y: 0, rot: 0, ajustar: true, ...el };
    if (el.tam == null) el.tam = tamPadrao(faces[0], el.tipo === 'imagem' ? 0.5 : 0.22);
    est.grav.elementos.push(el); est.grav.sel = el.id;
    montarGrav(); montarFolha(); desenhar2D(); salvar(); cena3d.sujo = true; if (est.vista === '3d') montar3D();
}
function mudouEl(refazer) {
    if (refazer) montarGrav();
    montarFolha(); desenhar2D(); salvar(); cena3d.sujo = true;
    if (est.vista === '3d') { clearTimeout(mudouEl.t); mudouEl.t = setTimeout(montar3D, 150); }
}
$('#add-texto').onclick = () => adicionar({ tipo: 'texto', texto: 'Seu texto', fonte: 'site:Archivo Black', negrito: false, italico: false, curva: 0 });
$('#add-frase').onclick = () => { const f = $('#frases'); f.hidden = !f.hidden; };
$('#frases').innerHTML = GR.FRASES.map(f => `<button>${f}</button>`).join('');
$('#frases').addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; $('#frases').hidden = true; adicionar({ tipo: 'texto', texto: b.textContent, fonte: 'site:Lobster', negrito: false, italico: false, curva: 0 }); });
$('#add-img').onclick = () => $('#arq-img').click();
$('#arq-img').addEventListener('change', async ev => {
    const a = ev.target.files[0]; ev.target.value = ''; if (!a) return;
    try { adicionar({ tipo: 'imagem', nome: a.name.replace(/\.[^.]+$/, ''), imagem: await GR.lerImagem(a), imgVer: Date.now(), modoImg: 'raster', limiar: 128, inverter: false }); }
    catch (e) { $('#nota-grav').textContent = 'Não consegui abrir a imagem: ' + e.message; }
});
$('#arq-fonte').addEventListener('change', async ev => {
    const a = ev.target.files[0]; ev.target.value = ''; const el = elSel(); if (!a) return;
    try { const ref = await GR.carregarArquivoFonte(a); if (el && el.tipo === 'texto') el.fonte = ref; mudouEl(true); }
    catch (e) { const s = document.querySelector('.erro-fonte'); if (s) s.textContent = 'Fonte não abriu: ' + e.message; }
});
function opcoesFonte(atual) {
    const op = (v, n) => `<option value="${v.replace(/"/g, '&quot;')}"${v === atual ? ' selected' : ''}>${n}</option>`;
    let h = `<optgroup label="Fontes do site">${GR.FONTES.map(([n]) => op('site:' + n, n)).join('')}</optgroup>`;
    const arq = GR.fontesArquivo();
    if (arq.length) h += `<optgroup label="Carregadas por você">${arq.map(n => op('arquivo:' + n, n)).join('')}</optgroup>`;
    if (fontesLocais) h += `<optgroup label="Instaladas no computador">${fontesLocais.map(f => { const r = f.estilos.find(s => /^(regular|normal|book|roman)$/i.test(s.estilo)) || f.estilos[0]; return op('local:' + r.ps, f.familia); }).join('')}</optgroup>`;
    else if (String(atual).startsWith('local:')) h += `<optgroup label="Instalada no computador">${op(atual, atual.slice(6))}</optgroup>`;
    return h;
}
const ICO_X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', ICO_DUP = '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>';
const escapar = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function campoNum(id, nome, min, max, passo, un, faixa) {
    return `<div class="campo"><label>${nome}</label><div class="deslizar">${faixa ? `<input id="${id}-r" type="range" min="${faixa[0]}" max="${faixa[1]}" step="${passo}">` : ''}<input id="${id}" type="number" min="${min}" max="${max}" step="${passo}"${faixa ? '' : ' style="width:100%"'}><small>${un}</small></div></div>`;
}
function montarGrav() {
    const box = $('#elementos'), disp = facesDisponiveis();
    $('#nota-grav').innerHTML = !est.grav.elementos.length ? 'Coloque quantos elementos quiser. Cada um pode ir em uma ou várias faces.'
        : 'Na prévia 2D: arraste para mover, a bolinha gira (solta de 15 em 15°; segure Shift para girar livre) e o quadradinho muda o tamanho. A gravação sai na camada preta GRAVACAO. Para a arte ficar do lado de fora da caixa, as peças gravadas podem sair espelhadas na folha: corte e grave a folha como está, sem virar, e dobre com o lado gravado para fora.';
    box.innerHTML = '';
    for (const el of est.grav.elementos) {
        const sel = el.id === est.grav.sel, d = document.createElement('div');
        d.className = 'elem' + (sel ? ' sel' : ''); d.dataset.id = el.id;
        const mini = el.tipo === 'imagem' ? `<img class="mini" src="${el.imagem}" alt="">` : `<span class="mini">Aa</span>`;
        d.innerHTML = `<div class="elem-topo">${mini}<b>${escapar(nomeEl(el))}</b><button class="icone" data-acao="dup" title="Duplicar">${ICO_DUP}</button><button class="icone" data-acao="del" title="Remover">${ICO_X}</button></div>`;
        if (sel) {
            const c = document.createElement('div'); c.className = 'elem-corpo';
            let h = '';
            if (el.tipo === 'texto') {
                h += `<textarea id="g-texto" rows="2">${escapar(el.texto)}</textarea>`;
                h += `<div class="campo"><label>Fonte</label><select id="g-fonte">${opcoesFonte(el.fonte)}</select></div>`;
                h += `<div class="linha"><button class="btn btn-peq btn-contorno" id="g-carregar">Carregar fonte (.ttf/.otf)</button>${GR.temFontesLocais() && !fontesLocais ? '<button class="btn btn-peq btn-contorno" id="g-locais">Usar fontes do computador</button>' : ''}</div>`;
                if (!GR.temFontesLocais()) h += '<div class="nota">Este navegador não deixa ler as fontes instaladas. Use o Chrome ou o Edge no computador, ou carregue o arquivo da fonte.</div>';
                h += '<div class="erro-fonte"></div>';
                h += campoNum('g-tam', 'Tamanho (altura das maiúsculas)', 2, 400, 0.5, 'mm', [2, 120]);
                h += `<div class="campo"><label>Estilo</label><div class="opcoes"><button id="g-neg" class="estilo-b${el.negrito ? ' ativo' : ''}">N</button><button id="g-ita" class="estilo-i${el.italico ? ' ativo' : ''}">I</button></div></div>`;
                h += campoNum('g-curva', 'Curvar (para baixo − / para cima +)', -100, 100, 1, '%', [-100, 100]);
            } else {
                h += `<div class="campo"><label>Gravar a imagem como</label><div class="opcoes" id="g-modo"><button data-m="raster" class="${el.modoImg === 'raster' ? 'ativo' : ''}">Raster (tons, foto)</button><button data-m="contorno" class="${el.modoImg === 'contorno' ? 'ativo' : ''}">Contorno (vetor)</button></div></div>`;
                h += campoNum('g-tam', 'Tamanho (altura)', 2, 400, 0.5, 'mm', [2, 200]);
                if (el.modoImg === 'contorno') h += campoNum('g-limiar', 'Ponto de corte do escuro', 10, 245, 1, '', [10, 245]);
                h += `<label class="linha" style="font-size:13px"><input type="checkbox" id="g-inv"${el.inverter ? ' checked' : ''}> Inverter (gravar o claro)</label>`;
            }
            h += `<div class="campo"><label>Faces (escolha uma ou várias)</label><div class="opcoes" id="g-faces">${ORDEM_FACE.map(g => `<button data-f="${g}" class="${el.faces.includes(g) ? 'ativo' : ''}"${disp.includes(g) ? '' : ' disabled title="Este modelo não tem esta face"'}>${NOMES_FACE[g]}</button>`).join('')}<button data-f="*">Todas</button></div></div>`;
            h += `<div class="tres"><div class="campo"><label>Posição X</label><div class="deslizar"><input id="g-x" type="number" step="0.5"></div></div><div class="campo"><label>Posição Y</label><div class="deslizar"><input id="g-y" type="number" step="0.5"></div></div><div class="campo"><label>Giro (°)</label><div class="deslizar"><input id="g-rot" type="number" step="1"></div></div></div>`;
            h += `<div class="linha"><button class="btn btn-peq btn-contorno" id="g-centro">Centralizar na face</button></div>`;
            h += `<div class="erro-fonte" id="g-erro"></div>`;
            c.innerHTML = h; d.appendChild(c);
        }
        box.appendChild(d);
    }
    const el = elSel(); if (!el) return;
    const liga = (id, f, ev = 'input') => { const n = document.getElementById(id); if (n) n.addEventListener(ev, () => f(n)); };
    const num = (id, prop, min, max) => {
        liga(id, n => { const v = Number(n.value); if (!isFinite(v) || n.value === '') return; el[prop] = Math.min(max, Math.max(min, v)); const r = document.getElementById(id + '-r'); if (r) r.value = el[prop]; mudouEl(); }, 'change');
        liga(id + '-r', n => { el[prop] = Number(n.value); document.getElementById(id).value = n.value; mudouEl(); });
    };
    num('g-tam', 'tam', 2, 400); num('g-curva', 'curva', -100, 100); num('g-limiar', 'limiar', 10, 245);
    num('g-x', 'x', -1000, 1000); num('g-y', 'y', -1000, 1000); num('g-rot', 'rot', -360, 360);
    liga('g-texto', n => { el.texto = n.value; d0().querySelector('.elem-topo b').textContent = nomeEl(el); mudouEl(); });
    liga('g-fonte', n => { el.fonte = n.value; mudouEl(); }, 'change');
    liga('g-neg', () => { el.negrito = !el.negrito; mudouEl(true); }, 'click');
    liga('g-ita', () => { el.italico = !el.italico; mudouEl(true); }, 'click');
    liga('g-inv', n => { el.inverter = n.checked; mudouEl(); }, 'change');
    liga('g-carregar', () => $('#arq-fonte').click(), 'click');
    liga('g-locais', async () => {
        try { fontesLocais = await GR.listarFontesLocais(); if (!fontesLocais.length) throw new Error('nenhuma fonte liberada'); montarGrav(); }
        catch (e) { document.querySelector('.erro-fonte').textContent = 'Não consegui ler as fontes do computador (' + e.message + '). Permita o acesso às fontes ou carregue o arquivo.'; }
    }, 'click');
    liga('g-centro', () => { el.x = 0; el.y = 0; mostrarCamposEl(el); mudouEl(); }, 'click');
    const modo = $('#g-modo'); if (modo) modo.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; el.modoImg = b.dataset.m; mudouEl(true); });
    $('#g-faces').addEventListener('click', ev => {
        const b = ev.target.closest('button'); if (!b || b.disabled) return;
        const f = b.dataset.f;
        if (f === '*') el.faces = disp.slice();
        else if (el.faces.includes(f)) { if (el.faces.length > 1) el.faces = el.faces.filter(x => x !== f); }
        else el.faces = ORDEM_FACE.filter(g => g === f || el.faces.includes(g));
        mudouEl(true);
    });
    mostrarCamposEl(el); mostrarErroEl(el);
    function d0() { return box.querySelector(`.elem[data-id="${el.id}"]`); }
}
function mostrarCamposEl(el) {
    if (el.id !== est.grav.sel) return;
    const pon = (id, v) => { const n = document.getElementById(id); if (n && document.activeElement !== n) n.value = v; };
    pon('g-x', el.x); pon('g-y', el.y); pon('g-rot', el.rot); pon('g-tam', el.tam); pon('g-tam-r', el.tam);
    if (el.tipo === 'texto') { pon('g-curva', el.curva || 0); pon('g-curva-r', el.curva || 0); }
    else { pon('g-limiar', el.limiar); pon('g-limiar-r', el.limiar); }
}
function mostrarErroEl(el) {
    const c = artes.get(el.id), n = document.getElementById('g-erro');
    if (n && el.id === est.grav.sel) n.textContent = c && c.erro ? c.erro : '';
}
$('#elementos').addEventListener('click', ev => {
    const card = ev.target.closest('.elem'); if (!card) return;
    const id = card.dataset.id, acao = ev.target.closest('[data-acao]');
    const lista = est.grav.elementos, i = lista.findIndex(e => e.id === id);
    if (acao && acao.dataset.acao === 'del') { lista.splice(i, 1); artes.delete(id); if (est.grav.sel === id) est.grav.sel = null; mudouEl(true); return; }
    if (acao && acao.dataset.acao === 'dup') { const c = { ...JSON.parse(JSON.stringify(lista[i])), id: 'e' + (novoId++) }; c.x += 5; c.y -= 5; lista.splice(i + 1, 0, c); est.grav.sel = c.id; mudouEl(true); return; }
    if (ev.target.closest('.elem-topo')) { est.grav.sel = est.grav.sel === id ? null : id; montarGrav(); desenhar2D(); salvar(); }
});

// prévia 3D: a arte vai como uma película por fora de cada face
function gravar3D() {
    if (!instancias.some(it => it.arte)) return;
    if (res.tipo === 'papel' && res.pecas[0].travesseiro) return;
    for (const o of objetos) {
        if (!o.pc) continue;
        const j = res.pecas.indexOf(o.pc), i = o.i == null ? -1 : o.i;
        const q = quadros.find(q => q.j === j && q.i === i); if (!q) continue;
        const its = instancias.filter(it => it.q === q && it.arte); if (!its.length) continue;
        const pts = q.pts, furos = res.tipo === 'madeira' ? o.pc.furos : (q.furos || []);
        const b = caixaPts(pts), W = Math.max(1, b.x1 - b.x0), H = Math.max(1, b.y1 - b.y0), k = Math.min(8, 2048 / Math.max(W, H));
        const cv = document.createElement('canvas'); cv.width = Math.ceil(W * k); cv.height = Math.ceil(H * k);
        const cx = cv.getContext('2d');
        for (const it of its) {
            const a = it.arte, L = m2(q.A, m2(rot2(it.el.rot), [it.k, 0, 0, it.k])), p = ap2(q.A, [it.el.x, it.el.y]), t = [q.c[0] + p[0], q.c[1] + p[1]];
            cx.setTransform(k * L[0], -k * L[2], k * L[1], -k * L[3], k * (t[0] - b.x0), k * (b.y1 - t[1]));
            if (a.raster) { cx.transform(1, 0, 0, -1, 0, 0); cx.drawImage(a.tinta, -a.w / 2, -a.h / 2, a.w, a.h); }
            else { cx.fillStyle = 'rgba(60,35,15,.92)'; cx.beginPath(); for (const pl of a.polys) { cx.moveTo(pl[0][0], pl[0][1]); for (let n = 1; n < pl.length; n++) cx.lineTo(pl[n][0], pl[n][1]); cx.closePath(); } cx.fill(a.regra); }
        }
        const tex = new THREE.CanvasTexture(cv);
        tex.colorSpace = THREE.SRGBColorSpace; tex.repeat.set(1 / W, 1 / H); tex.offset.set(-b.x0 / W, -b.y0 / H); tex.anisotropy = 4;
        const m = new THREE.Mesh(new THREE.ShapeGeometry(forma(pts, furos)), new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.9, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
        m.userData.grav = true;
        const e = res.tipo === 'madeira' ? res.p.e : 0;
        m.position.z = q.espelho ? -0.15 : e + 0.15;
        o.obj.add(m);
    }
}


montarPainel();
regenerar();
mostrarVista();
window.__laser = { est, get res() { return res; }, get lin() { return lin; }, get folha() { return folha; }, get quadros() { return quadros; }, get instancias() { return instancias; }, v2, EX, GR };
