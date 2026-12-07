// app.js - tela da aba Corte
import * as THREE from 'three';
import { OrbitControls } from '../letras/vendor/OrbitControls.js';
import { stlBinario, arquivo3MF, baixar } from '../letras/exportar.js';
import { lerMalha3MF } from '../letras/malha3mf.js';
import fabrica from './vendor/manifold.js';
import * as G from './nucleo.js';

const $ = s => document.querySelector(s);
const CORES_PECAS = ['#00ae42', '#3b8beb', '#f0a030', '#d9534f', '#9b59b6', '#1abc9c', '#e67e22', '#e84393', '#7f8c8d', '#c0b020'];
const CORES_CORTES = ['#f0a030', '#e84393', '#3b8beb', '#1abc9c', '#9b59b6', '#e67e22'];

const est = {
    original: null, lim: null, nomeArquivo: 'peca',
    cortes: [], pecas: [], avisos: [],
    vista: '3d', desenhando: -1, ocultas: new Set()
};

// ------------------------------------------------------------ cena 3D
const tela = $('#tela');
const render = new THREE.WebGLRenderer({ antialias: true });
render.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
tela.appendChild(render.domElement);
const cena = new THREE.Scene();
cena.background = new THREE.Color('#16171a');
cena.add(new THREE.HemisphereLight(0xffffff, 0x444450, 1.4));
const luz = new THREE.DirectionalLight(0xffffff, 1.6); luz.position.set(1, -1.5, 2); cena.add(luz);
const luz2 = new THREE.DirectionalLight(0xffffff, 0.5); luz2.position.set(-1, 1, 0.5); cena.add(luz2);
const camP = new THREE.PerspectiveCamera(40, 1, 0.5, 5000); camP.up.set(0, 0, 1);
const camO = new THREE.OrthographicCamera(-1, 1, 1, -1, -5000, 5000);
let cam = camP;
const ctrl = new OrbitControls(camP, render.domElement);
ctrl.enableDamping = true;
const grade = new THREE.GridHelper(256, 32, 0x2f6b45, 0x2a2c31); grade.rotation.x = Math.PI / 2; cena.add(grade);
const grupoModelo = new THREE.Group(); cena.add(grupoModelo);
const grupoCortes = new THREE.Group(); cena.add(grupoCortes);
const grupoPontos = new THREE.Group(); cena.add(grupoPontos);

function tamanho() {
    const w = tela.clientWidth, h = tela.clientHeight;
    if (!w || !h) return;
    render.setSize(w, h, false);
    camP.aspect = w / h; camP.updateProjectionMatrix();
    ajustarOrto();
}
new ResizeObserver(tamanho).observe(tela);

function laco() {
    requestAnimationFrame(laco);
    if (cam === camP) ctrl.update();
    render.render(cena, cam);
}
laco();

