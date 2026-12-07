// Versão para a internet (GitHub Pages): não existe o servidor local
// ("Abrir gerador.bat"), então este arquivo faz o papel dele dentro do
// navegador. A página do gerador (app.js) fica igual à versão local.
//  - /api/fontes          -> lista das fontes que vêm junto (escrita abaixo
//                            pelo preparar_publico.js)
//                            + as que a pessoa adicionou nesta visita
//  - /api/fonte/<id>      -> o arquivo da fonte (fontes/<arquivo>)
//  - /api/fontes/adicionar-> a fonte escolhida fica só neste navegador
//                            (nada é enviado para lugar nenhum)
import { lerFonte } from './fontes.js';

const fetchOriginal = window.fetch.bind(window);
const base = new URL('./', document.baseURI);
// { familias: [{nome, estilos:[{estilo,id}]}], arquivos: {id: 'arquivo.ttf'} }
const LISTA = {"familias":[{"nome":"Alfa Slab One","estilos":[{"estilo":"Regular","id":"alfaslabone"}]},{"nome":"Allura","estilos":[{"estilo":"Regular","id":"allura"}]},{"nome":"Archivo Black","estilos":[{"estilo":"Regular","id":"archivoblack"}]},{"nome":"Bowlby One","estilos":[{"estilo":"Regular","id":"bowlbyone"}]},{"nome":"Damion","estilos":[{"estilo":"Regular","id":"damion"}]},{"nome":"Dancing Script","estilos":[{"estilo":"Bold","id":"dancingscript"}]},{"nome":"Great Vibes","estilos":[{"estilo":"Regular","id":"greatvibes"}]},{"nome":"Kaushan Script","estilos":[{"estilo":"Regular","id":"kaushanscript"}]},{"nome":"Lobster","estilos":[{"estilo":"Regular","id":"lobster"}]},{"nome":"Pacifico","estilos":[{"estilo":"Regular","id":"pacifico"}]},{"nome":"Sacramento","estilos":[{"estilo":"Regular","id":"sacramento"}]},{"nome":"Satisfy","estilos":[{"estilo":"Regular","id":"satisfy"}]},{"nome":"Yellowtail","estilos":[{"estilo":"Regular","id":"yellowtail"}]}],"arquivos":{"alfaslabone":"AlfaSlabOne-Regular.ttf","allura":"Allura-Regular.ttf","archivoblack":"ArchivoBlack-Regular.ttf","bowlbyone":"BowlbyOne-Regular.ttf","damion":"Damion-Regular.ttf","dancingscript":"DancingScript-Regular.ttf","greatvibes":"GreatVibes-Regular.ttf","kaushanscript":"KaushanScript-Regular.ttf","lobster":"Lobster-Regular.ttf","pacifico":"Pacifico-Regular.ttf","sacramento":"Sacramento-Regular.ttf","satisfy":"Satisfy-Regular.ttf","yellowtail":"Yellowtail-Regular.ttf"}};
const lista = Promise.resolve(LISTA);
const adicionadas = new Map();   // id -> { familia, estilo, dados (ArrayBuffer) }

const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

async function familias() {
    const l = await lista;
    const mapa = new Map(l.familias.map(f => [f.nome.toLowerCase(), { nome: f.nome, estilos: f.estilos.map(e => ({ estilo: e.estilo, id: e.id })) }]));
    for (const [id, f] of adicionadas) {
        const chave = f.familia.toLowerCase();
        if (!mapa.has(chave)) mapa.set(chave, { nome: f.familia, estilos: [] });
        const fam = mapa.get(chave);
        if (!fam.estilos.some(e => e.estilo.toLowerCase() === f.estilo.toLowerCase())) fam.estilos.push({ estilo: f.estilo, id });
    }
    return [...mapa.values()].sort((a, b) => a.nome.localeCompare(b.nome, 'pt', { sensitivity: 'base' }));
}

async function arquivoDaFonte(id) {
    if (adicionadas.has(id)) return adicionadas.get(id).dados;
    const l = await lista;
    const arq = l.arquivos[id];
    if (!arq) return null;
    const r = await fetchOriginal(new URL('fontes/' + arq, base));
    return r.ok ? r.arrayBuffer() : null;
}

const nomeDe = (f, chave) => (f.names[chave] && (f.names[chave].en || Object.values(f.names[chave])[0])) || '';

window.fetch = async (entrada, opcoes = {}) => {
    const url = typeof entrada === 'string' ? entrada : entrada.url;
    const caminho = url.startsWith('/api/') ? url : null;
    if (!caminho) return fetchOriginal(entrada, opcoes);

    if (caminho === '/api/fontes') return json({ familias: await familias() });

    const m = caminho.match(/^\/api\/fonte\/([\w-]+)$/);
    if (m) {
        const dados = await arquivoDaFonte(m[1]);
        return dados ? new Response(dados) : new Response('não encontrado', { status: 404 });
    }

    if (caminho === '/api/fontes/adicionar') {
        const nome = decodeURIComponent((opcoes.headers && opcoes.headers['X-Nome-Arquivo']) || 'fonte');
        if (/\.ttc$/i.test(nome)) return json({ erro: 'arquivos .ttc não funcionam aqui; use .ttf ou .otf' }, 400);
        try {
            const dados = opcoes.body;
            const f = lerFonte(dados);
            const familia = nomeDe(f, 'fontFamily') || nome.replace(/\.[^.]+$/, '');
            const estilo = nomeDe(f, 'fontSubfamily') || 'Regular';
            const id = 'local-' + (adicionadas.size + 1);
            adicionadas.set(id, { familia, estilo, dados });
            return json({ novas: [{ familia, estilo }], familias: await familias() });
        } catch (e) {
            return json({ erro: 'a fonte não abriu (' + e.message + ')' }, 400);
        }
    }
    return new Response('não encontrado', { status: 404 });
};

// prévias das fontes na lista: o app pede url(/api/fonte/<id>)
const FontFaceOriginal = window.FontFace;
window.FontFace = class extends FontFaceOriginal {
    constructor(familia, fonte, desc) {
        const m = typeof fonte === 'string' && fonte.match(/^url\(\/api\/fonte\/([\w-]+)\)$/);
        if (m && adicionadas.has(m[1])) fonte = adicionadas.get(m[1]).dados;
        else if (m) fonte = `url(${new URL('fontes/' + (LISTA.arquivos[m[1]] || 'nada'), base)})`;
        super(familia, fonte, desc);
    }
};
