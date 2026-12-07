// app.js - tela da aba Luminária
import * as THREE from 'three';
import { OrbitControls } from '../letras/vendor/OrbitControls.js';
import { stlBinario, arquivo3MF, baixar } from '../letras/exportar.js';
import fabrica from '../corte/vendor/manifold.js';
import * as L from './geometria.js';

const $ = s => document.querySelector(s);
const PADRAO = {
    modelo: 'mesa', luz: 'led', fixacao: 'anel', furoAnel: 40.5, ledDiam: 59, ledAlt: 18,
    altura: 140, diamBase: 120, diamTopo: 80, bojo: 10, parede: 1.6,
    padrao: 'ondas', quantidade: 14, relevo: 4, torcao: 60, topo: 'aberto',
    alturaBase: 28, abaBase: 3, folga: 0.3
};
const MODELOS = {
    'Abajur torcido': { padrao: 'ondas', quantidade: 14, relevo: 4, torcao: 90, diamBase: 120, diamTopo: 80, bojo: 10, altura: 140 },
    'Globo': { padrao: 'gomos', quantidade: 10, relevo: 5, torcao: 0, diamBase: 110, diamTopo: 70, bojo: 35, altura: 150 },
    'Cone facetado': { padrao: 'facetado', quantidade: 8, torcao: 45, diamBase: 140, diamTopo: 60, bojo: 0, altura: 150 },
    'Ripado reto': { padrao: 'ripado', quantidade: 36, relevo: 2, torcao: 0, diamBase: 110, diamTopo: 110, bojo: 0, altura: 150 }
};
let p = { ...PADRAO };
try { const s = JSON.parse(localStorage.getItem('luminaria') || 'null'); if (s) p = { ...PADRAO, ...s }; } catch (e) { }