function centro() {
    if (!est.lim) return new THREE.Vector3(0, 0, 0);
    const l = est.lim;
    return new THREE.Vector3((l.min[0] + l.max[0]) / 2, (l.min[1] + l.max[1]) / 2, (l.min[2] + l.max[2]) / 2);
}
function raio() {
    if (!est.lim) return 60;
    const l = est.lim;
    return Math.hypot(l.max[0] - l.min[0], l.max[1] - l.min[1], l.max[2] - l.min[2]) / 2 || 50;
}
function enquadrar() {
    const c = centro(), r = raio();
    ctrl.target.copy(c);
    camP.position.set(c.x + r * 1.6, c.y - r * 2.2, c.z + r * 1.5);
    camP.near = r / 50; camP.far = r * 50; camP.updateProjectionMatrix();
    ajustarOrto();
}
function ajustarOrto() {
    if (est.vista === '3d') return;
    const v = G.VISTAS[est.vista], l = est.lim || { min: [-50, -50, 0], max: [50, 50, 50] };
    const w = tela.clientWidth || 1, h = tela.clientHeight || 1;
    const aw = (l.max[v.a] - l.min[v.a]) * 1.25 + 10, bh = (l.max[v.b] - l.min[v.b]) * 1.25 + 10;
    const esc = Math.max(aw / w, bh / h);
    const ca = (l.min[v.a] + l.max[v.a]) / 2, cb = (l.min[v.b] + l.max[v.b]) / 2;
    camO.left = -w * esc / 2; camO.right = w * esc / 2; camO.top = h * esc / 2; camO.bottom = -h * esc / 2;
    const c = centro(), r = raio() * 4;
    if (est.vista === 'frente') { camO.position.set(ca, c.y - r, cb); camO.up.set(0, 0, 1); }
    if (est.vista === 'lado') { camO.position.set(c.x + r, ca, cb); camO.up.set(0, 0, 1); }
    if (est.vista === 'topo') { camO.position.set(ca, cb, c.z + r); camO.up.set(0, 1, 0); }
    const alvo = camO.position.clone();
    alvo[['x', 'y', 'z'][v.d]] = c.getComponent(v.d);
    camO.lookAt(alvo);
    camO.updateProjectionMatrix();
}
function mudarVista(v) {
    est.vista = v;
    cam = v === '3d' ? camP : camO;
    ctrl.enabled = v === '3d';
    document.querySelectorAll('#vistas button').forEach(b => b.classList.toggle('ativo', b.dataset.vista === v));
    ajustarOrto();
}
document.querySelectorAll('#vistas button').forEach(b => b.onclick = () => {
    if (est.desenhando >= 0 && b.dataset.vista !== est.cortes[est.desenhando].vista) terminarDesenho();
    mudarVista(b.dataset.vista);
});

// ------------------------------------------------------------ malha -> three
function geometria(pos) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.computeVertexNormals();
    return g;
}
function limparGrupo(gr) {
    while (gr.children.length) {
        const o = gr.children.pop();
        o.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) x.material.dispose(); });
    }
}

// ------------------------------------------------------------ arquivo
async function abrirArquivo(f) {
    if (!f) return;
    estado('Lendo arquivo…');
    try {
        const buf = await f.arrayBuffer();
        let pos;
        if (/\.3mf$/i.test(f.name)) pos = await lerMalha3MF(buf);
        else pos = lerSTL(buf);
        if (!pos || !pos.length) throw new Error('arquivo sem triângulos');
        // coloca a peça em cima da mesa, centrada
        let mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
        for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], pos[i + k]); mx[k] = Math.max(mx[k], pos[i + k]); }
        const dx = -(mn[0] + mx[0]) / 2, dy = -(mn[1] + mx[1]) / 2, dz = -mn[2];
        for (let i = 0; i < pos.length; i += 3) { pos[i] += dx; pos[i + 1] += dy; pos[i + 2] += dz; }
        if (est.original) est.original.delete();
        est.original = G.manifoldDeTriangulos(pos);
        est.lim = G.limites(est.original);
        est.nomeArquivo = f.name.replace(/\.(stl|3mf)$/i, '') || 'peca';
        est.cortes = [];
        est.ocultas.clear();
        const l = est.lim;
        $('#info-peca').textContent = `${f.name} · ${(l.max[0] - l.min[0]).toFixed(1)} × ${(l.max[1] - l.min[1]).toFixed(1)} × ${(l.max[2] - l.min[2]).toFixed(1)} mm`;
        $('#vazio').hidden = true;
        enquadrar();
        adicionarCorte('reto');
    } catch (e) {
        console.error(e);
        estado('Erro');
        alertar('Não consegui abrir: ' + e.message);
    }
}
function lerSTL(buf) {
    const dv = new DataView(buf);
    if (buf.byteLength >= 84) {
        const n = dv.getUint32(80, true);
        if (84 + n * 50 === buf.byteLength) {
            const out = new Float32Array(n * 9);
            for (let i = 0, o = 84; i < n; i++, o += 50) for (let k = 0; k < 9; k++) out[i * 9 + k] = dv.getFloat32(o + 12 + k * 4, true);
            return out;
        }
    }
    const txt = new TextDecoder().decode(buf);
    const nums = [];
    const re = /vertex\s+([-+\d.eE]+)\s+([-+\d.eE]+)\s+([-+\d.eE]+)/g;
    let m; while ((m = re.exec(txt))) nums.push(+m[1], +m[2], +m[3]);
    return new Float32Array(nums);
}
$('#arquivo').onchange = e => abrirArquivo(e.target.files[0]);
$('#arquivo2').onchange = e => abrirArquivo(e.target.files[0]);
tela.addEventListener('dragover', e => e.preventDefault());
tela.addEventListener('drop', e => { e.preventDefault(); abrirArquivo(e.dataTransfer.files[0]); });

