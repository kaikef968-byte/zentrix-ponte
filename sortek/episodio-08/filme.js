'use strict';
let TAXA_VIDEO = 0; // bits por segundo da copia leve; 0 = qualidade cheia
/* Filme do episódio: lê EP (episodio.js), monta cada cena, põe carimbo e legenda e exporta o MP4.
   Todo quadro depende só do tempo t: o render é sempre igual. */

const FPS = 30, DURACAO = EP.duracao, QUADROS = Math.round(FPS * DURACAO), NUNCA = 1e6;
const pulso = (a, b, c, d, t) => suave(a, b, t) * (1 - suave(c, d, t));

// ---------- Sortek: um jeito de atuar por ação ----------
function pose(acao, t, dur) {
  const pisca = Math.max(0, 1 - Math.abs((t + 0.6) % 2.7 - 1.3) / 0.09), resp = Math.sin(t * 2.6);
  const p = {
    x: 0, z: 0, y: 0, giro: 0.05 * Math.sin(t * 0.9), achata: 1, inclina: 0, ginga: 0, respira: resp * 0.006, pE: 0, pD: 0, abre: 0.08, bE: [0, 0.27 + resp * 0.02], bD: [0, 0.27 - resp * 0.02], ergueE: 0, ergueD: 0,
    cab: [0, 0.08 * Math.sin(t * 1.3), 0.02 * resp], coroa: [-0.02, 0.05, 0.15, 0.02, 0.05], pisca, olhar: [0.25 * Math.sin(t * 1.1), 0], susto: 0, aflito: 0.6, sorriso: 0.95, boca: 0, vento: 0.08 + 0.05 * Math.sin(t * 1.3), sobe: 0, no: 0.06 * Math.sin(t * 3), carga: null
  };
  const anda = (vel, amp) => { const s = Math.sin(t * vel) * amp; p.pE = s; p.pD = -s; p.bE[0] = -s; p.bD[0] = s; p.y = -4.1 * (1 - Math.cos(s)); p.ginga = Math.cos(t * vel) * 0.03; p.vento = 0.45; };
  if (acao === 'andar') { anda(6.5, 0.5); p.z = mix(-5, 1.5, lim(t / dur, 0, 1)); }
  else if (acao === 'triste') { p.cab = [0.3, 0.12 * Math.sin(t * 0.9), 0.05]; p.olhar = [0.1 * Math.sin(t), -0.7]; p.aflito = 1.1; p.sorriso = 0.45; p.inclina = 0.08; p.bE[1] = p.bD[1] = 0.12; }
  else if (acao === 'nao') { p.cab = [0.02, 0.38 * Math.sin(t * 5.5) * pulso(0.2, 0.5, dur - 0.5, dur, t), 0]; p.bE = [-1.15, -0.32]; p.bD = [-1.15, -0.32]; p.aflito = 0.2; p.sorriso = 0.6; p.abre = 0.13; }
  else if (acao === 'feliz') { const c = (t + 0.3) % 1.5, j = lim((c - 0.35) / 0.75, 0, 1), alto = 4 * j * (1 - j), ag = pulso(0.05, 0.28, 0.3, 0.4, c); p.y = alto * 2.2; p.achata = 1 - ag * 0.14; p.bE = [0, 0.4 + 2.1 * suave(0, 0.3, t)]; p.bD = [0, 0.4 + 2.1 * suave(0, 0.3, t)]; p.ergueE = p.ergueD = suave(0, 0.3, t); p.boca = 0.9; p.aflito = -0.3; p.sorriso = 1.05; p.sobe = alto * 0.5; p.coroa[1] += alto * 0.4; p.abre = 0.12; }
  else if (acao === 'agachar') { const k = suave(0, 0.5, t); p.inclina = 0.42 * k; p.achata = 1 - 0.1 * k; p.bE = [-0.95 * k + 0.12 * Math.sin(t * 7), 0.05]; p.bD = [-0.95 * k - 0.12 * Math.sin(t * 7), 0.05]; p.cab[0] = 0.18 * k; p.olhar = [0, -0.7]; p.aflito = 0.9; p.sorriso = 0.7; }
  else if (acao === 'carregar') { anda(5.5, 0.32); p.z = mix(-3, 1, lim(t / dur, 0, 1)); p.bE = [-1.25, -0.12]; p.bD = [-1.25, -0.12]; p.aflito = 0.4; p.vento = 0.3; }
  else if (acao === 'pedras' || acao === 'pedrascolo') { const n = 4, k = lim(t / dur, 0, 0.999) * n, i = Math.floor(k), f = suave(0.25, 0.85, k - i), v = acao === 'pedras' ? 1 : -1, alto = 4 * f * (1 - f); p.x = v * (-6 + (i + f) * 3); p.y = 1.05 + alto * 1.8; p.giro = v * 0.75; p.pE = 0.6 * alto; p.pD = -0.6 * alto; p.sobe = alto * 0.3; p.vento = 0.3; if (v > 0) p.bE[1] = p.bD[1] = 0.5 + alto * 0.9; else { p.bE = [-1.25, -0.12]; p.bD = [-1.25, -0.12]; } p.ergueE = p.ergueD = v > 0 ? alto * 0.4 : 0; }
  else if (acao === 'acenar') { const a = pulso(0.1, 0.5, dur - 0.5, dur, t); p.bD = [0, 0.27 + a * (2.42 + 0.25 * Math.sin(t * 13))]; p.ergueD = a; p.cab[2] = a * 0.09; p.boca = 0.6 * a; p.aflito = 0; p.sorriso = 1.04; }
  return p;
}