// ------------------------------------------------------------ cena
const tela = $('#tela');
const render = new THREE.WebGLRenderer({ antialias: true });
render.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
tela.appendChild(render.domElement);
const cena = new THREE.Scene(); cena.background = new THREE.Color('#16171a');
const hemi = new THREE.HemisphereLight(0xffffff, 0x444450, 1.2); cena.add(hemi);
const sol = new THREE.DirectionalLight(0xffffff, 1.2); sol.position.set(1, -1.5, 2); cena.add(sol);
const lampada = new THREE.PointLight(0xffc070, 0, 0, 1.2); cena.add(lampada);
const cam = new THREE.PerspectiveCamera(40, 1, 1, 5000); cam.up.set(0, 0, 1); cam.position.set(260, -380, 260);
const ctrl = new OrbitControls(cam, render.domElement); ctrl.enableDamping = true; ctrl.target.set(0, 0, 90);
const grade = new THREE.GridHelper(256, 32, 0x2f6b45, 0x2a2c31); grade.rotation.x = Math.PI / 2; cena.add(grade);
const grupo = new THREE.Group(); cena.add(grupo);
let acesa = true;
function tamanho() { const w = tela.clientWidth, h = tela.clientHeight; if (!w || !h) return; render.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
new ResizeObserver(tamanho).observe(tela);
(function laco() { requestAnimationFrame(laco); ctrl.update(); render.render(cena, cam); })();

// ------------------------------------------------------------ painel
function opcoes(lista, valor, aoMudar) {
    const d = document.createElement('div'); d.className = 'opcoes';
    for (const [v, t] of lista) { const b = document.createElement('button'); b.textContent = t; if (v === valor) b.className = 'ativo'; b.onclick = () => aoMudar(v); d.appendChild(b); }
    return d;
}
function deslizar(min, max, passo, valor, unid, aoMudar) {
    const d = document.createElement('div'); d.className = 'deslizar';
    const r = document.createElement('input'); r.type = 'range'; r.min = min; r.max = max; r.step = passo; r.value = valor;
    const n = document.createElement('input'); n.type = 'number'; n.step = passo; n.value = valor; n.inputMode = 'decimal';
    const u = document.createElement('small'); u.textContent = unid;
    r.oninput = () => { n.value = r.value; aoMudar(+r.value); };
    n.onchange = () => { const v = parseFloat(String(n.value).replace(',', '.')); if (Number.isFinite(v)) { r.value = v; aoMudar(v); } };
    d.append(r, n, u); return d;
}
function campo(rotulo, el, nota) {
    const d = document.createElement('div'); d.className = 'campo';
    const l = document.createElement('label'); l.textContent = rotulo; d.append(l, el);
    if (nota) { const n = document.createElement('div'); n.className = 'nota'; n.textContent = nota; d.appendChild(n); }
    return d;
}
function grupoBox(titulo) { const g = document.createElement('div'); g.className = 'grupo'; g.innerHTML = `<div class="grupo-titulo">${titulo}</div>`; $('#painel').appendChild(g); return g; }

function montar() {
    const painel = $('#painel'); painel.innerHTML = '';
    const muda = (k, refazer) => v => { p[k] = v; if (refazer) montar(); agendar(); };
    const g0 = grupoBox('Tipo');
    g0.appendChild(campo('Luminária', opcoes([['mesa', 'De mesa (abajur)'], ['pendente', 'Pendente (teto)']], p.modelo, muda('modelo', true))));
    g0.appendChild(campo('Luz', opcoes([['led', 'Kit LED Bambu'], ['e27', 'Soquete E27'], ['e14', 'Soquete E14']], p.luz, v => {
        p.luz = v; if (v !== 'led') p.furoAnel = L.LUZES[v].furoAnel;
        if (v !== 'led' && p.diamBase < 140) { p.diamBase = 150; p.altura = Math.max(p.altura, 190); }
        montar(); agendar();
    })));
    if (p.luz === 'led') {
        g0.appendChild(campo('Diâmetro do disco de LED', deslizar(40, 80, 0.1, p.ledDiam, 'mm', muda('ledDiam')), 'O Lamp Kit-001 tem 59 mm. Confira com uma régua.'));
        g0.appendChild(campo('Altura do disco de LED', deslizar(5, 25, 0.1, p.ledAlt, 'mm', muda('ledAlt')), 'A Bambu informa 18 mm; meça o seu para o encaixe ficar justo.'));
    } else {
        g0.appendChild(campo('Como o soquete prende', opcoes([['anel', 'Pelo anel de rosca do soquete'], ['niple', 'Pelo niple (tubinho M10)']], p.fixacao, muda('fixacao', true))));
        if (p.fixacao === 'anel') g0.appendChild(campo('Furo para o anel', deslizar(20, 60, 0.1, p.furoAnel, 'mm', muda('furoAnel')), 'Meça a rosca de fora do seu soquete e some uns 0,5 mm.'));
        else g0.appendChild(campo('Furo do niple', document.createTextNode('10,5 mm (niple M10 padrão)')));
    }
    const gm = grupoBox('Modelos prontos');
    const lm = document.createElement('div'); lm.className = 'opcoes';
    for (const [nome, vals] of Object.entries(MODELOS)) { const b = document.createElement('button'); b.textContent = nome; b.onclick = () => { Object.assign(p, vals); montar(); agendar(); }; lm.appendChild(b); }
    gm.appendChild(lm);
    const g1 = grupoBox('Cúpula');
    g1.appendChild(campo('Altura', deslizar(60, 250, 1, p.altura, 'mm', muda('altura'))));
    g1.appendChild(campo('Diâmetro embaixo', deslizar(60, 250, 1, p.diamBase, 'mm', muda('diamBase'))));
    g1.appendChild(campo('Diâmetro em cima', deslizar(20, 250, 1, p.diamTopo, 'mm', muda('diamTopo'))));
    g1.appendChild(campo('Barriga', deslizar(-40, 60, 1, p.bojo, 'mm', muda('bojo')), 'Positivo deixa estufado (globo); negativo afina no meio.'));
    g1.appendChild(campo('Espessura da parede', deslizar(0.8, 4, 0.1, p.parede, 'mm', muda('parede')), 'Parede fina deixa passar mais luz (1,2 a 1,6 mm fica bonito).'));
    if (p.modelo === 'mesa') g1.appendChild(campo('Topo', opcoes([['aberto', 'Aberto'], ['fechado', 'Fechado']], p.topo, muda('topo', true))));
    const g2 = grupoBox('Desenho da parede');
    g2.appendChild(campo('Padrão', opcoes([['liso', 'Liso'], ['ondas', 'Ondas'], ['ripado', 'Ripado'], ['gomos', 'Gomos'], ['facetado', 'Facetado']], p.padrao, muda('padrao', true))));
    if (p.padrao !== 'liso') {
        g2.appendChild(campo(p.padrao === 'facetado' ? 'Número de lados' : 'Quantidade', deslizar(3, 60, 1, p.quantidade, '', muda('quantidade'))));
        if (p.padrao !== 'facetado') g2.appendChild(campo('Relevo', deslizar(0.5, 15, 0.5, p.relevo, 'mm', muda('relevo'))));
        g2.appendChild(campo('Torção', deslizar(-360, 360, 5, p.torcao, '°', muda('torcao'))));
    }
    if (p.modelo === 'mesa') {
        const g3 = grupoBox('Base');
        const minimo = p.luz === 'led' ? Math.ceil(p.ledAlt + 6) : 10;
        g3.appendChild(campo('Altura da base', deslizar(minimo, 80, 1, Math.max(minimo, p.alturaBase), 'mm', muda('alturaBase'))));
        g3.appendChild(campo('Aba da base (mais larga que a cúpula)', deslizar(0, 30, 0.5, p.abaBase, 'mm', muda('abaBase'))));
        g3.appendChild(campo('Folga do encaixe da cúpula', deslizar(0, 0.8, 0.05, p.folga, 'mm', muda('folga'))));
    }
    const g4 = grupoBox('Peças');
    g4.innerHTML += '<div id="avisos" class="avisos"></div><div id="lista" class="info"></div><div class="nota">No Bambu Studio, as peças já vêm deitadas do jeito certo para imprimir. Dica: imprima a cúpula com 2 paredes e 0% de preenchimento para a luz passar bonita.</div>';
    mostrarLista();
}

// ------------------------------------------------------------ gerar
let pecas = [], timer = 0;
function agendar() { clearTimeout(timer); timer = setTimeout(gerar, 250); $('#estado').textContent = 'Gerando…'; try { localStorage.setItem('luminaria', JSON.stringify(p)); } catch (e) { } }
function gerar() {
    for (const q of pecas) q.m.delete();
    let r;
    try { r = L.gerar({ ...p, alturaBase: p.modelo === 'mesa' && p.luz === 'led' ? Math.max(p.alturaBase, p.ledAlt + 6) : p.alturaBase }); }
    catch (e) { console.error(e); $('#estado').textContent = 'Erro'; pecas = []; return; }
    pecas = r.pecas; avisos = r.avisos;
    while (grupo.children.length) { const o = grupo.children.pop(); o.geometry.dispose(); o.material.dispose(); }
    let zMax = 0;
    for (const q of pecas) {
        q.pos = L.triangulos(q.m);
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(q.pos, 3)); g.computeVertexNormals();
        const cupula = q.nome === 'Cúpula';
        const mat = new THREE.MeshStandardMaterial({ color: cupula ? '#f3efe6' : '#2b2d32', roughness: 0.7, side: THREE.DoubleSide, emissive: cupula ? '#ffb347' : '#000', emissiveIntensity: 0 });
        const mesh = new THREE.Mesh(g, mat); mesh.userData.nome = q.nome; grupo.add(mesh);
        g.computeBoundingBox(); zMax = Math.max(zMax, g.boundingBox.max.z);
    }
    // luz da lâmpada: kit LED fica na base, soquete fica em pé no meio
    const hb = p.modelo === 'mesa' ? p.alturaBase : 0;
    lampada.position.set(0, 0, p.modelo === 'pendente' ? zMax - 40 : hb + (p.luz === 'led' ? 10 : 90));
    acender();
    aplicarSeparar();
    ctrl.target.set(0, 0, zMax / 2);
    mostrarLista();
    $('#btn-3mf').disabled = !pecas.length;
    $('#estado').textContent = pecas.length + (pecas.length === 1 ? ' peça' : ' peças');
}
let avisos = [];
function mostrarLista() {
    const lista = $('#lista'); if (!lista) return;
    $('#avisos').innerHTML = avisos.map(a => `<div>⚠ ${a}</div>`).join('');
    lista.innerHTML = '';
    for (const q of pecas) {
        const d = document.createElement('div'); d.className = 'peca';
        const b = q.m.boundingBox(); const t = [0, 1, 2].map(k => (b.max[k] - b.min[k]).toFixed(0)).join(' × ');
        d.innerHTML = `<span class="cor" style="background:${q.nome === 'Cúpula' ? '#f3efe6' : '#555'}"></span><div class="nome">${q.nome}<small>${t} mm · ~${Math.round(q.m.volume() * 1.24 / 1000)} g</small></div>`;
        const s = document.createElement('button'); s.className = 'btn btn-peq btn-contorno'; s.textContent = 'STL';
        s.onclick = () => baixar(stlBinario([{ nome: q.nome, posicoes: paraImprimir(q) }]), `luminaria - ${q.nome}.stl`);
        d.appendChild(s); lista.appendChild(d);
    }
}
// deita a peça do jeito de imprimir (pendente: topo na mesa) e encosta em z=0
function paraImprimir(q) {
    const v = new Float32Array(q.pos);
    const virar = q.virar;
    let zmin = Infinity, zmax = -Infinity;
    for (let i = 2; i < v.length; i += 3) { zmin = Math.min(zmin, v[i]); zmax = Math.max(zmax, v[i]); }
    for (let i = 0; i < v.length; i += 9) {
        for (let k = 0; k < 9; k += 3) { if (virar) { v[i + k + 1] = -v[i + k + 1]; v[i + k + 2] = zmax - v[i + k + 2]; } else v[i + k + 2] -= zmin; }
    }
    return v;
}
function acender() {
    lampada.intensity = acesa ? 60000 : 0;
    hemi.intensity = acesa ? 0.5 : 1.2; sol.intensity = acesa ? 0.5 : 1.2;
    grupo.children.forEach(m => { if (m.userData.nome === 'Cúpula') m.material.emissiveIntensity = acesa ? 0.35 : 0; });
    $('#acender').classList.toggle('ativo', acesa);
}
$('#acender').onclick = () => { acesa = !acesa; acender(); };
function aplicarSeparar() {
    const k = +$('#separar').value;
    grupo.children.forEach(m => { m.position.z = m.userData.nome === 'Cúpula' && p.modelo === 'mesa' ? k * 80 : 0; });
}
$('#separar').oninput = aplicarSeparar;
$('#btn-3mf').onclick = () => {
    let x = 0; const objs = [];
    for (const q of pecas) {
        const v = paraImprimir(q);
        const b = q.m.boundingBox(), larg = b.max[0] - b.min[0];
        for (let i = 0; i < v.length; i += 3) v[i] += x;
        x += larg + 10;
        objs.push({ nome: q.nome, partes: [{ nome: q.nome, posicoes: v }] });
    }
    baixar(arquivo3MF(objs), 'luminaria.3mf');
};

(async () => {
    try {
        await L.iniciar(fabrica, { locateFile: () => new URL('../corte/vendor/manifold.wasm', import.meta.url).href });
        tamanho(); montar(); gerar();
    } catch (e) { console.error(e); $('#estado').textContent = 'Erro'; const d = $('#erro'); d.hidden = false; d.textContent = 'Não consegui iniciar: ' + e.message; }
})();
