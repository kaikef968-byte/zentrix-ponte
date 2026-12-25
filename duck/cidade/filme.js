'use strict';
let TAXA_VIDEO = 0; // bits por segundo da copia leve; 0 = qualidade cheia
/* Filme do episódio: lê EP (episodio.js), monta cada cena, põe a legenda, faz a trilha e exporta o MP4.
   Todo quadro depende só do tempo t: o render é sempre igual. */

const FPS = 30, DURACAO = EP.duracao, QUADROS = Math.round(FPS * DURACAO), NUNCA = 1e6;
const pulso = (a, b, c, d, t) => suave(a, b, t) * (1 - suave(c, d, t));

// ---------- contagem e legenda, desenhadas por cima ----------
let tela2d, cena3d, atual = -1;
function letreiros(t) {
  const g = tela2d, e = LARG / 1080; g.setTransform(e, 0, 0, e, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (EP.contagem && t >= EP.contagem[0] && t < EP.contagem[2]) { // contagem de dez segundos: anel que esvazia e numero que bate a cada segundo
    const [a, b, z] = EP.contagem, q = contados(t), salvo = t >= b, n = 10 - Math.floor(q + 1e-6), u = q % 1 * (b - a) / 9, bate = 1 + (salvo ? 0.2 * Math.exp(-(t - b) * 7) : 0.28 * Math.exp(-u * 8)), cor = salvo ? '#2fae4e' : n > 6 ? '#f0a01c' : n > 3 ? '#f07818' : '#d8261c';
    g.save(); g.globalAlpha = suave(a, a + 0.25, t) * (1 - suave(z - 0.3, z, t)); g.translate(870, 250); g.scale(bate, bate); g.fillStyle = '#fff8e6'; g.beginPath(); g.arc(0, 0, 138, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = '#120c1c'; g.stroke();
    g.lineWidth = 26; g.strokeStyle = '#e2d6bc'; g.beginPath(); g.arc(0, 0, 112, 0, 7); g.stroke(); g.strokeStyle = cor; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 112, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (salvo ? 1 : (10 - q) / 10)); g.stroke();
    g.fillStyle = cor; g.font = `900 ${n > 9 ? 112 : 136}px "Arial Black", Arial, sans-serif`; if (salvo) { g.lineWidth = 26; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-50, 4); g.lineTo(-14, 42); g.lineTo(54, -40); g.stroke(); } else g.fillText(String(n), 0, 8); g.restore();
  }
  legenda(g, t);
}
// legenda pequena no terço inferior: um bloco curto de palavras, com a que está sendo dita destacada
const BLOCOS = []; { let b = []; EP.palavras.forEach((p, i) => { b.push(i); const prox = EP.palavras[i + 1]; if (!prox || b.length === 4 || /[.?!,:;]"?$/.test(p[1]) || prox[0] - p[0] > 1.2) { BLOCOS.push(b); b = []; } }); }
function legenda(g, t) {
  const L = EP.palavras; if (!L.length || t >= DURACAO - 0.02) return;
  let a = 0; while (a + 1 < L.length && L[a + 1][0] <= t + 1e-6) a++;
  const bloco = BLOCOS.find(b => b.includes(a)); let tam = 60; const fonte = () => { g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`; }; fonte();
  const P = bloco.map(i => L[i][1].toUpperCase()), largura = () => g.measureText(P.join(' ')).width; if (largura() > 940) { tam *= 940 / largura(); fonte(); }
  let x = 540 - largura() / 2; g.textAlign = 'left'; g.lineWidth = tam * 0.24; g.strokeStyle = '#120c1c';
  bloco.forEach((i, n) => { g.strokeText(P[n], x, 1480); g.fillStyle = i === a ? '#ff5a48' : '#ffffff'; g.fillText(P[n], x, 1480); x += g.measureText(P[n] + ' ').width; });
  g.textAlign = 'center';
}
// marcador no cenário: a placa 12 mostra o valor do momento
let valorAtual = null;
function marcar(t) {
  if (!EP.marcador) return; let v = EP.marcador.valores[0][1]; for (const [s, x] of EP.marcador.valores) if (s <= t + 1e-6) v = x;
  if (v !== valorAtual) { valorAtual = v; pintarPlacas(EP.marcador.titulo + '|' + v); }
}
function quadro(t) {
  let i = C.findIndex(c => t < c.fim - 1e-6); if (i < 0) i = C.length - 1; const c = C[i];
  if (i !== atual) { atual = i; T.fixaPronta = false; c.placas = false; }
  marcar(t);
  const f = montar(c, Math.max(0, t - c.ini)); desenhar(f.lista, f.cam, t);
  tela2d.setTransform(1, 0, 0, 1, 0, 0); tela2d.drawImage(cena3d, 0, 0); letreiros(t);
}

// ---------- MP4 (H.264) feito aqui mesmo, sem ffmpeg ----------
function montarMP4(am, desc, w, h, fps, som) {
  const u8 = (...a) => new Uint8Array(a), u16 = (...a) => u8(...a.flatMap(x => [x >> 8 & 255, x & 255])), u32 = (...a) => u8(...a.flatMap(x => [x >>> 24, x >> 16 & 255, x >> 8 & 255, x & 255])), txt = s => new TextEncoder().encode(s);
  const junta = l => { const o = new Uint8Array(l.reduce((s, x) => s + x.length, 0)); let k = 0; for (const x of l) { o.set(x, k); k += x.length; } return o; };
  const cx = (n, ...c) => { const d = junta(c); return junta([u32(d.length + 8), txt(n), d]); }, z = n => new Uint8Array(n), esc = 90000, d = esc / fps, tot = am.length * d;
  const matriz = u32(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000), chaves = am.map((a, i) => a.chave ? i + 1 : 0).filter(Boolean);
  const avc1 = cx('avc1', z(6), u16(1), z(16), u16(w, h), u32(0x480000, 0x480000, 0), u16(1), z(32), u16(24, 0xffff), cx('avcC', desc), cx('colr', txt('nclx'), u16(1, 1, 1), u8(0)));
  // video e som intercalados de 1 em 1 segundo, para tocar bem em qualquer lugar
  const A = som ? som.q : [], pv = [], pa = [], dados = [], nS = Math.ceil(am.length / fps), corteA = s => s >= nS ? A.length : Math.min(A.length, Math.round(s * 48000 / 1024)); let pos = 0;
  for (let s = 0; s < nS; s++) { const v = am.slice(s * fps, (s + 1) * fps).map(a => a.d), a = A.slice(corteA(s), corteA(s + 1)); pv.push([pos, v.length]); for (const x of v) { dados.push(x); pos += x.length; } if (a.length) { pa.push([pos, a.length]); for (const x of a) { dados.push(x); pos += x.length; } } }
  const stsc = p => cx('stsc', u32(0, p.length, ...p.flatMap((c, i) => [i + 1, c[1], 1]))), stco = (p, off) => cx('stco', u32(0, p.length, ...p.map(c => c[0] + off))), tab = l => { const r = []; for (const n of l) r.push(u32(n)); return junta(r); };
  const trilhaSom = off => { if (!A.length) return z(0); const D = som.desc, n = A.length * 1024;
    const esds = cx('esds', u32(0), u8(3, 23 + D.length, 0, 2, 0, 4, 15 + D.length, 0x40, 0x15, 0, 0, 0), u32(192000, 128000), u8(5, D.length), D, u8(6, 1, 2));
    return cx('trak', cx('tkhd', u32(3, 0, 0, 2, 0, tot, 0, 0, 0, 0x01000000), matriz, u32(0, 0)), cx('edts', cx('elst', u32(0, 1, tot, som.atraso || 0, 0x10000))),
      cx('mdia', cx('mdhd', u32(0, 0, 0, 48000, n), u16(0x55c4, 0)), cx('hdlr', u32(0, 0), txt('soun'), z(12), txt('Voz\0')),
        cx('minf', cx('smhd', u32(0, 0)), cx('dinf', cx('dref', u32(0, 1), cx('url ', u32(1)))),
          cx('stbl', cx('stsd', u32(0, 1), cx('mp4a', z(6), u16(1), z(8), u16(2, 16, 0, 0), u32(48000 * 65536), esds)), cx('stts', u32(0, 1, A.length, 1024)), stsc(pa), cx('stsz', u32(0, 0, A.length), tab(A.map(a => a.length))), stco(pa, off))))); };
  const ftyp = cx('ftyp', txt('isom'), u32(512), txt('isomiso2avc1mp41'));
  const moov = off => cx('moov', cx('mvhd', u32(0, 0, 0, esc, tot, 0x10000), u16(0x100), z(10), matriz, z(24), u32(3)),
    cx('trak', cx('tkhd', u32(3, 0, 0, 1, 0, tot, 0, 0, 0, 0), matriz, u32(w * 65536, h * 65536)),
      cx('mdia', cx('mdhd', u32(0, 0, 0, esc, tot), u16(0x55c4, 0)), cx('hdlr', u32(0, 0), txt('vide'), z(12), txt('Duck\0')),
        cx('minf', cx('vmhd', u32(1, 0, 0)), cx('dinf', cx('dref', u32(0, 1), cx('url ', u32(1)))),
          cx('stbl', cx('stsd', u32(0, 1), avc1), cx('stts', u32(0, 1, am.length, d)), cx('stss', u32(0, chaves.length, ...chaves)), stsc(pv), cx('stsz', u32(0, 0, am.length), tab(am.map(a => a.d.length))), stco(pv, off))))), trilhaSom(off));
  const off = ftyp.length + moov(0).length + 8; return new Blob([ftyp, moov(off), u32(pos + 8), txt('mdat'), ...dados], { type: 'video/mp4' });
}
async function exportar(cv, aviso, total = QUADROS, gpu = false, som = null) {
  if (!window.VideoEncoder) throw new Error('Este navegador não tem WebCodecs. Use Chrome ou Edge atualizado.');
  let desc = null, erro = null, ult = -1; const am = [], base = { codec: 'avc1.640028', width: LARG, height: ALT, bitrate: TAXA_VIDEO || Math.round(8e6 * Math.max(0.3, LARG * ALT / (1080 * 1920))), framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } };
  let cfg = null; for (const hw of [...(gpu ? ['prefer-hardware'] : []), 'prefer-software', 'no-preference']) for (const codec of ['avc1.640028', 'avc1.4d0028', 'avc1.420028']) if (!cfg) { const c = { ...base, codec, hardwareAcceleration: hw }; if ((await VideoEncoder.isConfigSupported(c).catch(() => ({}))).supported) cfg = c; }
  if (!cfg) throw new Error('Nenhum codificador H.264 disponível neste navegador.');
  const enc = new VideoEncoder({ error: e => erro = e, output: (c, m) => { if (m && m.decoderConfig && m.decoderConfig.description) { const x = m.decoderConfig.description; desc = new Uint8Array(ArrayBuffer.isView(x) ? x.buffer.slice(x.byteOffset, x.byteOffset + x.byteLength) : x.slice(0)); } if (c.timestamp <= ult) erro = new Error('Quadros fora de ordem'); ult = c.timestamp; const d = new Uint8Array(c.byteLength); c.copyTo(d); am.push({ d, chave: c.type === 'key' }); } });
  enc.configure(cfg);
  for (let i = 0; i < total; i++) {
    if (erro) throw erro; quadro(i / FPS); const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); enc.encode(f, { keyFrame: i % (TAXA_VIDEO ? 3 * FPS : FPS) === 0 }); f.close();
    await aviso(i + 1); while (enc.encodeQueueSize > 3) await new Promise(r => setTimeout(r, 1));
  }
  await enc.flush(); if (erro) throw erro; if (am.length !== total) throw new Error(`Saíram ${am.length} de ${total} quadros`); return montarMP4(am, desc, LARG, ALT, FPS, som);
}

// ---------- página ----------
(async () => {
  const cv = document.getElementById('tela'), info = document.getElementById('info'), arg = new URLSearchParams(location.search), auto = arg.has('render') || arg.has('quadros');
  const manda = (rota, corpo) => fetch(rota, { method: 'POST', body: corpo }).then(r => { if (!r.ok) throw new Error('Servidor respondeu ' + r.status); });
  try {
    TAXA_VIDEO = parseFloat(arg.get('taxa')) || 0; const esc = parseFloat(arg.get('escala')) || 1; cv.width = Math.round(1080 * esc / 2) * 2; cv.height = Math.round(1920 * esc / 2) * 2;
    cena3d = document.createElement('canvas'); cena3d.width = cv.width; cena3d.height = cv.height; tela2d = cv.getContext('2d', { alpha: false });
    conferirAbertura(C); // os 3 primeiros segundos tem que ser uma abertura nova (aberturas.js)
    conferirRitmo(C);
    iniciarMotor(cena3d); montarCidade(); montarDuck(); montarElenco(); montarLugares(); montarObjetos();
    if (arg.has('analise')) {
      const b = await lerNarracao(), i = pausas(misturar(b)), r = alinhar(EP.palavras.map(p => p[1]), i);
      await manda('/log', JSON.stringify({ dur: i.dur, voz: i.voz, fundo: i.fundo, corte: i.corte, pausas: i.P.map(p => [p[0], +(p[1] - p[0]).toFixed(2)]), trechos: r.erros, custo: r.custo, t: r.t.map(v => +v.toFixed(3)) })); return void await manda('/fim', 'ok');
    }
    if (arg.has('quadros')) {
      if (arg.get('quadros') === 'cenas') { const ponto = parseFloat(arg.get('ponto')) || 0.6; await manda('/log', C.map(c => [c.cena, c.ini, c.dur.toFixed(1), c.frase].join('|')).join('\n')); arg.set('quadros', C.map(c => (c.ini + c.dur * ponto).toFixed(2)).join(',')); }
      for (const s of arg.get('quadros').split(',')) { quadro(+s); const b = await new Promise(r => cv.toBlob(r, 'image/png')); await manda('/foto?t=' + s, b); }
      return void await manda('/fim', 'ok');
    }
    if (arg.has('render')) {
      const x = gl.getExtension('WEBGL_debug_renderer_info'); await manda('/log', 'Desenhando com: ' + (x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'WebGL2'));
      const total = Math.min(QUADROS, Math.round((parseFloat(arg.get('segundos')) || DURACAO) * FPS)), voz = await lerNarracao(), Vz = voz ? volume(misturar(voz)) : null, mix_ = sonorizar(Vz && Vz.y, total / FPS, C), som = await codificarSom(mix_.y, total / FPS);
      if (Vz) await manda('/log', `Volume da voz: ${Vz.antes.toFixed(1)} -> ${Vz.depois.toFixed(1)} LUFS`); await manda('/log', voz ? 'Com narração, cama de som e efeitos' : 'Sem narração: só cama de som e efeitos');
      await manda('/log', `Efeitos: ${mix_.efeitos.length} (${(mix_.efeitos.length / (total / FPS) * 60).toFixed(1)} por minuto). Silêncio: ${(silencio(mix_.y) * 100).toFixed(1)}%`); await manda('/log', resumoRitmo(C));
      const v = await exportar(cv, async n => { if (n % 30 === 0 || n === total) await manda('/log', `quadro ${n}/${total}`); }, total, arg.has('gpu'), som); await manda('/video', v); await manda('/log', await conferirSom(v, mix_.y));  return void await manda('/fim', 'ok');
    }
    let ocupado = false, ini = performance.now();
    const gira = () => { if (!ocupado) quadro(((performance.now() - ini) / 1000) % DURACAO); requestAnimationFrame(gira); }; gira(); info.textContent = 'Prévia ao vivo';
    document.getElementById('baixar').onclick = async () => {
      if (ocupado) return; ocupado = true;
      try { const v = await exportar(cv, async n => { info.textContent = `Gerando ${n} de ${QUADROS}`; }), a = document.createElement('a'); a.href = URL.createObjectURL(v); a.download = EP.nome + '.mp4'; a.click(); info.textContent = 'Vídeo pronto'; } catch (e) { info.textContent = 'Erro: ' + e.message; }
      ocupado = false; ini = performance.now();
    };
  } catch (e) { info.textContent = 'Erro: ' + e.message; if (auto) await manda('/erro', String(e.stack || e)); }
})();
