// zip.js - lê arquivos .zip (e .3mf, que é um zip) direto no navegador
// devolve [{ nome, dados: ArrayBuffer }] dos arquivos que passarem no filtro
export async function lerZip(buf, filtro = () => true) {
    const dv = new DataView(buf), b = new Uint8Array(buf);
    let fim = -1;
    for (let i = b.length - 22; i >= Math.max(0, b.length - 65557); i--)
        if (dv.getUint32(i, true) === 0x06054b50) { fim = i; break; }
    if (fim < 0) throw new Error('arquivo compactado inválido');
    const total = dv.getUint16(fim + 10, true);
    let p = dv.getUint32(fim + 16, true);
    const saida = [];
    const dec = new TextDecoder();
    for (let k = 0; k < total; k++) {
        if (dv.getUint32(p, true) !== 0x02014b50) break;
        const metodo = dv.getUint16(p + 10, true), tamC = dv.getUint32(p + 20, true);
        const nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
        const local = dv.getUint32(p + 42, true);
        const nome = dec.decode(b.subarray(p + 46, p + 46 + nl));
        p += 46 + nl + el + cl;
        if (nome.endsWith('/') || !filtro(nome)) continue;
        const ini = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
        const comp = b.slice(ini, ini + tamC);
        let dados;
        if (metodo === 0) dados = comp.buffer;
        else if (metodo === 8) dados = await new Response(new Blob([comp]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
        else continue;
        saida.push({ nome, dados });
    }
    return saida;
}