// ------------------------------------------------------------ cortes
function novoCorte(tipo) {
    const l = est.lim;
    if (tipo === 'desenho') return { tipo, vista: 'frente', pontos: [], suave: true, encaixe: { tipo: 'plug', forma: 'redondo', diametro: 5, profundidade: 6, folga: 0.2, quantidade: 0 } };
    // reto: primeiro corte deitado no meio; os seguintes em pé
    const eixo = est.cortes.filter(c => c.tipo === 'reto').length % 2 === 0 ? 'z' : 'x';
    const k = { x: 0, y: 1, z: 2 }[eixo];
    return {
        tipo, eixo, pos: +((l.min[k] + l.max[k]) / 2).toFixed(1), angulo: 0, formato: 'reto', altura: 6, passo: 12,
        encaixe: { tipo: 'plug', forma: 'redondo', diametro: 5, profundidade: 6, folga: 0.2, quantidade: 0 }
    };
}
function adicionarCorte(tipo) {
    if (!est.original) { alertar('Escolha primeiro o arquivo da peça.'); return; }
    est.cortes.push(novoCorte(tipo));
    montarPainel();
    if (tipo === 'desenho') comecarDesenho(est.cortes.length - 1);
    else agendar();
}
$('#add-reto').onclick = () => adicionarCorte('reto');
$('#add-desenho').onclick = () => adicionarCorte('desenho');

function opcoes(lista, valor, aoMudar) {
    const d = document.createElement('div'); d.className = 'opcoes';
    for (const [v, txt] of lista) {
        const b = document.createElement('button'); b.textContent = txt;
        if (v === valor) b.className = 'ativo';
        b.onclick = () => aoMudar(v);
        d.appendChild(b);
    }
    return d;
}
function deslizar(min, max, passo, valor, unid, aoMudar) {
    const d = document.createElement('div'); d.className = 'deslizar';
    const r = document.createElement('input'); r.type = 'range'; r.min = min; r.max = max; r.step = passo; r.value = valor;
    const n = document.createElement('input'); n.type = 'number'; n.step = passo; n.value = valor; n.inputMode = 'decimal';
    const u = document.createElement('small'); u.textContent = unid;
    r.oninput = () => { n.value = r.value; aoMudar(+r.value); };
    n.onchange = () => { const v = parseFloat(String(n.value).replace(',', '.')); if (Number.isFinite(v)) { r.value = v; aoMudar(v); } };
    d.append(r, n, u);
    return d;
}
function campo(rotulo, el) {
    const d = document.createElement('div'); d.className = 'campo';
    const l = document.createElement('label'); l.textContent = rotulo;
    d.append(l, el); return d;
}

