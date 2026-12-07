// app.js - interface do Gerador de Letra com Nome
import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { STLLoader } from './vendor/STLLoader.js';
import { SVGLoader } from './vendor/SVGLoader.js';
import { lerFonte, fontesDoZip } from './fontes.js';
import * as G from './geometria.js';
import { stlBinario, arquivo3MF, baixar } from './exportar.js';
import { extrudar } from './malha.js';
import { lerMalha3MF } from './malha3mf.js';

// =====================================================================
//  Parâmetros
// =====================================================================
const PADRAO = {
    letra: 'A', tamanhoLetra: 100, modo: 'encaixe', borda: 4, arredondar: 0,
    nome: 'Amanda', larguraNome: 120, nomeX: 0, nomeY: -4, giroNome: 0, esticarNome: 1, espacamento: 1,
    unirNome: true, forcaUniao: 50, recortarNome: false, nomeSobreBorda: 1.2,
    fonteLetra: 'Archivo Black', estiloLetra: '', fonteNome: 'Damion', estiloNome: '',
    engrossar: 0.4, alturaLetra: 6, grossuraLetra: 0, alturaNome: 4, espRelevoNome: 4, espessuraFundo: 1.6, fundoAcompanha: false, larguraPonte: 3,
    fundo: 'vazado', padrao: 'colmeia', furo: 6, parede: 1.2, giroPadrao: 0, margemFundo: 1.5,
    desenhoLargura: 100, desenhoX: 0, desenhoY: 0, desenhoGiro: 0,
    pecasEncaixe: true, folga: 0.2, profEncaixe: 2, verEncaixado: true,
    base: false, formatoBase: 'arredondada', larguraBase: 120, profBase: 40, alturaBase: 12,
    cores: { letra: '#eeeeee', nome: '#00ae42', fundo: '#78c6e8', enfeites: '#f5c400', base: '#6b7280' },
};
const CHAVE_SALVA = 'letraComNome.v2';   // v2: padrão novo (Encaixe + Amarillo); da v1 só as cores
let P = carregarSalvo();
function carregarSalvo() {
    try {
        let s = JSON.parse(localStorage.getItem(CHAVE_SALVA) || 'null');
        if (!s) { const v1 = JSON.parse(localStorage.getItem('letraComNome.v1') || '{}'); s = v1.cores ? { cores: v1.cores } : {}; }
        return { ...structuredClone(PADRAO), ...s, cores: { ...PADRAO.cores, ...(s.cores || {}) } };
    } catch { return structuredClone(PADRAO); }
}
const salvar = () => localStorage.setItem(CHAVE_SALVA, JSON.stringify(P));

const enfeites = [];          // enfeites importados (não ficam salvos ao fechar)
let desenhoFundo = null;      // { base, w0, nome }
let FAMILIAS = [];            // fontes instaladas

// =====================================================================
//  Utilidades de interface
// =====================================================================
const $ = s => document.querySelector(s);
function el(tag, classe, html) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (html !== undefined) e.innerHTML = html;
    return e;
}
const escHtml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let timerAviso;
function aviso(msg, ok = false) {
    const a = $('#aviso');
    a.textContent = msg;
    a.classList.toggle('ok', ok);
    a.classList.add('visivel');
    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => a.classList.remove('visivel'), 4500);
}

const ICONE = {
    letra: '<path d="M5 20L12 4l7 16M8 14h8"/>',
    nome: '<path d="M4 17c2-6 4-9 5-9s0 7 1 7 2-6 4-6 1 6 3 6 2-3 3-4"/>',
    fonte: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
    espessura: '<path d="M4 18h16M4 13h16M4 8h16" stroke-width="2.4"/>',
    fundo: '<path d="M12 3l4 2.3v4.6L12 12l-4-2.1V5.3zM8 12l4 2.1v4.6L8 21l-4-2.3v-4.6zM16 12l4 2.1v4.6L16 21l-4-2.3v-4.6z"/>',
    enfeites: '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
    moldura: '<path d="M5 20L12 4l7 16"/><path d="M8.5 20L12 11.5 15.5 20" opacity=".5"/>',
    relevo: '<path d="M5 20L12 4l7 16z" fill="currentColor" opacity=".35"/><path d="M8 15h8"/>',
    gravado: '<path d="M5 20L12 4l7 16z"/><path d="M8.5 15h7" stroke-dasharray="2 1.5"/>',
    encaixe: '<path d="M3 20L9.5 4 16 20z"/><path d="M6.5 14h6" stroke-dasharray="2 1.5"/><path d="M15 9h6v4h-6z" fill="currentColor" opacity=".45"/>',
    colmeia: '<path d="M8 3l3 1.7v3.6L8 10 5 8.3V4.7zM16 3l3 1.7v3.6L16 10l-3-1.7V4.7zM12 10l3 1.7v3.6L12 17l-3-1.7v-3.6z"/>',
    losangos: '<path d="M7 3l4 4-4 4-4-4zM17 3l4 4-4 4-4-4zM12 9l4 4-4 4-4-4zM7 15l4 4-4 4-4-4z"/>',
    circulos: '<circle cx="7" cy="7" r="3"/><circle cx="17" cy="7" r="3"/><circle cx="12" cy="15" r="3"/>',
    quadrados: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/>',
    nenhum: '<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>',
    liso: '<rect x="4" y="4" width="16" height="16" rx="2" fill="currentColor" opacity=".35"/>',
    vazado: '<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="9" cy="9" r="1.6"/><circle cx="15" cy="9" r="1.6"/><circle cx="9" cy="15" r="1.6"/><circle cx="15" cy="15" r="1.6"/>',
    desenho: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 16l5-5 4 4 2-2 5 5"/>',
    ponte: '<circle cx="6" cy="12" r="3"/><path d="M9 12h11" stroke-width="3"/>',
    base: '<path d="M9 3l3 7 3-7M3 14h18v4H3z"/><path d="M10.5 14v-2.5h3V14"/>',
    retangular: '<rect x="3" y="8" width="18" height="8"/>',
    arredondada: '<rect x="3" y="8" width="18" height="8" rx="3"/>',
    oval: '<ellipse cx="12" cy="12" rx="9" ry="4.5"/>',
    recortar: '<path d="M6 4v16M18 4v16" stroke-dasharray="2 2"/><path d="M9 9l6 6M15 9l-6 6"/>',
    solto: '<circle cx="7" cy="12" r="3"/><path d="M14 12h6"/>',
};
const svgIcone = nome => `<svg viewBox="0 0 24 24">${ICONE[nome] || ''}</svg>`;

// =====================================================================
//  Controles
// =====================================================================
const camposVisiveis = [];   // { el, def, alvo, rotuloEl }

function decimais(passo) { const s = String(passo); return s.includes('.') ? s.split('.')[1].length : 0; }