// ---------- figurantes ----------
function atuar(tipo, ato, t, i) {
  const s = Math.sin(t * 5 + i * 1.7), r = Math.sin(t * 2.3 + i);
  if (ato === 'aplaudir') return { bE: [1.35, -0.3 + 0.18 * Math.abs(s)], bD: [1.35, -0.3 + 0.18 * Math.abs(s)], y: 0.35 * Math.abs(Math.sin(t * 4 + i)) };
  if (ato === 'gritar') return { bE: [0, 2.4 + 0.25 * s], bD: [0, 2.4 - 0.25 * s], y: 0.25 * Math.abs(s) };
  if (ato === 'apontar') return { bD: [1.45 + 0.08 * s, 0], bE: [0.15, 0.15], ginga: 0.05 * s };
  if (ato === 'oferecer') return { bD: [1.25 + 0.06 * r, 0], bE: [0, 0.2], inclina: 0.06 };
  if (ato === 'chutar') return { pD: -1.0 * pulso(0.5, 0.8, 0.9, 1.3, t % 2.4), bE: [0, 0.8], bD: [0, 0.8], inclina: -0.08 };
  if (ato === 'defender') { const k = suave(0.3, 0.9, t % 2.6) * (1 - suave(1.7, 2.3, t % 2.6)); return { ginga: 0.8 * k, y: 1.6 * k, bE: [0, 0.4 + 2.2 * k], bD: [0, 0.4 + 2.2 * k] }; }
  if (ato === 'cair') { const k = suave(0.2, 0.8, t); return { inclina: 0.5 * k, y: -0.9 * k, pE: -1.3 * k, pD: -1.1 * k, bE: [0.9 * k, 0.2], bD: [0.9 * k, 0.2] }; }
  if (ato === 'triste') return { inclina: 0.12, bE: [0.05, 0.05], bD: [0.05, 0.05], ginga: 0.03 * r };
  return { ginga: 0.025 * r, bE: [0.05 * r, 0.14], bD: [-0.05 * r, 0.14] };
}

// As cenas deste episodio (C e montar) ficam em cenas.js