function montarPainel() {
    const box = $('#cortes'); box.innerHTML = '';
    est.cortes.forEach((c, i) => {
        const card = document.createElement('div'); card.className = 'corte' + (c.desligado ? ' desligado' : '');
        const cab = document.createElement('div'); cab.className = 'corte-cab';
        cab.innerHTML = `<span class="cor" style="background:${CORES_CORTES[i % CORES_CORTES.length]}"></span><b>Corte ${i + 1} · ${c.tipo === 'reto' ? 'reto' : 'desenhado'}</b>`;
        const olho = document.createElement('button'); olho.className = 'icone'; olho.title = 'Ligar/desligar'; olho.textContent = c.desligado ? '○' : '●';
        olho.onclick = () => { c.desligado = !c.desligado; montarPainel(); agendar(); };
        const lixo = document.createElement('button'); lixo.className = 'icone'; lixo.title = 'Apagar corte'; lixo.textContent = '✕';
        lixo.onclick = () => { if (est.desenhando === i) terminarDesenho(true); est.cortes.splice(i, 1); montarPainel(); agendar(); };
        cab.append(olho, lixo); card.appendChild(cab);
        const muda = (k, v, refazer) => { c[k] = v; if (refazer) montarPainel(); agendar(); };
        if (c.tipo === 'reto') {
            card.appendChild(campo('Direção do corte', opcoes([['z', 'Deitado (altura)'], ['x', 'Em pé (largura)'], ['y', 'Em pé (fundo)']], c.eixo, v => {
                const k = { x: 0, y: 1, z: 2 }[v]; c.pos = +((est.lim.min[k] + est.lim.max[k]) / 2).toFixed(1); muda('eixo', v, true);
                if (est.vista !== '3d') mudarVista(G.vistaDoCorte(c));
            })));
            const k = { x: 0, y: 1, z: 2 }[c.eixo];
            card.appendChild(campo('Posição', deslizar(+est.lim.min[k].toFixed(1), +est.lim.max[k].toFixed(1), 0.1, c.pos, 'mm', v => muda('pos', v))));
            card.appendChild(campo('Inclinação', deslizar(-75, 75, 1, c.angulo, '°', v => muda('angulo', v))));
            card.appendChild(campo('Formato do corte', opcoes([['reto', 'Reto'], ['zigue', 'Zigue-zague'], ['ondas', 'Ondas'], ['dentes', 'Dentes']], c.formato, v => muda('formato', v, true))));
            if (c.formato !== 'reto') {
                card.appendChild(campo('Altura do desenho', deslizar(1, 30, 0.5, c.altura, 'mm', v => muda('altura', v))));
                card.appendChild(campo('Tamanho de cada dente/onda', deslizar(3, 60, 0.5, c.passo, 'mm', v => muda('passo', v))));
            }
            camposEncaixe(card, c, c.formato === 'reto');
        } else {
            card.appendChild(campo('Desenhar olhando de', opcoes([['frente', 'Frente'], ['lado', 'Lado'], ['topo', 'Cima']], c.vista, v => {
                c.vista = v; c.pontos = []; montarPainel(); comecarDesenho(i);
            })));
            const linha = document.createElement('div'); linha.className = 'linha-botoes';
            const bd = document.createElement('button'); bd.className = 'btn btn-peq ' + (est.desenhando === i ? 'btn-verde' : 'btn-contorno');
            bd.textContent = est.desenhando === i ? 'Desenhando… (toque na peça)' : (c.pontos.length ? 'Redesenhar' : 'Desenhar');
            bd.onclick = () => { if (est.desenhando === i) terminarDesenho(); else { c.pontos = []; comecarDesenho(i); } };
            const bl = document.createElement('button'); bl.className = 'btn btn-peq btn-contorno'; bl.textContent = 'Limpar';
            bl.onclick = () => { c.pontos = []; desenharPreviaCortes(); agendar(); };
            linha.append(bd, bl); card.appendChild(linha);
            card.appendChild(campo('Linha', opcoes([[true, 'Curva suave'], [false, 'Retas (cantos)']], c.suave, v => muda('suave', v, true))));
            const n = document.createElement('div'); n.className = 'nota';
            n.textContent = 'Marque pontos de um lado ao outro da peça, seguindo o contorno ou o detalhe que quiser. O corte atravessa a peça inteira nessa direção.';
            card.appendChild(n);
            if (!c.encaixe) c.encaixe = { tipo: 'plug', diametro: 5, profundidade: 6, folga: 0.2, quantidade: 0 };
            camposEncaixe(card, c, false);
        }
        box.appendChild(card);
    });
    desenharPreviaCortes();
}