function criarCampo(def, alvo, aoMudar) {
    const campo = el('div', 'campo');
    const rotuloTexto = () => typeof def.rotulo === 'function' ? def.rotulo(P) : def.rotulo;
    let rotuloEl = null;
    const mudou = () => { aoMudar(def.chave); };

    if (def.tipo === 'texto') {
        rotuloEl = el('div', 'rotulo', `<b>${rotuloTexto()}</b>`);
        const inp = el('input', 'entrada' + (def.grande ? ' grande' : ''));
        inp.value = alvo[def.chave];
        if (def.max) inp.maxLength = def.max;
        inp.spellcheck = false;
        inp.oninput = () => { alvo[def.chave] = inp.value; mudou(); };
        campo.append(rotuloEl, inp);
        campo.recarregar = () => { inp.value = alvo[def.chave]; };
    }

    else if (def.tipo === 'deslizante') {
        const d = decimais(def.passo);
        rotuloEl = el('div', 'rotulo', `<b>${rotuloTexto()}</b>`);
        const linha = el('div', 'deslizante');
        const range = el('input');
        Object.assign(range, { type: 'range', min: def.min, max: def.max, step: def.passo });
        const caixa = el('label', 'valor');
        const num = el('input');
        Object.assign(num, { type: 'number', step: def.passo });
        caixa.append(num, el('span', '', def.unid || ''));
        const pinta = () => {
            const v = Math.min(def.max, Math.max(def.min, +range.value));
            range.style.setProperty('--pct', ((v - def.min) / (def.max - def.min)) * 100 + '%');
        };
        const mostrar = () => { range.value = alvo[def.chave]; num.value = (+alvo[def.chave]).toFixed(d); pinta(); };
        range.oninput = () => { alvo[def.chave] = +range.value; num.value = (+range.value).toFixed(d); pinta(); mudou(); };
        num.onchange = () => {
            const v = parseFloat(String(num.value).replace(',', '.'));
            if (isNaN(v)) return mostrar();
            alvo[def.chave] = v; mostrar(); mudou();
        };
        num.onfocus = () => num.select();
        linha.append(range, caixa);
        campo.append(rotuloEl, linha);
        if (def.dica) {
            const dica = el('p', 'nota dica', typeof def.dica === 'function' ? def.dica(P) : def.dica);
            campo.append(dica);
        }
        mostrar();
        campo.recarregar = mostrar;
    }

    else if (def.tipo === 'botoes') {
        rotuloEl = el('div', 'rotulo', `<b>${rotuloTexto()}</b>`);
        const grade = el('div', 'opcoes');
        grade.style.setProperty('--n', def.n || def.opcoes.length);
        const botoes = def.opcoes.map(([valor, texto, icone]) => {
            const b = el('button', 'opcao', (icone ? svgIcone(icone) : '') + `<span>${texto}</span>`);
            b.onclick = () => { alvo[def.chave] = valor; marcar(); mudou(); };
            grade.append(b);
            return [valor, b];
        });
        const marcar = () => botoes.forEach(([v, b]) => b.classList.toggle('ativo', v === alvo[def.chave]));
        marcar();
        campo.append(rotuloEl, grade);
        campo.recarregar = marcar;
    }

    else if (def.tipo === 'interruptor') {
        const lab = el('label', 'interruptor');
        rotuloEl = el('b', '', rotuloTexto());
        rotuloEl.style.fontWeight = 500;
        const chk = el('input'); chk.type = 'checkbox'; chk.checked = !!alvo[def.chave];
        chk.onchange = () => { alvo[def.chave] = chk.checked; mudou(); };
        lab.append(rotuloEl, chk, el('span', 'trilho'));
        campo.append(lab);
        campo.recarregar = () => { chk.checked = !!alvo[def.chave]; };
    }

    else if (def.tipo === 'cor') {
        const lab = el('label', 'linha-cor');
        rotuloEl = el('b', '', rotuloTexto());
        rotuloEl.style.fontWeight = 500;
        const cor = el('input'); cor.type = 'color'; cor.value = P.cores[def.parte];
        cor.oninput = () => { P.cores[def.parte] = cor.value; aplicarCores(); salvar(); montarLegenda(ultimasPartes); };
        lab.append(rotuloEl, cor);
        campo.append(lab);
        campo.recarregar = () => { cor.value = P.cores[def.parte]; };
    }

    else if (def.tipo === 'nota') {
        campo.append(el('p', 'nota' + (def.classe ? ' ' + def.classe : ''), def.texto));
    }

    else if (def.tipo === 'fonte') {
        rotuloEl = el('div', 'rotulo', `<b>${rotuloTexto()}</b>`);
        campo.append(rotuloEl, criarSeletorFonte(def, mudou, campo));
    }

    else if (def.tipo === 'desenho') {
        campo.append(criarDesenhoFundo(mudou));
    }

    else if (def.tipo === 'enfeites') {
        campo.append(criarAreaEnfeites());
    }

    else if (def.tipo === 'adicionarFonte') {
        campo.append(criarAdicionarFonte());
    }


    camposVisiveis.push({ el: campo, def, alvo, rotuloEl, rotuloTexto });
    return campo;
}

function atualizarInterface() {
    for (const c of camposVisiveis) {
        if (c.def.se) c.el.classList.toggle('oculto', !c.def.se(P, c.alvo));
        if (typeof c.def.rotulo === 'function' && c.rotuloEl) {
            const b = c.rotuloEl.querySelector('b') || c.rotuloEl;
            b.textContent = c.rotuloTexto();
        }
        if (typeof c.def.dica === 'function') {
            const d = c.el.querySelector('p.dica');
            if (d) d.innerHTML = c.def.dica(P);
        }
    }
}

function parametroMudou(chave) {
    // o mesmo valor pode estar em dois controles (ex.: altura da letra)
    // (o controle em uso fica de fora, para não atrapalhar o arraste nem a digitação)
    if (chave) for (const c of camposVisiveis)
        if (c.def.chave === chave && c.alvo === P && c.el.recarregar && !c.el.contains(document.activeElement)) c.el.recarregar();
    salvar();
    atualizarInterface();
    agendar();
}