// ---------- carimbo e legenda, desenhados por cima ----------
let tela2d, cena3d, atual = -1;
function letreiros(t) {
  const g = tela2d, e = LARG / 1080; g.setTransform(e, 0, 0, e, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (EP.carimbo && t < 2.6) {
    const some = 1 - suave(2.2, 2.6, t), bate = 1 + 0.12 * Math.exp(-t * 9) * Math.cos(t * 30); g.save(); g.globalAlpha = some; g.translate(540, 262); g.rotate(-0.07); g.scale(bate, bate);
    let tam = 170, linhas; do { tam -= 6; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`; linhas = ['']; for (const p of EP.carimbo.split(' ')) { const u = linhas.length - 1, n = (linhas[u] + ' ' + p).trim(); if (linhas[u] && g.measureText(n).width > 900) linhas.push(p); else linhas[u] = n; } } while (tam > 60 && (linhas.length > 2 || linhas.some(l => g.measureText(l).width > 900)));
    const w = Math.max(...linhas.map(l => g.measureText(l).width)) + 90, h = linhas.length * tam * 1.1 + 70; g.fillStyle = '#fff8e6'; g.strokeStyle = '#c4201a'; g.lineWidth = 20; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 28); g.fill(); g.stroke();
    g.fillStyle = '#c4201a'; linhas.forEach((l, i) => g.fillText(l, 0, (i - (linhas.length - 1) / 2) * tam * 1.1 + tam * 0.04)); g.restore();
  }
  const L = EP.palavras; let a = 0, b = L.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (L[m][0] <= t + 1e-6) a = m; else b = m - 1; }
  if (L.length && t < DURACAO - 0.02) {
    const pal = L[a][1].toUpperCase(), k = 1 + 0.16 * (1 - suave(0, 0.1, t - L[a][0])); let tam = 78; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`; const lw = g.measureText(pal).width; if (lw > 860) { tam *= 860 / lw; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`; }
    g.save(); g.translate(540, 1430); g.scale(k, k); g.lineWidth = 20; g.strokeStyle = '#120c1c'; g.strokeText(pal, 0, 0); g.fillStyle = '#ffffff'; if (/TREVO|SORTE|SORTEK/.test(pal)) g.fillStyle = '#ffd21f'; g.fillText(pal, 0, 0); g.restore();
  }
}
function quadro(t) {
  let i = C.findIndex(c => t < c.fim - 1e-6); if (i < 0) i = C.length - 1; const c = C[i];
  if (i !== atual) { atual = i; T.fixaPronta = false; c.placas = false; }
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
      cx('mdia', cx('mdhd', u32(0, 0, 0, esc, tot), u16(0x55c4, 0)), cx('hdlr', u32(0, 0), txt('vide'), z(12), txt('Sortek\0')),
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

// quanto a cor está viva (média da saturação, de 0 a 1)
function saturacao(cv) { const m = document.createElement('canvas'); m.width = 108; m.height = 192; const g = m.getContext('2d'); g.drawImage(cv, 0, 0, 108, 192); const d = g.getImageData(0, 0, 108, 192).data; let s = 0; for (let i = 0; i < d.length; i += 4) { const a = Math.max(d[i], d[i + 1], d[i + 2]), b = Math.min(d[i], d[i + 1], d[i + 2]); s += a ? (a - b) / a : 0; } return s / (d.length / 4); }

// ---------- página ----------
(async () => {
  const cv = document.getElementById('tela'), info = document.getElementById('info'), arg = new URLSearchParams(location.search), auto = arg.has('render') || arg.has('quadros');
  const manda = (rota, corpo) => fetch(rota, { method: 'POST', body: corpo }).then(r => { if (!r.ok) throw new Error('Servidor respondeu ' + r.status); });
  try {
    TAXA_VIDEO = parseFloat(arg.get('taxa')) || 0; const esc = parseFloat(arg.get('escala')) || 1; cv.width = Math.round(1080 * esc / 2) * 2; cv.height = Math.round(1920 * esc / 2) * 2;
    cena3d = document.createElement('canvas'); cena3d.width = cv.width; cena3d.height = cv.height; tela2d = cv.getContext('2d', { alpha: false });
    iniciarMotor(cena3d); montarMundo(); montarSortek(); montarCenario(); montarEpisodio(); montarExtras();
    if (arg.has('analise')) {
      const b = await lerNarracao(), i = pausas(misturar(b)), r = alinhar(EP.palavras.map(p => p[1]), i);
      await manda('/log', JSON.stringify({ dur: i.dur, voz: i.voz, fundo: i.fundo, corte: i.corte, pausas: i.P.map(p => [p[0], +(p[1] - p[0]).toFixed(2)]), trechos: r.erros, custo: r.custo, t: r.t.map(v => +v.toFixed(3)) })); return void await manda('/fim', 'ok');
    }
    if (arg.has('quadros')) {
      if (arg.get('quadros') === 'cenas') { const ponto = parseFloat(arg.get('ponto')) || 0.6; await manda('/log', C.map(c => [c.cena, c.ini, c.dur.toFixed(1), c.frase].join('|')).join('\n')); arg.set('quadros', C.map(c => (c.ini + c.dur * ponto).toFixed(2)).join(',')); }
      if (arg.get('quadros') === 'planos') { const ponto = parseFloat(arg.get('ponto')) || 0.6, voz = await lerNarracao(); await manda('/log', resumoRitmo() + (voz ? '; ' + sonorizar(misturar(voz), DURACAO).resumo : '')); arg.set('quadros', C.flatMap(c => c.planos.map(p => (p.ini + (p.fim - p.ini) * ponto).toFixed(2))).join(',')); }
      if (arg.get('quadros') === 'efeitos') { const P = pontosDeSom(); await manda('/log', P.map(([n, t, ev], i) => `efeito ${i + 1} ${t.toFixed(2)} ${n}: ${ev}`).join('\n')); arg.set('quadros', P.map(p => Math.min(DURACAO - 0.05, p[1] + 0.13).toFixed(2)).join(',')); }
      for (const s of arg.get('quadros').split(',')) { quadro(+s); await manda('/log', 'cor ' + s + ' ' + saturacao(cv).toFixed(3)); const b = await new Promise(r => cv.toBlob(r, 'image/png')); await manda('/foto?t=' + s, b); }
      return void await manda('/fim', 'ok');
    }
    if (arg.has('render')) {
      const x = gl.getExtension('WEBGL_debug_renderer_info'); await manda('/log', 'Desenhando com: ' + (x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'WebGL2'));
      const total = Math.min(QUADROS, Math.round((parseFloat(arg.get('segundos')) || DURACAO) * FPS)), voz = await lerNarracao(), trilha = voz ? sonorizar(misturar(voz), DURACAO) : null, som = trilha ? await codificarSom(trilha.x, total / FPS) : null; await manda('/log', resumoRitmo() + (trilha ? '; ' + trilha.resumo : '')); await manda('/log', som ? 'Com narração' : 'Sem narração: vídeo mudo'); const v = await exportar(cv, async n => { if (n % 30 === 0 || n === total) await manda('/log', `quadro ${n}/${total}`); }, total, arg.has('gpu'), som); await manda('/video', v); if (som) await manda('/log', await conferirSom(v, trilha.x)); return void await manda('/fim', 'ok');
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