const FORMAS = [['redondo', 'Redondo'], ['quadrado', 'Quadrado'], ['sextavado', 'Sextavado'], ['triangulo', 'Triângulo'], ['estrela', 'Estrela'], ['cruz', 'Cruz'], ['d', 'Com lado reto (D)'], ['conico', 'Cônico'], ['personalizado', 'Criar o meu']];

// desenho do formato (mesma conta do núcleo, só para mostrar)
function svgForma(forma, e) {
    const r = 1, P = [];
    const poli = (n, raio, giro = 0) => { for (let i = 0; i < n; i++) { const a = giro + i * 2 * Math.PI / n; P.push([raio * Math.cos(a), raio * Math.sin(a)]); } };
    const estrela = (n, raio, interno) => { for (let i = 0; i < n * 2; i++) { const a = Math.PI / 2 + i * Math.PI / n; const rr = i % 2 ? raio * interno : raio; P.push([rr * Math.cos(a), rr * Math.sin(a)]); } };
    let extra = '';
    switch (forma) {
        case 'quadrado': poli(4, r * Math.SQRT2, Math.PI / 4); break;
        case 'sextavado': poli(6, r / Math.cos(Math.PI / 6)); break;
        case 'triangulo': poli(3, r * 1.25, Math.PI / 2); break;
        case 'estrela': estrela(5, r * 1.25, 0.5); break;
        case 'cruz': P.push([-1.1, -.45], [-.45, -.45], [-.45, -1.1], [.45, -1.1], [.45, -.45], [1.1, -.45], [1.1, .45], [.45, .45], [.45, 1.1], [-.45, 1.1], [-.45, .45], [-1.1, .45]); break;
        case 'd': for (let i = 0; i <= 24; i++) { const a = Math.asin(-0.4) + i / 24 * (Math.PI - 2 * Math.asin(-0.4)); P.push([Math.cos(a), Math.sin(a)]); } break;
        case 'personalizado': { const n = Math.max(3, Math.min(12, Math.round(e.lados || 6))); if (e.pontas) estrela(n, 1.2, (e.miolo || 55) / 100); else poli(n, 1 / Math.cos(Math.PI / n), Math.PI / 2); break; }
        case 'conico': extra = '<circle cx="0" cy="0" r="0.7" fill="none" stroke="#1b1c1f" stroke-width="0.08" stroke-dasharray="0.12 0.1"/>'; // falls through
        default: for (let i = 0; i < 32; i++) { const a = i / 32 * 2 * Math.PI; P.push([Math.cos(a), Math.sin(a)]); }
    }
    const d = P.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(3) + ' ' + (-q[1]).toFixed(3)).join(' ') + 'Z';
    return `<svg viewBox="-1.4 -1.4 2.8 2.8" width="22" height="22" style="vertical-align:middle"><path d="${d}" fill="currentColor"/>${extra}</svg>`;
}