// =====================================================================
//  Grupos do painel
// =====================================================================
const soMoldura = p => p.modo === 'contorno';
const GRUPOS = [
    {
        titulo: 'Letra', icone: 'letra', aberto: true, campos: [
            { tipo: 'texto', chave: 'letra', rotulo: 'Letra, número ou símbolo', grande: true, max: 3 },
            { tipo: 'deslizante', chave: 'tamanhoLetra', rotulo: 'Tamanho da letra', min: 40, max: 250, passo: 1, unid: 'mm' },
            { tipo: 'deslizante', chave: 'alturaLetra', rotulo: 'Altura da peça', min: 2, max: 100, passo: 0.2, unid: 'mm',
              dica: 'Quanto a letra sobe da mesa. A lacuna do encaixe acompanha (sempre com pelo menos 0,6 mm de chão).' },
            { tipo: 'deslizante', chave: 'grossuraLetra', rotulo: 'Largura dos traços', min: -3, max: 8, passo: 0.1, unid: 'mm',
              dica: 'Engrossa (+) ou afina (−) as pernas e a barra da letra, mantendo o tamanho. O nome e a lacuna se ajustam juntos.' },
            { tipo: 'botoes', chave: 'modo', rotulo: 'Estilo', n: 4, opcoes: [['contorno', 'Contorno', 'moldura'], ['relevo', 'Relevo', 'relevo'], ['gravado', 'Gravado', 'gravado'], ['encaixe', 'Encaixe', 'encaixe']] },
            { tipo: 'deslizante', chave: 'borda', rotulo: 'Largura do contorno', min: 2, max: 100, passo: 0.5, unid: 'mm', se: soMoldura },
            { tipo: 'deslizante', chave: 'arredondar', rotulo: 'Arredondar cantos', min: 0, max: 8, passo: 0.5, unid: 'mm' },
            { tipo: 'interruptor', chave: 'pecasEncaixe', rotulo: 'Gerar as letras recortadas para encaixar (outra cor)', se: p => p.modo === 'gravado' },
            { tipo: 'deslizante', chave: 'folga', rotulo: 'Folga do encaixe', min: 0, max: 0.6, passo: 0.05, unid: 'mm', se: p => (p.modo === 'gravado' && p.pecasEncaixe) || p.modo === 'encaixe',
              dica: p => p.modo === 'encaixe'
                ? 'Quanto a lacuna na letra fica maior que o nome, de cada lado. 0,2 mm costuma encaixar justo na A1; aumente se ficar apertado.'
                : 'Quanto cada lado das letras fica menor que o recorte. 0,2 mm costuma encaixar justo na A1; aumente se ficar apertado.' },
            { tipo: 'deslizante', chave: 'profEncaixe', rotulo: 'Profundidade da lacuna', min: 0.4, max: 100, passo: 0.2, unid: 'mm', se: p => p.modo === 'encaixe',
              dica: 'Quanto o nome afunda na letra. Fica sempre pelo menos 0,6 mm de chão embaixo (limitado pela altura da letra).' },
            { tipo: 'interruptor', chave: 'verEncaixado', rotulo: 'Mostrar o nome encaixado na prévia', se: p => p.modo === 'encaixe' },
            { tipo: 'nota', texto: 'O nome sai como <b>peça separada, inteira</b>, ao lado da letra. A lacuna é recortada só onde o nome fica por cima da letra. O nome transparente é só prévia: não vai para o arquivo.', se: p => p.modo === 'encaixe' },
        ],
    },
    {
        titulo: 'Nome', icone: 'nome', aberto: true, campos: [
            { tipo: 'texto', chave: 'nome', rotulo: 'Nome' },
            { tipo: 'deslizante', chave: 'larguraNome', rotulo: 'Tamanho do nome (largura)', min: 10, max: 300, passo: 1, unid: 'mm' },
            { tipo: 'deslizante', chave: 'nomeX', rotulo: 'Posição horizontal', min: -150, max: 150, passo: 0.5, unid: 'mm' },
            { tipo: 'deslizante', chave: 'nomeY', rotulo: 'Posição vertical', min: -150, max: 150, passo: 0.5, unid: 'mm' },
            { tipo: 'deslizante', chave: 'giroNome', rotulo: 'Girar o nome', min: -180, max: 180, passo: 1, unid: '°' },
            { tipo: 'nota', texto: 'Dica: você também pode <b>arrastar o nome com o mouse</b> na visualização 3D.' },
            { tipo: 'deslizante', chave: 'esticarNome', rotulo: 'Esticar a altura', min: 0.5, max: 2.5, passo: 0.05, unid: '×' },
            { tipo: 'deslizante', chave: 'espacamento', rotulo: 'Espaço entre as letras', min: 0.7, max: 1.6, passo: 0.01, unid: '×' },
            { tipo: 'interruptor', chave: 'unirNome', rotulo: 'Emendar as letras do nome (peça só)' },
            { tipo: 'deslizante', chave: 'forcaUniao', rotulo: 'União das letras', min: 0, max: 100, passo: 1, unid: '%', se: p => p.unirNome,
              dica: 'Aproxima as letras e engrossa os pontos onde elas se encostam. As letras sempre ficam emendadas; quanto maior, mais firme a emenda.' },
            { tipo: 'interruptor', chave: 'recortarNome', rotulo: 'Cortar o nome no formato da letra', se: p => p.modo !== 'gravado' && p.modo !== 'encaixe' },
            { tipo: 'deslizante', chave: 'nomeSobreBorda', rotulo: 'Altura do nome por cima da borda', min: 0.4, max: 100, passo: 0.2, unid: 'mm',
              se: p => p.modo === 'contorno' && !p.recortarNome, dica: 'Onde o nome passa por cima da borda da letra, ele sobe esta altura acima dela.' },
            { tipo: 'nota', texto: 'No estilo Gravado o nome é recortado na letra, por isso fica sempre dentro dela.', se: p => p.modo === 'gravado' },
        ],
    },
    {
        titulo: 'Fonte', icone: 'fonte', campos: [
            { tipo: 'fonte', chave: 'fonteLetra', chaveEstilo: 'estiloLetra', rotulo: 'Fonte da letra' },
            { tipo: 'fonte', chave: 'fonteNome', chaveEstilo: 'estiloNome', rotulo: 'Fonte do nome' },
            { tipo: 'adicionarFonte' },
            { tipo: 'nota', texto: 'Dica: fontes grossas ficam melhores na letra; fontes cursivas deixam o nome com as letras já unidas.' },
        ],
    },
    {
        titulo: 'Espessura', icone: 'espessura', campos: [
            { tipo: 'deslizante', chave: 'engrossar', rotulo: 'Engrossar as linhas do nome', min: -0.8, max: 3, passo: 0.05, unid: 'mm', dica: 'Use valores negativos para afinar.' },
            { tipo: 'deslizante', chave: 'alturaLetra', rotulo: 'Altura da letra', min: 2, max: 100, passo: 0.2, unid: 'mm' },
            { tipo: 'deslizante', chave: 'alturaNome', rotulo: p => p.modo === 'encaixe' ? 'Espessura da peça do nome' : p.modo === 'gravado' ? 'Profundidade do nome' : p.modo === 'relevo' ? 'Relevo do nome' : 'Altura do nome', min: 0.6, max: 100, passo: 0.2, unid: 'mm', se: p => p.modo !== 'relevo' },
            { tipo: 'deslizante', chave: 'espRelevoNome', rotulo: 'Espessura do relevo do nome', min: 0.6, max: 100, passo: 0.2, unid: 'mm', se: p => p.modo === 'relevo',
              dica: 'O nome fica só por cima da letra. A parte que passa para fora fica na mesma altura, flutuando: imprima com suporte no Bambu Studio.' },
            { tipo: 'deslizante', chave: 'espessuraFundo', rotulo: 'Espessura do fundo', min: 0.6, max: 100, passo: 0.2, unid: 'mm', se: p => soMoldura(p) && p.fundo !== 'nenhum' && !p.fundoAcompanha },
            { tipo: 'deslizante', chave: 'larguraPonte', rotulo: 'Grossura das pontes (enfeites e nome)', min: 1.5, max: 100, passo: 0.5, unid: 'mm' },
        ],
    },
    {
        titulo: 'Fundo', icone: 'fundo', campos: [
            { tipo: 'nota', classe: 'alerta', texto: 'O fundo só existe no estilo Contorno (grupo Letra).', se: p => !soMoldura(p) },
            { tipo: 'botoes', chave: 'fundo', rotulo: 'Tipo de fundo', n: 4, se: soMoldura, opcoes: [['nenhum', 'Sem fundo', 'nenhum'], ['liso', 'Liso', 'liso'], ['vazado', 'Vazado', 'vazado'], ['desenho', 'Desenho', 'desenho']] },
            { tipo: 'interruptor', chave: 'fundoAcompanha', rotulo: 'Acompanhar a altura da peça', se: p => soMoldura(p) && p.fundo !== 'nenhum' },
            { tipo: 'deslizante', chave: 'espessuraFundo', rotulo: 'Altura do fundo', min: 0.6, max: 100, passo: 0.2, unid: 'mm', se: p => soMoldura(p) && p.fundo !== 'nenhum' && !p.fundoAcompanha,
              dica: 'Se o fundo ficar mais alto que o nome, o nome sobe por cima dele.' },
            { tipo: 'botoes', chave: 'padrao', rotulo: 'Padrão dos furos', n: 4, se: p => soMoldura(p) && p.fundo === 'vazado', opcoes: [['colmeia', 'Colmeia', 'colmeia'], ['losangos', 'Losangos', 'losangos'], ['circulos', 'Círculos', 'circulos'], ['quadrados', 'Quadrados', 'quadrados']] },
            { tipo: 'deslizante', chave: 'furo', rotulo: 'Tamanho dos furos', min: 2, max: 100, passo: 0.5, unid: 'mm', se: p => soMoldura(p) && p.fundo === 'vazado' },
            { tipo: 'deslizante', chave: 'parede', rotulo: 'Parede entre os furos', min: 0.8, max: 100, passo: 0.1, unid: 'mm', se: p => soMoldura(p) && p.fundo === 'vazado', dica: 'Mínimo recomendado na A1: 0,8 mm (2 linhas do bico 0,4).' },
            { tipo: 'deslizante', chave: 'giroPadrao', rotulo: 'Girar o padrão', min: 0, max: 180, passo: 1, unid: '°', se: p => soMoldura(p) && p.fundo === 'vazado' },
            { tipo: 'deslizante', chave: 'margemFundo', rotulo: 'Faixa lisa junto ao contorno', min: 0, max: 100, passo: 0.5, unid: 'mm', se: p => soMoldura(p) && p.fundo === 'vazado' },
            { tipo: 'desenho', se: p => soMoldura(p) && p.fundo === 'desenho' },
        ],
    },
    {
        titulo: 'Base', icone: 'base', campos: [
            { tipo: 'interruptor', chave: 'base', rotulo: 'Base para a letra ficar em pé' },
            { tipo: 'botoes', chave: 'formatoBase', rotulo: 'Formato', se: p => p.base, opcoes: [['retangular', 'Retangular', 'retangular'], ['arredondada', 'Arredondada', 'arredondada'], ['oval', 'Oval', 'oval']] },
            { tipo: 'deslizante', chave: 'larguraBase', rotulo: 'Largura da base', min: 20, max: 250, passo: 1, unid: 'mm', se: p => p.base },
            { tipo: 'deslizante', chave: 'profBase', rotulo: 'Profundidade da base', min: 10, max: 120, passo: 1, unid: 'mm', se: p => p.base, dica: 'De frente para trás. Mais funda = mais firme em pé.' },
            { tipo: 'deslizante', chave: 'alturaBase', rotulo: 'Altura da base', min: 4, max: 100, passo: 0.5, unid: 'mm', se: p => p.base },
            { tipo: 'cor', parte: 'base', rotulo: 'Cor da base (prévia)', se: p => p.base },
            { tipo: 'nota', se: p => p.base, texto: 'A letra fica em pé encaixada na fenda da base, que tem o formato do pé da letra e folga de 0,15 mm (encaixe firme). A base sai como <b>peça separada</b> no 3MF, embaixo na mesa; escolha a cor do filamento dela no Bambu Studio.' },
        ],
    },
    {
        titulo: 'Enfeites', icone: 'enfeites', campos: [
            { tipo: 'enfeites' },
        ],
    },
];

