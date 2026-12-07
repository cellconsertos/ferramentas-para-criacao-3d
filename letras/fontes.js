// fontes.js - abre arquivos de fonte com o opentype.js, contornando defeitos comuns
// e lendo fontes compactadas em .zip (como vêm dos sites de fontes).
import opentype from './vendor/opentype.module.js';
import { lerZip } from './zip.js';

// testa se a fonte desenha de verdade
function conferir(f) {
    f.getPath('Aa', 0, 0, 100);
    return f;
}

// cópia do arquivo sem algumas tabelas (o diretório é reescrito; o resto fica igual)
function semTabelas(buf, tags) {
    const b = new Uint8Array(buf.slice(0));
    const dv = new DataView(b.buffer);
    const n = dv.getUint16(4);
    const manter = [];
    for (let i = 0; i < n; i++) {
        const o = 12 + 16 * i;
        const tag = String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3]);
        if (!tags.includes(tag)) manter.push(b.slice(o, o + 16));
    }
    dv.setUint16(4, manter.length);
    manter.forEach((e, i) => b.set(e, 12 + 16 * i));
    return b.buffer;
}

// fontes de símbolos (cmap 3,0): trata como Unicode e copia F0xx -> xx
function cmapSimbolo(buf) {
    const b = new Uint8Array(buf.slice(0));
    const dv = new DataView(b.buffer);
    const n = dv.getUint16(4);
    for (let i = 0; i < n; i++) {
        const o = 12 + 16 * i;
        if (String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3]) !== 'cmap') continue;
        const ini = dv.getUint32(o + 8), qtd = dv.getUint16(ini + 2);
        for (let k = 0; k < qtd; k++) {
            const r = ini + 4 + 8 * k;
            // 3,0 = símbolos; 3,2..6 = codificações asiáticas antigas (o ASCII é igual)
            const enc = dv.getUint16(r + 2);
            if (dv.getUint16(r) === 3 && enc !== 1 && enc !== 10) dv.setUint16(r + 2, 1);
        }
    }
    return b.buffer;
}
function ajustarSimbolo(f) {
    const mapa = f.tables.cmap && f.tables.cmap.glyphIndexMap;
    if (mapa) for (let c = 0x20; c <= 0xFF; c++)
        if (mapa[c] === undefined && mapa[0xF000 + c] !== undefined) mapa[c] = mapa[0xF000 + c];
    return f;
}

export function lerFonte(buf) {
    const tentativas = [
        () => opentype.parse(buf),
        // tabelas de ligaduras/kerning com defeito: a fonte funciona sem elas
        () => opentype.parse(semTabelas(buf, ['GSUB', 'GPOS', 'GDEF', 'kern'])),
        () => ajustarSimbolo(opentype.parse(cmapSimbolo(buf))),
        () => ajustarSimbolo(opentype.parse(cmapSimbolo(semTabelas(buf, ['GSUB', 'GPOS', 'GDEF', 'kern'])))),
    ];
    let primeiroErro;
    for (const t of tentativas) {
        try { return conferir(t()); } catch (e) { primeiroErro ??= e; }
    }
    throw primeiroErro;
}

// ---------------------------------------------------------------- .zip
// devolve [{ nome, dados: ArrayBuffer }] com os arquivos de fonte de dentro do zip
export async function fontesDoZip(buf) {
    const itens = await lerZip(buf, n => /\.(ttf|otf|ttc)$/i.test(n) && !/(^|\/)__MACOSX\//.test(n));
    return itens.map(it => ({ nome: it.nome.split('/').pop(), dados: it.dados }));
}