function camposEncaixe(card, c, liso) {
    const e = c.encaixe;
    if (e.tipo === 'quadrado') { e.tipo = 'plug'; e.forma = 'quadrado'; }
    if (!e.forma) e.forma = 'redondo';
    if (!liso && e.tipo === 'andorinha') e.tipo = 'plug';
    const mudaE = (k2, v, refazer) => { e[k2] = v; if (refazer) montarPainel(); agendar(); };
    const tipos = [['nenhum', 'Nenhum'], ['plug', 'Plug (preso numa peça)'], ['pino', 'Pino solto']];
    if (liso) tipos.push(['andorinha', 'Rabo de andorinha']);
    card.appendChild(campo('Tipo de conector', opcoes(tipos, e.tipo, v => {
        if (v === 'andorinha' && e.diametro < 6) e.diametro = 8;
        mudaE('tipo', v, true);
    })));
    if (e.tipo === 'nenhum') return;
    if (e.tipo !== 'andorinha') {
        const box = opcoes(FORMAS, e.forma, v => mudaE('forma', v, true));
        [...box.children].forEach((b, i) => { b.innerHTML = svgForma(FORMAS[i][0], e) + ' ' + FORMAS[i][1]; });
        card.appendChild(campo('Formato do conector', box));
        if (e.forma === 'personalizado') {
            card.appendChild(campo('Número de lados / pontas', deslizar(3, 12, 1, e.lados || 6, '', v => mudaE('lados', v, true))));
            card.appendChild(campo('Estilo', opcoes([[false, 'Polígono'], [true, 'Estrela (com pontas)']], !!e.pontas, v => mudaE('pontas', v, true))));
            if (e.pontas) card.appendChild(campo('Grossura do miolo da estrela', deslizar(25, 90, 1, e.miolo || 55, '%', v => mudaE('miolo', v, true))));
        }
    }
    card.appendChild(campo(e.tipo === 'andorinha' ? 'Largura do encaixe' : 'Tamanho (largura)', deslizar(2, 20, 0.5, e.diametro, 'mm', v => mudaE('diametro', v))));
    card.appendChild(campo('Profundidade', deslizar(2, 20, 0.5, e.profundidade, 'mm', v => mudaE('profundidade', v))));
    card.appendChild(campo('Folga (para encaixar sem forçar)', deslizar(0, 0.6, 0.05, e.folga, 'mm', v => mudaE('folga', v))));
    if (e.tipo !== 'andorinha') card.appendChild(campo('Quantidade', opcoes([[0, 'Automático'], [1, '1'], [2, '2'], [3, '3'], [4, '4']], e.quantidade, v => mudaE('quantidade', v, true))));
    const n = document.createElement('div'); n.className = 'nota';
    n.textContent = { plug: 'O conector sai de uma peça e entra no furo da outra.', pino: 'Furo nas duas peças + conectores separados para imprimir.', andorinha: 'Trilho em forma de rabo de andorinha: uma peça desliza na outra e trava.' }[e.tipo];
    if (e.tipo !== 'andorinha' && e.forma !== 'redondo' && e.forma !== 'conico') n.textContent += ' Formato não redondo não deixa a peça girar.';
    if (!liso) n.textContent += ' (Rabo de andorinha só aparece no corte reto liso.)';
    card.appendChild(n);
}

// ------------------------------------------------------------ desenho à mão
function comecarDesenho(i) {
    est.desenhando = i;
    mudarVista(est.cortes[i].vista);
    $('#desenho-barra').hidden = false;
    $('#separar-caixa').hidden = true;
    montarPainel();
}
function terminarDesenho(semRefazer) {
    est.desenhando = -1;
    $('#desenho-barra').hidden = true;
    $('#separar-caixa').hidden = !est.pecas.length;
    if (!semRefazer) { montarPainel(); agendar(); }
}
$('#d-pronto').onclick = () => terminarDesenho();
$('#d-desfazer').onclick = () => { const c = est.cortes[est.desenhando]; if (c) { c.pontos.pop(); desenharPreviaCortes(); } };

let toque = null;
render.domElement.addEventListener('pointerdown', e => { toque = { x: e.clientX, y: e.clientY }; });
render.domElement.addEventListener('pointerup', e => {
    if (!toque || est.desenhando < 0 || est.vista === '3d') return;
    if (Math.hypot(e.clientX - toque.x, e.clientY - toque.y) > 8) return;
    const c = est.cortes[est.desenhando];
    const r = render.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector3(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1, 0);
    ndc.unproject(camO);
    const v = G.VISTAS[c.vista];
    c.pontos.push([+ndc.getComponent(v.a).toFixed(2), +ndc.getComponent(v.b).toFixed(2)]);
    desenharPreviaCortes();
    if (c.pontos.length >= 2) agendar(900);
});