function montarPainel() {
    const painel = $('#painel');
    painel.innerHTML = '';
    camposVisiveis.length = 0;
    const abertos = JSON.parse(localStorage.getItem(CHAVE_SALVA + '.grupos') || 'null');
    GRUPOS.forEach((g, i) => {
        const sec = el('section', 'grupo');
        if (abertos ? abertos[i] : g.aberto) sec.classList.add('aberto');
        const cab = el('button', 'grupo-cab', `<span class="icone">${svgIcone(g.icone)}</span>${g.titulo}<span class="seta">▾</span>`);
        cab.onclick = () => {
            sec.classList.toggle('aberto');
            localStorage.setItem(CHAVE_SALVA + '.grupos', JSON.stringify([...painel.querySelectorAll('.grupo')].map(s => s.classList.contains('aberto'))));
        };
        const corpo = el('div', 'grupo-corpo');
        for (const def of g.campos) corpo.append(criarCampo(def, P, parametroMudou));
        sec.append(cab, corpo);
        painel.append(sec);
    });
    const rod = el('div', 'rodape-painel');
    const reset = el('button', 'btn-texto', 'Restaurar valores padrão');
    reset.onclick = () => {
        P = structuredClone(PADRAO);
        salvar();
        montarPainel();
        montarLegenda();
        aplicarCores();
        agendar();
        aviso('Valores padrão restaurados.', true);
    };
    rod.append(reset);
    painel.append(rod);
    atualizarInterface();
}

// =====================================================================
//  Fontes
// =====================================================================
const acharFamilia = nome => FAMILIAS.find(f => f.nome.toLowerCase() === String(nome || '').toLowerCase());

function estiloEscolhido(nome, estilo) {
    const f = acharFamilia(nome) || acharFamilia('Arial') || FAMILIAS[0];
    if (!f) return null;
    return f.estilos.find(e => e.estilo === estilo) || f.estilos[0];
}

const fontesCarregadas = new Map();
function carregarFonte(id) {
    if (!fontesCarregadas.has(id)) {
        const prom = fetch('/api/fonte/' + id)
            .catch(() => { const e = new Error('servidor fechado'); e.servidor = true; throw e; })
            .then(r => { if (!r.ok) throw new Error('arquivo não encontrado'); return r.arrayBuffer(); })
            .then(b => lerFonte(b));
        prom.catch(() => fontesCarregadas.delete(id));
        fontesCarregadas.set(id, prom);
    }
    return fontesCarregadas.get(id);
}

// prévia da fonte na própria lista (carregada sob demanda pelo navegador)
const previas = new Map();
function familiaCSS(id) {
    const nome = 'previa' + id;
    if (!previas.has(id)) {
        previas.set(id, true);
        const ff = new FontFace(nome, `url(/api/fonte/${id})`);
        ff.load().then(f => document.fonts.add(f)).catch(() => {});
    }
    return `'${nome}', 'Segoe UI', sans-serif`;
}

function criarSeletorFonte(def, mudou) {
    const caixa = el('div', 'seletor-fonte');
    const atual = el('button', 'fonte-atual');
    const painelLista = el('div', 'lista-fontes');
    const busca = el('input', 'entrada busca');
    busca.placeholder = 'Procurar fonte…';
    busca.spellcheck = false;
    const ul = el('ul');
    painelLista.append(busca, ul);
    const estiloSel = el('select', 'selecao');
    caixa.append(atual, painelLista, estiloSel);

    function mostrarAtual() {
        const f = acharFamilia(P[def.chave]);
        const e = estiloEscolhido(P[def.chave], P[def.chaveEstilo]);
        atual.innerHTML = `${escHtml(f ? f.nome : P[def.chave] + ' (não instalada)')}<small>${f ? f.estilos.length + (f.estilos.length > 1 ? ' estilos' : ' estilo') : ''}</small>`;
        atual.style.fontFamily = e ? familiaCSS(e.id) : '';
        estiloSel.innerHTML = '';
        if (f) for (const s of f.estilos) {
            const o = el('option', '', escHtml(s.estilo)); o.value = s.estilo;
            estiloSel.append(o);
        }
        estiloSel.value = e ? e.estilo : '';
        estiloSel.style.display = f && f.estilos.length > 1 ? '' : 'none';
    }

    let montada = false;
    const observador = new IntersectionObserver(itens => {
        for (const it of itens) if (it.isIntersecting) {
            const li = it.target;
            li.style.fontFamily = familiaCSS(li.dataset.id);
            observador.unobserve(li);
        }
    }, { root: ul });

    function montarLista() {
        if (montada) return;
        montada = true;
        for (const f of FAMILIAS) {
            const li = el('li', '', `${escHtml(f.nome)}<small>${escHtml(f.nome)}</small>`);
            li.dataset.nome = f.nome.toLowerCase();
            li.dataset.id = f.estilos[0].id;
            li.onclick = () => escolher(f.nome);
            ul.append(li);
            observador.observe(li);
        }
    }
    function filtrar() {
        const q = busca.value.trim().toLowerCase();
        for (const li of ul.children) li.hidden = q && !li.dataset.nome.includes(q);
    }
    function abrir() {
        montarLista();
        document.querySelectorAll('.seletor-fonte.aberto').forEach(s => s !== caixa && s.classList.remove('aberto'));
        caixa.classList.add('aberto');
        busca.value = ''; filtrar();
        const nome = String(P[def.chave]).toLowerCase();
        for (const li of ul.children) li.classList.toggle('escolhida', li.dataset.nome === nome);
        const marcado = [...ul.children].find(li => li.dataset.nome === nome);
        if (marcado) marcado.scrollIntoView({ block: 'center' });
        busca.focus();
    }
    function fechar() { caixa.classList.remove('aberto'); }
    function escolher(nome) {
        P[def.chave] = nome;
        P[def.chaveEstilo] = '';
        fechar();
        mostrarAtual();
        mudou();
    }
    atual.onclick = () => caixa.classList.contains('aberto') ? fechar() : abrir();
    busca.oninput = filtrar;
    busca.onkeydown = ev => {
        if (ev.key === 'Escape') fechar();
        if (ev.key === 'Enter') {
            const primeiro = [...ul.children].find(li => !li.hidden);
            if (primeiro) primeiro.click();
        }
    };
    document.addEventListener('mousedown', ev => { if (!caixa.contains(ev.target)) fechar(); });
    estiloSel.onchange = () => { P[def.chaveEstilo] = estiloSel.value; mostrarAtual(); mudou(); };

    // lista nova de fontes (depois de adicionar uma): remonta na próxima abertura
    seletoresFonte.push(() => { montada = false; ul.innerHTML = ''; mostrarAtual(); });
    mostrarAtual();
    return caixa;
}
const seletoresFonte = [];

// ---------------------------------------------------------------- adicionar fonte nova
async function enviarFonte(nome, dados) {
    if (/.(ttf|otf)$/i.test(nome)) lerFonte(dados);          // confere antes de guardar (dá erro se não abrir)
    const r = await fetch('/api/fontes/adicionar', {
        method: 'POST', body: dados,
        headers: { 'X-Gerador': '1', 'X-Nome-Arquivo': encodeURIComponent(nome), 'Content-Type': 'application/octet-stream' },
    }).catch(() => { throw new Error('a janela preta do gerador está fechada'); });
    const j = await r.json();
    if (!r.ok) throw new Error(j.erro || 'não consegui guardar');
    FAMILIAS = j.familias;
    return j.novas;
}

async function adicionarFontes(arquivos) {
    const nomes = [], erros = [];
    for (const arq of arquivos) {
        try {
            let itens;
            if (/.zip$/i.test(arq.name)) {
                itens = await fontesDoZip(await arq.arrayBuffer());
                if (!itens.length) throw new Error('não há fontes .ttf/.otf dentro do .zip');
            } else if (/.(ttf|otf|ttc)$/i.test(arq.name)) {
                itens = [{ nome: arq.name, dados: await arq.arrayBuffer() }];
            } else throw new Error('use arquivos .ttf, .otf, .ttc ou o .zip baixado');
            for (const it of itens) {
                try { for (const n of await enviarFonte(it.nome, it.dados)) nomes.push(n.familia); }
                catch (e) { erros.push(`${it.nome}: ${e.message}`); }
            }
        } catch (e) { erros.push(`${arq.name}: ${e.message}`); }
    }
    seletoresFonte.forEach(f => f());
    const unicos = [...new Set(nomes)];
    if (unicos.length) aviso(`Fonte adicionada: ${unicos.join(', ')}. Ela já está na lista de fontes.` + (erros.length ? ` (Problema em: ${erros.join('; ')})` : ''), !erros.length);
    else aviso('Não consegui adicionar: ' + erros.join('; '));
    return unicos;
}

