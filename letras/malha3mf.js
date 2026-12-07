// malha3mf.js - lê a malha de um arquivo .3mf (inclusive os salvos pelo Bambu Studio,
// que guardam as peças em 3D/Objects/*.model e as ligam por "componentes")
// Devolve um Float32Array de triângulos soltos (x,y,z em mm), já com as posições
// de cada peça aplicadas.
import { lerZip } from './zip.js';

const UNIDADES = { micron: 0.001, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1000 };
const IDENTIDADE = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
const lerMatriz = t => {
    if (!t) return IDENTIDADE;
    const m = t.trim().split(/\s+/).map(Number);
    return m.length === 12 && m.every(Number.isFinite) ? m : IDENTIDADE;
};
// aplica A e depois B (matrizes 3x4 do 3MF, vetor-linha: p' = p·M + t)
function compor(A, B) {
    const C = new Array(12);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
        let s = A[r * 3] * B[c] + A[r * 3 + 1] * B[3 + c] + A[r * 3 + 2] * B[6 + c];
        if (r === 3) s += B[9 + c];
        C[r * 3 + c] = s;
    }
    return C;
}

export async function lerMalha3MF(buf) {
    const arquivos = await lerZip(buf, n => /\.model$/i.test(n));
    if (!arquivos.length) throw new Error('não achei nenhum modelo 3D dentro do 3MF');
    const dec = new TextDecoder();
    const docs = new Map();
    for (const a of arquivos) {
        const doc = new DOMParser().parseFromString(dec.decode(a.dados), 'application/xml');
        if (!doc.getElementsByTagName('parsererror').length) docs.set('/' + a.nome.replace(/^\/+/, ''), doc);
    }
    const principal = [...docs.keys()].find(k => /^\/3D\/3dmodel\.model$/i.test(k)) || [...docs.keys()][0];
    if (!principal) throw new Error('o 3MF está com defeito');

    const objetos = new Map();     // "caminho#id" -> <object>
    for (const [k, d] of docs) for (const o of d.getElementsByTagNameNS('*', 'object')) objetos.set(k + '#' + o.getAttribute('id'), o);
    const escala = UNIDADES[docs.get(principal).documentElement.getAttribute('unit') || 'millimeter'] || 1;

    const saida = [];
    function emitir(caminho, id, M, prof) {
        const o = objetos.get(caminho + '#' + id);
        if (!o || prof > 16) return;
        const malha = o.getElementsByTagNameNS('*', 'mesh')[0];
        if (malha) {
            const vs = malha.getElementsByTagNameNS('*', 'vertex');
            const v = new Float64Array(vs.length * 3);
            for (let i = 0; i < vs.length; i++) {
                const x = +vs[i].getAttribute('x'), y = +vs[i].getAttribute('y'), z = +vs[i].getAttribute('z');
                v[i * 3] = (x * M[0] + y * M[3] + z * M[6] + M[9]) * escala;
                v[i * 3 + 1] = (x * M[1] + y * M[4] + z * M[7] + M[10]) * escala;
                v[i * 3 + 2] = (x * M[2] + y * M[5] + z * M[8] + M[11]) * escala;
            }
            for (const t of malha.getElementsByTagNameNS('*', 'triangle')) {
                for (const nome of ['v1', 'v2', 'v3']) {
                    const k = +t.getAttribute(nome) * 3;
                    saida.push(v[k], v[k + 1], v[k + 2]);
                }
            }
        }
        for (const c of o.getElementsByTagNameNS('*', 'component')) {
            let p = c.getAttribute('p:path') || caminho;
            if (!p.startsWith('/')) p = '/' + p;
            emitir(p, c.getAttribute('objectid'), compor(lerMatriz(c.getAttribute('transform')), M), prof + 1);
        }
    }
    const itens = [...docs.get(principal).getElementsByTagNameNS('*', 'item')];
    if (itens.length) for (const it of itens) emitir(principal, it.getAttribute('objectid'), lerMatriz(it.getAttribute('transform')), 0);
    else for (const k of objetos.keys()) if (k.startsWith(principal + '#')) emitir(principal, k.split('#')[1], IDENTIDADE, 0);
    if (!saida.length) throw new Error('o 3MF não tem nenhuma malha');
    return new Float32Array(saida);
}