// ------------------------------------------------------------ prévia dos cortes
function desenharPreviaCortes() {
    limparGrupo(grupoCortes); limparGrupo(grupoPontos);
    if (!est.lim) return;
    const l = est.lim;
    est.cortes.forEach((c, i) => {
        if (c.desligado) return;
        const cor = new THREE.Color(CORES_CORTES[i % CORES_CORTES.length]);
        const v = G.VISTAS[G.vistaDoCorte(c)];
        if (c.tipo === 'desenho') {
            for (const p of c.pontos) {
                const s = new THREE.Mesh(new THREE.SphereGeometry(raio() / 45 + 0.4, 12, 8), new THREE.MeshBasicMaterial({ color: cor, depthTest: false }));
                const pos = [0, 0, 0]; pos[v.a] = p[0]; pos[v.b] = p[1]; pos[v.d] = l.max[v.d] + 2;
                s.position.set(...pos); s.renderOrder = 10; grupoPontos.add(s);
            }
        }
        const linha = G.linhaDoCorte(c, l);
        if (!linha) return;
        // recorta a linha na região da peça (com folga) só para a prévia
        const m = 6;
        const pts = linha.pontos.filter(p => p[0] > l.min[v.a] - m && p[0] < l.max[v.a] + m && p[1] > l.min[v.b] - m && p[1] < l.max[v.b] + m);
        if (pts.length < 2) return;
        const d0 = l.min[v.d] - 3, d1 = l.max[v.d] + 3;
        const vert = [], lin = [];
        const P = (p, d) => { const o = [0, 0, 0]; o[v.a] = p[0]; o[v.b] = p[1]; o[v.d] = d; return o; };
        for (let k = 0; k < pts.length - 1; k++) {
            const a0 = P(pts[k], d0), a1 = P(pts[k], d1), b0 = P(pts[k + 1], d0), b1 = P(pts[k + 1], d1);
            vert.push(...a0, ...b0, ...b1, ...a0, ...b1, ...a1);
        }
        for (const p of pts) lin.push(...P(p, d1));
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vert, 3));
        const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }));
        grupoCortes.add(mesh);
        const gl = new THREE.BufferGeometry(); gl.setAttribute('position', new THREE.Float32BufferAttribute(lin, 3));
        const ln = new THREE.Line(gl, new THREE.LineBasicMaterial({ color: cor, depthTest: false }));
        ln.renderOrder = 9; grupoCortes.add(ln);
    });
}