function criarAdicionarFonte() {
    const caixa = el('div');
    const soltar = el('div', 'soltar', '<b>+ Adicionar fonte nova</b>Clique ou arraste o arquivo baixado da internet (.ttf, .otf ou o .zip)');
    const entrada = el('input');
    Object.assign(entrada, { type: 'file', multiple: true, hidden: true, accept: '.ttf,.otf,.ttc,.zip' });
    soltar.onclick = () => entrada.click();
    entrada.onchange = () => { adicionarFontes([...entrada.files]); entrada.value = ''; };
    soltar.ondragover = ev => { ev.preventDefault(); soltar.classList.add('arrastando'); };
    soltar.ondragleave = () => soltar.classList.remove('arrastando');
    soltar.ondrop = ev => { ev.preventDefault(); soltar.classList.remove('arrastando'); adicionarFontes([...ev.dataTransfer.files]); };
    caixa.append(soltar, entrada, el('p', 'nota', 'A fonte aparece nas duas listas acima e fica <b>só neste navegador</b>, enquanto a página estiver aberta: o arquivo não é enviado para lugar nenhum. Use só fontes que você tem o direito de usar.'));
    return caixa;
}

// =====================================================================
//  Importação de figuras (SVG / PNG / STL)
// =====================================================================
function svgParaCaminhos(texto) {
    const dados = new SVGLoader().parse(texto);
    const areas = [];
    for (const caminho of dados.paths) {
        const st = caminho.userData?.style || {};
        if (st.fill !== 'none' && st.fill !== 'transparent') {
            for (const forma of SVGLoader.createShapes(caminho)) {
                const { shape, holes } = forma.extractPoints(24);
                const fora = G.paraClipper([shape.map(v => [v.x, -v.y])]);
                const furos = G.paraClipper(holes.map(h => h.map(v => [v.x, -v.y])));
                areas.push(...G.diferenca(G.uniao(fora), G.uniao(furos)));
            }
        }
        if (st.stroke && st.stroke !== 'none') {
            const w = st.strokeWidth || 1;
            for (const sp of caminho.subPaths) {
                areas.push(...G.tracar(sp.getPoints(24).map(v => [v.x, -v.y]), w, sp.autoClose));
            }
        }
    }
    return G.uniao(areas);
}

async function lerImagem(arquivo) {
    const bmp = await createImageBitmap(arquivo);
    const max = 240;
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
    const cv = new OffscreenCanvas(w, h);
    const ctx = cv.getContext('2d');
    ctx.drawImage(bmp, 0, 0, w, h);
    return ctx.getImageData(0, 0, w, h);
}

// imagem -> área do desenho (pixels escuros, ou claros se "inverter")
function imagemParaCaminhos(img, limiar, inverter) {
    const { width: w, height: h, data } = img;
    const corte = limiar * 2.55;
    const retangulos = [];
    for (let y = 0; y < h; y++) {
        let ini = -1;
        for (let x = 0; x <= w; x++) {
            let dentro = false;
            if (x < w) {
                const i = (y * w + x) * 4;
                if (data[i + 3] >= 128) {
                    const escuro = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2] < corte;
                    dentro = inverter ? !escuro : escuro;
                }
            }
            if (dentro && ini < 0) ini = x;
            if (!dentro && ini >= 0) {
                retangulos.push([[ini, h - y - 1], [x, h - y - 1], [x, h - y], [ini, h - y]]);
                ini = -1;
            }
        }
    }
    return G.suavizar(G.uniao(G.paraClipper(retangulos)), 0.35);
}

function centralizar(alvo, caminhos) {
    const c = G.caixa(caminhos);
    if (!c.l || !c.a) throw new Error('nenhuma forma encontrada no arquivo');
    const mx = (c.x0 + c.x1) / 2, my = (c.y0 + c.y1) / 2;
    alvo.base = G.aplicar(caminhos, (x, y) => [x - mx, y - my]);
    alvo.w0 = c.l;
}

function tipoArquivo(nome) {
    const ext = nome.split('.').pop().toLowerCase();
    if (ext === 'svg') return 'svg';
    if (ext === 'stl' || ext === '3mf') return 'stl';      // malhas 3D
    if (['png', 'jpg', 'jpeg', 'webp', 'bmp', 'gif'].includes(ext)) return 'imagem';
    return null;
}

async function prepararFigura(alvo, arquivo) {
    alvo.tipo = tipoArquivo(arquivo.name);
    if (!alvo.tipo) throw new Error('use arquivos .stl, .3mf, .svg ou .png');
    alvo.formato = arquivo.name.split('.').pop().toUpperCase();
    if (alvo.tipo === 'svg') {
        centralizar(alvo, svgParaCaminhos(await arquivo.text()));
    } else if (alvo.tipo === 'imagem') {
        alvo.imagem = await lerImagem(arquivo);
        centralizar(alvo, imagemParaCaminhos(alvo.imagem, alvo.limiar ?? 50, alvo.inverter ?? false));
    } else {
        let geo;
        if (alvo.formato === '3MF') {
            geo = new THREE.BufferGeometry();
            geo.setAttribute('position', new THREE.BufferAttribute(await lerMalha3MF(await arquivo.arrayBuffer()), 3));
            geo.computeVertexNormals();
        } else geo = new STLLoader().parse(await arquivo.arrayBuffer());
        geo.computeBoundingBox();
        const bb = geo.boundingBox;
        geo.translate(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, -bb.min.z);
        const pos = geo.attributes.position;
        const passo = Math.max(1, Math.floor(pos.count / 30000));
        const pts = [];
        for (let i = 0; i < pos.count; i += passo) pts.push([pos.getX(i), pos.getY(i)]);
        alvo.geometria = geo;
        alvo.w0 = bb.max.x - bb.min.x;
        alvo.h0 = bb.max.z - bb.min.z;
        alvo.base = G.envoltoria(G.paraClipper([pts]));
        if (!alvo.w0) throw new Error('modelo 3D vazio');
    }
    alvo.pronto = true;
}

// ---------------------------------------------------------------- desenho do fundo
function criarDesenhoFundo(mudou) {
    const caixa = el('div');
    const soltar = el('div', 'soltar', '<b>Escolher desenho</b>SVG ou PNG que vira o fundo da letra');
    const entrada = el('input'); entrada.type = 'file'; entrada.accept = '.svg,.png,.jpg,.jpeg,.webp'; entrada.hidden = true;
    const info = el('p', 'nota');
    const mostrarInfo = () => {
        info.textContent = desenhoFundo ? `Desenho: ${desenhoFundo.nome}` : 'Nenhum desenho escolhido ainda.';
    };
    soltar.onclick = () => entrada.click();
    entrada.onchange = async () => {
        const arq = entrada.files[0];
        if (!arq) return;
        try {
            const d = { nome: arq.name, limiar: 50, inverter: false };
            await prepararFigura(d, arq);
            if (d.tipo === 'stl') throw new Error('para o fundo use SVG ou PNG');
            desenhoFundo = d;
            mostrarInfo(); mudou();
        } catch (e) { aviso(`Não consegui usar "${arq.name}": ${e.message}`); }
        entrada.value = '';
    };
    caixa.append(soltar, entrada, info);
    for (const def of [
        { tipo: 'deslizante', chave: 'desenhoLargura', rotulo: 'Tamanho do desenho', min: 10, max: 300, passo: 1, unid: 'mm' },
        { tipo: 'deslizante', chave: 'desenhoX', rotulo: 'Posição horizontal', min: -150, max: 150, passo: 0.5, unid: 'mm' },
        { tipo: 'deslizante', chave: 'desenhoY', rotulo: 'Posição vertical', min: -150, max: 150, passo: 0.5, unid: 'mm' },
        { tipo: 'deslizante', chave: 'desenhoGiro', rotulo: 'Girar', min: -180, max: 180, passo: 1, unid: '°' },
    ]) caixa.append(criarCampo(def, P, mudou));
    mostrarInfo();
    return caixa;
}