// ------------------------------------------------------------ cortar
let timer = 0;
function agendar(ms = 350) {
    desenharPreviaCortes();
    clearTimeout(timer);
    timer = setTimeout(cortar, ms);
    estado('Cortando…');
}
function cortar() {
    if (!est.original) return;
    for (const p of est.pecas) p.m.delete();
    est.pecas = [];
    const ativos = est.cortes.filter(c => !c.desligado && (c.tipo === 'reto' || (c.pontos && c.pontos.length >= 2)));
    try {
        const r = G.aplicarCortes(est.original, ativos);
        est.pecas = r.pecas; est.avisos = r.avisos;
    } catch (e) {
        console.error(e);
        est.avisos = ['Não consegui cortar: ' + e.message];
    }
    mostrarPecas();
}
function mostrarPecas() {
    limparGrupo(grupoModelo);
    const lista = $('#lista-pecas');
    $('#avisos').innerHTML = est.avisos.map(a => `<div>⚠ ${a}</div>`).join('');
    if (!est.pecas.length) { lista.textContent = 'Adicione um corte.'; $('#btn-3mf').disabled = true; estado('Pronto'); return; }
    const c0 = centro();
    est.pecas.forEach((p, i) => {
        const pos = G.trianguloDeManifold(p.m);
        p.pos = pos;
        const cor = p.pino ? '#d9d9d9' : CORES_PECAS[i % CORES_PECAS.length];
        p.cor = cor;
        const mesh = new THREE.Mesh(geometria(pos), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.6, metalness: 0.05 }));
        const b = G.limites(p.m);
        p.tam = [0, 1, 2].map(k => b.max[k] - b.min[k]);
        const cc = new THREE.Vector3((b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2, (b.min[2] + b.max[2]) / 2);
        mesh.userData.dir = cc.sub(c0);
        if (p.pino) mesh.userData.dir.set(0, 0, 0).add(new THREE.Vector3(0, -raio() * 0.6, 0));
        mesh.visible = !est.ocultas.has(p.nome);
        p.mesh = mesh;
        grupoModelo.add(mesh);
    });
    aplicarSeparar();
    $('#separar-caixa').hidden = est.desenhando >= 0 || est.pecas.length < 2;
    lista.innerHTML = '';
    est.pecas.forEach(p => {
        const d = document.createElement('div'); d.className = 'peca';
        d.innerHTML = `<span class="cor" style="background:${p.cor}"></span><div class="nome">${p.nome}<small>${p.tam.map(x => x.toFixed(1)).join(' × ')} mm</small></div>`;
        const olho = document.createElement('button'); olho.className = 'icone'; olho.textContent = est.ocultas.has(p.nome) ? '○' : '●'; olho.title = 'Mostrar/esconder';
        olho.onclick = () => { if (est.ocultas.has(p.nome)) est.ocultas.delete(p.nome); else est.ocultas.add(p.nome); p.mesh.visible = !est.ocultas.has(p.nome); olho.textContent = p.mesh.visible ? '●' : '○'; };
        const stl = document.createElement('button'); stl.className = 'btn btn-peq btn-contorno'; stl.textContent = 'STL';
        stl.onclick = () => baixar(stlBinario([{ nome: p.nome, posicoes: p.pos }]), `${est.nomeArquivo} - ${p.nome}.stl`);
        d.append(olho, stl); lista.appendChild(d);
    });
    $('#btn-3mf').disabled = false;
    estado(est.pecas.length + (est.pecas.length === 1 ? ' peça' : ' peças'));
}
function aplicarSeparar() {
    const k = +$('#separar').value;
    for (const p of est.pecas) if (p.mesh) p.mesh.position.copy(p.mesh.userData.dir).multiplyScalar(k * 0.8);
}
$('#separar').oninput = aplicarSeparar;

$('#btn-3mf').onclick = () => {
    if (!est.pecas.length) return;
    // cada peça vira um objeto separado no Bambu Studio, já um pouco afastadas
    const objetos = est.pecas.map(p => {
        const off = p.mesh ? p.mesh.userData.dir.clone().multiplyScalar(0.5) : new THREE.Vector3();
        const v = new Float32Array(p.pos);
        for (let i = 0; i < v.length; i += 3) { v[i] += off.x; v[i + 1] += off.y; }
        return { nome: p.nome, partes: [{ nome: p.nome, posicoes: v }] };
    });
    baixar(arquivo3MF(objetos), `${est.nomeArquivo} - cortado.3mf`);
};

// ------------------------------------------------------------ util
function estado(t) { $('#estado').textContent = t; }
function alertar(t) { const d = $('#erro'); d.hidden = false; d.textContent = t; setTimeout(() => { d.hidden = true; }, 7000); }

// ------------------------------------------------------------ início
(async () => {
    try {
        await G.iniciarGeometria(fabrica, { locateFile: () => new URL('./vendor/manifold.wasm', import.meta.url).href });
        estado('Escolha um arquivo');
        tamanho(); enquadrar();
        // teste rápido pelo endereço: ?exemplo
        if (/exemplo/.test(location.search)) carregarExemplo();
    } catch (e) {
        console.error(e); estado('Erro'); alertar('Não consegui iniciar: ' + e.message);
    }
})();

function carregarExemplo() {
    const W = G.__W ? G.__W() : null; void W;
    // cubo com cilindro, gerado na hora
    const pos = exemploPeca();
    const blob = new Blob([stlBinario([{ nome: 'exemplo', posicoes: pos }])]);
    abrirArquivo(new File([blob], 'exemplo.stl'));
}
function exemploPeca() {
    // caixa 60x40x30 com uma cúpula
    const g = new THREE.BoxGeometry(60, 40, 30).toNonIndexed();
    g.translate(0, 0, 15);
    return new Float32Array(g.attributes.position.array);
}