// ---------------------------------------------------------------- enfeites
let listaCartoes;
function criarAreaEnfeites() {
    const caixa = el('div');
    const soltar = el('div', 'soltar', '<b>+ Adicionar enfeite</b>Clique ou arraste aqui arquivos STL, 3MF, SVG ou PNG (pode ser mais de um)');
    const entrada = el('input');
    Object.assign(entrada, { type: 'file', multiple: true, hidden: true, accept: '.stl,.3mf,.svg,.png,.jpg,.jpeg,.webp' });
    soltar.onclick = () => entrada.click();
    entrada.onchange = () => { [...entrada.files].forEach(adicionarEnfeite); entrada.value = ''; };
    soltar.ondragover = ev => { ev.preventDefault(); soltar.classList.add('arrastando'); };
    soltar.ondragleave = () => soltar.classList.remove('arrastando');
    soltar.ondrop = ev => { ev.preventDefault(); soltar.classList.remove('arrastando'); [...ev.dataTransfer.files].forEach(adicionarEnfeite); };
    listaCartoes = el('div');
    caixa.append(soltar, entrada,
        el('p', 'nota', '<b>Colado na letra</b>: sai junto com a peça (ganha uma ponte automática se não encostar na letra). <b>Separado</b>: vira uma peça à parte, posta ao lado na mesa, para imprimir em outra cor e colar depois. PNG: desenho escuro em fundo branco ou transparente.'),
        listaCartoes);
    desenharCartoes();
    return caixa;
}

const POSICOES_INICIAIS = [[0.42, 0.45], [-0.42, 0.45], [0, -0.64], [0.56, -0.3], [-0.56, -0.3], [0, 0.62]];

let enfeitesAdicionados = 0;
async function adicionarEnfeite(arquivo) {
    const n = enfeitesAdicionados++;   // reserva a posição já (vários arquivos chegam juntos)
    const [fx, fy] = POSICOES_INICIAIS[n % POSICOES_INICIAIS.length];
    const e = {
        id: Date.now() + Math.random(), arquivo: arquivo.name,
        largura: 20, x: Math.round(fx * P.tamanhoLetra), y: Math.round(fy * P.tamanhoLetra),
        giro: 0, altura: 0, prender: 'auto', limiar: 50, inverter: false, pronto: false,
    };
    try {
        await prepararFigura(e, arquivo);
    } catch (err) {
        aviso(`Não consegui usar "${arquivo.name}": ${err.message}`);
        return;
    }
    enfeites.push(e);
    desenharCartoes();
    agendar();
}

function desenharCartoes() {
    if (!listaCartoes) return;
    listaCartoes.innerHTML = '';
    // remove campos antigos dos cartões da lista de visibilidade
    for (let i = camposVisiveis.length - 1; i >= 0; i--) if (camposVisiveis[i].doCartao) camposVisiveis.splice(i, 1);
    enfeites.forEach((e, i) => {
        const c = el('div', 'cartao');
        const rotuloTipo = e.tipo === 'stl' ? e.formato : { svg: 'SVG', imagem: 'PNG' }[e.tipo];
        const cab = el('div', 'cartao-cab', `<span class="tipo">${rotuloTipo}</span><span class="nome-arq" title="${escHtml(e.arquivo)}">${i + 1}. ${escHtml(e.arquivo)}</span>`);
        const rem = el('button', 'remover', '×');
        rem.title = 'Remover enfeite';
        rem.onclick = () => { enfeites.splice(i, 1); desenharCartoes(); agendar(); };
        cab.append(rem);
        c.append(cab);
        const muda = () => { atualizarInterface(); agendar(); };
        const refazImagem = () => {
            try { centralizar(e, imagemParaCaminhos(e.imagem, e.limiar, e.inverter)); }
            catch { aviso('Com esse ajuste a imagem ficou vazia.'); }
            agendar();
        };
        const defs = [
            { tipo: 'deslizante', chave: 'largura', rotulo: 'Tamanho (largura)', min: 3, max: 200, passo: 0.5, unid: 'mm' },
            { tipo: 'deslizante', chave: 'x', rotulo: 'Posição horizontal', min: -160, max: 160, passo: 0.5, unid: 'mm', se: (p, e) => e.prender !== 'separado' },
            { tipo: 'deslizante', chave: 'y', rotulo: 'Posição vertical', min: -160, max: 160, passo: 0.5, unid: 'mm', se: (p, e) => e.prender !== 'separado' },
            { tipo: 'deslizante', chave: 'giro', rotulo: 'Girar', min: -180, max: 180, passo: 1, unid: '°' },
            { tipo: 'deslizante', chave: 'altura', rotulo: 'Altura', min: 0, max: 100, passo: 0.2, unid: 'mm',
              dica: e.tipo === 'stl' ? '0 = proporcional ao tamanho original.' : '0 = mesma altura da letra.' },
            { tipo: 'botoes', chave: 'prender', rotulo: 'Como imprimir', opcoes: [['auto', 'Colado na letra (peça única)', 'ponte'], ['separado', 'Separado (outra cor)', 'solto']] },
            { tipo: 'nota', texto: 'Fica ao lado da peça na mesa. Depois de imprimir, é só colar onde quiser.', se: (p, e) => e.prender === 'separado' },
        ];
        for (const def of defs) {
            const campo = criarCampo(def, e, muda);
            camposVisiveis[camposVisiveis.length - 1].doCartao = true;
            c.append(campo);
        }
        if (e.tipo === 'imagem') {
            c.append(criarCampo({ tipo: 'deslizante', chave: 'limiar', rotulo: 'Sensibilidade (claro/escuro)', min: 5, max: 95, passo: 1, unid: '%' }, e, refazImagem));
            camposVisiveis[camposVisiveis.length - 1].doCartao = true;
            c.append(criarCampo({ tipo: 'interruptor', chave: 'inverter', rotulo: 'Desenho claro em fundo escuro' }, e, refazImagem));
            camposVisiveis[camposVisiveis.length - 1].doCartao = true;
        }
        listaCartoes.append(c);
    });
}

// =====================================================================
//  Visualização 3D
// =====================================================================
const recipiente = $('#cena');
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(window.devicePixelRatio);
recipiente.append(renderizador.domElement);

const cena = new THREE.Scene();
cena.background = new THREE.Color('#2b2d32');
const camera = new THREE.PerspectiveCamera(35, 1, 1, 5000);
camera.up.set(0, 0, 1);
camera.position.set(0, -280, 230);
const controles = new OrbitControls(camera, renderizador.domElement);
controles.enableDamping = true;
controles.dampingFactor = 0.12;

const hemi = new THREE.HemisphereLight(0xffffff, 0x3a3a40, 1.1);
hemi.position.set(0, 0, 1);
cena.add(hemi);
const sol = new THREE.DirectionalLight(0xffffff, 1.8);
sol.position.set(140, -180, 320);
cena.add(sol);
const contraLuz = new THREE.DirectionalLight(0xbfd8ff, 0.6);
contraLuz.position.set(-200, 160, 120);
cena.add(contraLuz);

// mesa da A1 (256 x 256 mm)
const mesa = new THREE.Mesh(new THREE.PlaneGeometry(256, 256), new THREE.MeshStandardMaterial({ color: 0x3d4046, roughness: 0.9 }));
mesa.position.z = -0.6;
cena.add(mesa);
const grade = new THREE.GridHelper(256, 32, 0x55585f, 0x4a4d53);
grade.rotation.x = Math.PI / 2;
grade.position.z = -0.5;
cena.add(grade);
const bordaMesa = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(256, 256, 0.01)),
    new THREE.LineBasicMaterial({ color: 0x00ae42 }));
bordaMesa.position.z = -0.5;
cena.add(bordaMesa);

const modelo = new THREE.Group();
cena.add(modelo);
const materiais = {};
for (const parte of ['letra', 'nome', 'fundo', 'enfeites', 'base'])
    materiais[parte] = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.04 });
// prévia do nome encaixado (modo Encaixe): transparente, não vai para o arquivo
const materialFantasma = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.04, transparent: true, opacity: 0.32, depthWrite: false });
function aplicarCores() {
    for (const parte in materiais) materiais[parte].color.set(P.cores[parte]);
    materialFantasma.color.set(P.cores.nome);
}
aplicarCores();

function redimensionar() {
    const w = recipiente.clientWidth, h = recipiente.clientHeight;
    renderizador.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
}
new ResizeObserver(redimensionar).observe(recipiente);
redimensionar();

renderizador.setAnimationLoop(() => {
    controles.update();
    renderizador.render(cena, camera);
});

// ---------------------------------------------------------------- arrastar o nome
const raio = new THREE.Raycaster();
const ponteiro = new THREE.Vector2();
let arraste = null;
function malhasDoNome() { return modelo.children.filter(m => m.userData.arrastarNome); }
function noPlano(ev, z) {
    const r = renderizador.domElement.getBoundingClientRect();
    ponteiro.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    raio.setFromCamera(ponteiro, camera);
    const p = new THREE.Vector3();
    return raio.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), -z), p) ? p : null;
}
function tocouNome(ev) {
    const r = renderizador.domElement.getBoundingClientRect();
    ponteiro.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    raio.setFromCamera(ponteiro, camera);
    return raio.intersectObjects(malhasDoNome(), false)[0] || null;
}
function recarregarCampos(chaves) {
    for (const c of camposVisiveis) if (chaves.includes(c.def.chave) && c.alvo === P && c.el.recarregar) c.el.recarregar();
}
// "capture": roda antes do giro da câmera, que fica desligado durante o arraste
renderizador.domElement.addEventListener('pointerdown', ev => {
    if (ev.button !== 0) return;
    const hit = tocouNome(ev);
    if (!hit) return;
    arraste = { z: hit.point.z, inicio: hit.point.clone(), x0: P.nomeX, y0: P.nomeY, malhas: malhasDoNome() };
    controles.enabled = false;
    renderizador.domElement.setPointerCapture(ev.pointerId);
    renderizador.domElement.style.cursor = 'grabbing';
}, true);
renderizador.domElement.addEventListener('pointermove', ev => {
    if (!arraste) {
        if (ev.buttons === 0) renderizador.domElement.style.cursor = tocouNome(ev) ? 'grab' : '';
        return;
    }
    const p = noPlano(ev, arraste.z);
    if (!p) return;
    P.nomeX = Math.round((arraste.x0 + p.x - arraste.inicio.x) * 2) / 2;
    P.nomeY = Math.round((arraste.y0 + p.y - arraste.inicio.y) * 2) / 2;
    // move a prévia na hora; o modelo de verdade é refeito ao soltar
    for (const m of arraste.malhas) m.position.set(P.nomeX - arraste.x0, P.nomeY - arraste.y0, 0);
    recarregarCampos(['nomeX', 'nomeY']);
});
function soltarNome() {
    if (!arraste) return;
    arraste = null;
    controles.enabled = true;
    renderizador.domElement.style.cursor = '';
    salvar();
    agendar();
}
renderizador.domElement.addEventListener('pointerup', soltarNome);
renderizador.domElement.addEventListener('pointercancel', soltarNome);

let ultimaCaixa = null;
function vista(tipo) {
    document.querySelectorAll('.vistas button').forEach(b => b.classList.toggle('ativo', b.dataset.vista === tipo));
    const c = ultimaCaixa || { l: 100, a: 100, z: 6, x0: -50, x1: 50, y0: -50, y1: 50 };
    const alvo = new THREE.Vector3((c.x0 + c.x1) / 2, (c.y0 + c.y1) / 2, c.z / 2);
    const d = Math.max(c.l, c.a, 60) * 2.2 + 40;
    const dir = tipo === 'topo' ? new THREE.Vector3(0, -0.0001, 1)
        : tipo === 'frente' ? new THREE.Vector3(0, -1, 0.12)
        : new THREE.Vector3(0, -0.9, 0.85);
    controles.target.copy(alvo);
    camera.position.copy(alvo).addScaledVector(dir.normalize(), d);
}
document.querySelectorAll('.vistas button').forEach(b => {
    b.onclick = () => vista(b.dataset.vista === 'ajustar'
        ? (document.querySelector('.vistas button.ativo')?.dataset.vista || '3d') : b.dataset.vista);
});

// legenda com as cores das partes
function montarLegenda(partesPresentes) {
    const leg = $('#legenda');
    const nomes = { letra: 'Letra', nome: 'Nome', fundo: 'Fundo', enfeites: 'Enfeites', base: 'Base' };
    const presentes = partesPresentes || Object.keys(nomes);
    leg.innerHTML = '<div class="titulo-legenda">Cores da prévia</div>';
    for (const parte of presentes) {
        const lab = el('label');
        const cor = el('input'); cor.type = 'color'; cor.value = P.cores[parte];
        cor.oninput = () => { P.cores[parte] = cor.value; aplicarCores(); salvar(); for (const c of camposVisiveis) if (c.def.tipo === 'cor' && c.def.parte === parte) c.el.recarregar(); };
        lab.append(cor, document.createTextNode(nomes[parte]));
        leg.append(lab);
    }
}

function construirCena(m) {
    for (const c of [...modelo.children]) {
        if (!c.userData.compartilhada) c.geometry.dispose();
        modelo.remove(c);
    }
    const partes = new Set();
    for (const p of m.prismas) {
        if (!p.caminhos.length) continue;
        const posicoes = extrudar(G.paraFormas(p.caminhos), p.z0, p.z1, p.giro);
        if (!posicoes.length) continue;
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(posicoes, 3));
        geo.computeVertexNormals();
        const malha = new THREE.Mesh(geo, p.fantasma ? materialFantasma : materiais[p.parte]);
        if (p.fantasma) { malha.userData.fantasma = true; malha.renderOrder = 1; }
        malha.userData.grupo = p.nome.replace(/ \(.*\)$/, '');
        malha.userData.objeto = p.objeto || 'principal';
        malha.userData.arrastarNome = !!p.arrastarNome;
        modelo.add(malha);
        partes.add(p.parte);
    }
    for (const s of m.stl) {
        const e = enfeites[s.indice];
        const malha = new THREE.Mesh(e.geometria, materiais.enfeites);
        malha.scale.set(s.sxy, s.sxy, s.sz);
        malha.rotation.z = s.giro * Math.PI / 180;
        malha.position.set(s.x, s.y, 0);
        malha.userData = { grupo: s.nome, objeto: s.objeto || 'principal', compartilhada: true };
        modelo.add(malha);
        partes.add('enfeites');
    }
    ultimasPartes = ['letra', 'nome', 'fundo', 'enfeites', 'base'].filter(p => partes.has(p));
    montarLegenda(ultimasPartes);

    // estado
    const selo = $('#selo-pecas');
    if (m.aviso) {
        selo.className = 'selo alerta'; selo.textContent = m.aviso;
    } else if (m.pecas === 1) {
        selo.className = 'selo ok'; selo.textContent = '✓ Peça única';
        selo.title = 'Tudo está ligado: imprime como uma peça só.';
    } else {
        selo.className = 'selo alerta'; selo.textContent = `⚠ ${m.pecas} peças separadas`;
        selo.title = 'Algum pedaço está solto. Aproxime as partes, ou deixe os enfeites como "Colado na letra".';
    }
    const med = $('#medidas');
    if (m.caixa) {
        const ct = m.caixaTotal || m.caixa;
        const grande = ct.l > 256 || ct.a > 256 || m.caixa.z > 256;
        let txt = `${m.caixa.l.toFixed(0)} × ${m.caixa.a.toFixed(0)} × ${m.caixa.z.toFixed(1)} mm` + (grande ? '  ·  maior que a mesa da A1 (256 mm)' : '');
        const virgula = v => String(+v.toFixed(2)).replace('.', ',');
        if (m.encaixe && m.encaixe.nome) {
            txt += m.encaixe.pecas === 1 ? '  ·  + nome inteiro ao lado' : `  ·  + nome ao lado em ${m.encaixe.pecas} pedaços`;
            txt += m.encaixe.semLacuna ? '  ·  o nome está fora da letra: sem lacuna'
                : ` (lacuna ${virgula(m.encaixe.prof)} mm de fundo, folga ${virgula(m.encaixe.folga)} mm)`;
        } else if (m.encaixe) txt += m.encaixe.pecas
            ? `  ·  + ${m.encaixe.pecas} ${m.encaixe.pecas === 1 ? 'peça' : 'peças'} de encaixe ao lado (folga ${String(m.encaixe.folga).replace('.', ',')} mm)`
            : '  ·  folga grande demais: as letras de encaixe sumiram';
        if (m.base) txt += `  ·  + base ${m.base.largura.toFixed(0)} × ${m.base.profundidade.toFixed(0)} × ${String(+m.base.altura.toFixed(1)).replace('.', ',')} mm embaixo`
            + (m.base.ajustouLargura || m.base.ajustouProf ? ' (aumentei para caber o pé da letra)' : '');
        med.textContent = txt;
        med.classList.toggle('grande', grande || (m.encaixe && !m.encaixe.pecas));
    }
    // reenquadra na primeira vez e ao trocar de estilo (o Encaixe põe o nome ao lado)
    // a mesa da prévia fica centrada no conjunto, como o 3MF põe na A1
    // (mesma conta do exportar.js: só as peças reais, sem a prévia transparente)
    const cxReal = new THREE.Box3();
    for (const c of modelo.children) if (!c.userData.fantasma) cxReal.expandByObject(c);
    if (!cxReal.isEmpty()) for (const o of [mesa, grade, bordaMesa])
        o.position.set((cxReal.min.x + cxReal.max.x) / 2, (cxReal.min.y + cxReal.max.y) / 2, o.position.z);
    const reenquadrar = !ultimaCaixa || P.modo !== ultimoModo;
    if (m.caixa) ultimaCaixa = m.caixaTotal || m.caixa;
    if (reenquadrar && m.caixa) { ultimoModo = P.modo; vista(document.querySelector('.vistas button.ativo')?.dataset.vista || '3d'); }
    $('#btn-stl').disabled = $('#btn-3mf').disabled = !modelo.children.length;
    ultimoModelo = m;
}
let ultimoModelo = null, ultimoModo = null, ultimasPartes;

// =====================================================================
//  Atualização (recalcula a cada mudança, sem travar a tela)
// =====================================================================
let agendado = false, calculando = false, pendente = false;
let fontesBoas = { fonteLetra: PADRAO.fonteLetra, estiloLetra: '', fonteNome: PADRAO.fonteNome, estiloNome: '' };
function agendar() {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(() => { agendado = false; atualizarModelo(); });
}

async function atualizarModelo() {
    if (calculando) { pendente = true; return; }
    calculando = true;
    const indicador = $('#carregando');
    const timer = setTimeout(() => indicador.classList.add('visivel'), 200);
    try {
        const eL = estiloEscolhido(P.fonteLetra, P.estiloLetra);
        const eN = estiloEscolhido(P.fonteNome, P.estiloNome);
        if (!eL || !eN) throw new Error('nenhuma fonte disponível');
        // fonte que não abre: avisa e volta para a última que funcionou
        let servidorFechado = false;
        const pegar = id => carregarFonte(id).catch(e => { if (e.servidor) servidorFechado = true; return null; });
        const fl = await pegar(eL.id);
        const fn = await pegar(eN.id);
        if (servidorFechado) {
            aviso('A fonte não carregou. Recarregue a página (F5).');
        } else if (!fl || !fn) {
            const qual = !fl ? P.fonteLetra : P.fonteNome;
            if (!fl) { P.fonteLetra = fontesBoas.fonteLetra; P.estiloLetra = fontesBoas.estiloLetra; }
            if (!fn) { P.fonteNome = fontesBoas.fonteNome; P.estiloNome = fontesBoas.estiloNome; }
            salvar();
            seletoresFonte.forEach(f => f());
            aviso(`O arquivo da fonte "${qual}" está com defeito e não abriu. Voltei para a anterior.`);
            pendente = true;
        } else {
            fontesBoas = { fonteLetra: P.fonteLetra, estiloLetra: P.estiloLetra, fonteNome: P.fonteNome, estiloNome: P.estiloNome };
            const m = G.gerarModelo(P, { letra: fl, nome: fn }, enfeites, desenhoFundo);
            construirCena(m);
        }
    } catch (e) {
        console.error(e);
        aviso('Ops: ' + e.message);
    }
    clearTimeout(timer);
    indicador.classList.remove('visivel');
    calculando = false;
    if (pendente) { pendente = false; agendar(); }
}

// =====================================================================
//  Downloads
// =====================================================================
// separa as malhas em objetos ('principal' = a peça; 'encaixe' = letras soltas) e partes
function coletarObjetos() {
    modelo.updateMatrixWorld(true);
    const objetos = new Map();
    for (const malha of modelo.children) {
        if (malha.userData.fantasma) continue;   // prévia, não vai para o arquivo
        let g = malha.geometry;
        if (g.index) g = g.toNonIndexed();
        const pos = g.attributes.position.clone();
        pos.applyMatrix4(malha.matrixWorld);
        const obj = malha.userData.objeto || 'principal';
        const nome = malha.userData.grupo || 'Parte';
        if (!objetos.has(obj)) objetos.set(obj, new Map());
        const grupos = objetos.get(obj);
        if (!grupos.has(nome)) grupos.set(nome, []);
        grupos.get(nome).push(pos.array);
    }
    const ordem = c => c === 'principal' ? 0 : c === 'encaixe' ? 1 : c === 'base' ? 1.5 : 2 + parseInt(c.replace(/\D/g, '') || '0', 10);
    return [...objetos].sort((a, b) => ordem(a[0]) - ordem(b[0])).map(([chave, grupos]) => ({
        chave,
        nome: chave === 'encaixe' ? (P.modo === 'encaixe' ? `Nome - ${P.nome}` : `Letras de encaixe - ${P.nome}`)
            : chave === 'base' ? `Base - Letra ${P.letra}`
            : chave.startsWith('enfeite') ? `Enfeite ${+chave.slice(7) + 1} (separado)` : `Letra ${P.letra} - ${P.nome}`,
        partes: [...grupos].map(([nome, arrays]) => {
            const total = arrays.reduce((s, a) => s + a.length, 0);
            const posicoes = new Float32Array(total);
            let o = 0;
            for (const a of arrays) { posicoes.set(a, o); o += a.length; }
            return { nome, posicoes };
        }),
    }));
}

function nomeArquivo(ext, sufixo = '') {
    const base = `Letra_${P.letra}_${P.nome}${sufixo}`.trim().replace(/[^\p{L}\p{N}_-]+/gu, '_').replace(/_+/g, '_');
    return `${base}.${ext}`;
}

function avisarSeSolto(extra = '') {
    if (ultimoModelo && ultimoModelo.pecas > 1)
        aviso(`Atenção: o modelo tem ${ultimoModelo.pecas} peças separadas. Baixei mesmo assim.`);
    else aviso('Arquivo baixado! Abra no Bambu Studio.' + extra, true);
}

const SUFIXO = c => c === 'principal' ? (P.modo === 'encaixe' ? '_letra' : '_peca') : c === 'encaixe' ? (P.modo === 'encaixe' ? '_nome' : '_letras_encaixe') : c === 'base' ? '_base' : '_enfeite_' + (+c.slice(7) + 1);
const descreverSeparados = n => ` Vieram ${n} objetos separados: a peça` + (n > 1 ? ' e as partes para outra cor.' : '.');

$('#btn-stl').onclick = () => {
    const objetos = coletarObjetos();
    if (objetos.length === 1) {
        baixar(stlBinario(objetos[0].partes), nomeArquivo('stl'));
        avisarSeSolto();
    } else {
        // STL não separa objetos: um arquivo para cada (peça, letras de encaixe, enfeites separados)
        objetos.forEach((o, i) => setTimeout(() => baixar(stlBinario(o.partes), nomeArquivo('stl', SUFIXO(o.chave))), i * 600));
        avisarSeSolto(` Foram ${objetos.length} arquivos STL (o Chrome pode pedir para permitir vários downloads).`);
    }
};
$('#btn-3mf').onclick = () => {
    const objetos = coletarObjetos();
    baixar(arquivo3MF(objetos), nomeArquivo('3mf'));
    avisarSeSolto(objetos.length > 1 ? descreverSeparados(objetos.length) : '');
};

// =====================================================================
//  Início
// =====================================================================
async function iniciar() {
    montarPainel();
    montarLegenda();
    try {
        const r = await fetch('/api/fontes');
        FAMILIAS = (await r.json()).familias;
    } catch {
        $('#selo-pecas').className = 'selo alerta';
        $('#selo-pecas').textContent = 'Recarregue a página';
        aviso('Não consegui carregar a lista de fontes. Recarregue a página (F5).');
        return;
    }
    if (!acharFamilia(P.fonteLetra)) P.fonteLetra = (acharFamilia('Archivo Black') || FAMILIAS[0]).nome;
    if (!acharFamilia(P.fonteNome)) P.fonteNome = (acharFamilia('Damion') || FAMILIAS[0]).nome;
    seletoresFonte.forEach(f => f());
    agendar();
}
iniciar();
