'use strict';
/* Monta cada quadro (cena 3D, Bento e Jesus por cima, legenda) e grava o MP4 no próprio navegador.
   Todo quadro depende só do tempo t: o render é sempre igual. */
const FPS = 30, QUADROS = Math.round(FPS * EP.duracao);
let TAXA_VIDEO = 0, tela2d, cena3d, atual = -1;
const ARTE = {};
/* pés (x, y) dentro de cada recorte e unidades do mundo por pixel da ficha */
const PES = { bento: [226, 722], jesus: [263.5, 869] }, UN = 10.5 / 715;
const DESTAQUE = /leoes|daniel|deus|jesus|anjo|bento|medo|orar|orava|orou|orando/;
const semAcento = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');

// ponto do mundo -> tela 1080x1920
function projetor(c) {
  const vp = M.mul(M.persp(c.fov, 9 / 16, 1, 220), M.olhar(c.olho, c.alvo, [0, 1, 0]));
  const f = (x, y, z) => { const w = vp[3] * x + vp[7] * y + vp[11] * z + vp[15], p = M.p(vp, [x, y, z]); return [540 + p[0] / w * 540, 960 - p[1] / w * 960]; };
  f.escala = (x, y, z) => 960 / (Math.tan(c.fov / 2) * (vp[3] * x + vp[7] * y + vp[11] * z + vp[15])); // pixels por unidade
  return f;
}
function desenharSprites(g, lista, P) {
  for (const s of lista) {
    const x = s.x + (s.jx || 0), [px, py] = P(x, s.y, s.z), e = P.escala(x, s.y + 5, s.z), k = e * UN, img = ARTE[s.q], [ox, oy] = PES[s.q], a = s.a === undefined ? 1 : s.a, alto = (s.dy || 0) * e;
    g.save(); g.globalAlpha = 0.32 * a * (1 - Math.min(0.6, (s.dy || 0) * 0.3)); g.fillStyle = '#0c2408'; g.beginPath(); g.ellipse(px, py, 2.7 * e, 0.5 * e, 0, 0, 2 * PI); g.fill(); g.restore();
    g.save(); g.globalAlpha = a; g.imageSmoothingQuality = 'high'; g.translate(px, py - alto); g.rotate(s.rot || 0); g.scale(k, k * s.sy); g.drawImage(img, -ox, -oy); g.restore();
  }
}
function legenda(g, t) {
  const L = EP.palavras; if (t < L[0][0] - 0.01) return;
  let a = 0, b = L.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (L[m][0] <= t + 1e-6) a = m; else b = m - 1; }
  // palavras com o mesmo instante aparecem juntas
  let i = a; while (i > 0 && L[a][0] - L[i - 1][0] < 0.04) i--;
  if (t > L[a][1] + 0.9) return;
  const txt = L.slice(i, a + 1).map(p => p[2]).join(' ').toUpperCase(), k = 1 + 0.13 * (1 - suave(0, 0.1, t - L[a][0]));
  let tam = 96; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`;
  const w = g.measureText(txt).width; if (w > 900) { tam *= 900 / w; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`; }
  g.save(); g.translate(540, 1525); g.scale(k, k); g.lineWidth = tam * 0.24; g.strokeStyle = '#140b24'; g.strokeText(txt, 0, 0); g.fillStyle = DESTAQUE.test(semAcento(txt)) ? '#ffd21f' : '#ffffff'; g.fillText(txt, 0, 0); g.restore();
}
function referencia(g, t) { // referência pequena enquanto o versículo é falado
  const a = suave(80.84, 81.2, t) * (1 - suave(91.0, 91.3, t)); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.font = '900 46px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(20,11,36,.78)'; g.beginPath(); g.roundRect(360, 1630, 360, 78, 39); g.fill(); g.fillStyle = '#ffe58a'; g.fillText('Daniel 6:22', 540, 1672); g.restore();
}
function quadro(t) {
  let i = TOMADAS.length - 1; while (i > 0 && t < TOMADAS[i][0] - 1e-6) i--;
  const [ini, faz] = TOMADAS[i], fim = i + 1 < TOMADAS.length ? TOMADAS[i + 1][0] : EP.duracao, u = Math.max(0, t - ini);
  if (i !== atual) { atual = i; T.fixaPronta = false; }
  const r = faz(u, t, lim(u / (fim - ini), 0, 1)), dir = V.norm(r.sol || [-0.62, 1.0, 0.72]); DIR_SOL.forEach((_, j) => { DIR_SOL[j] = dir[j]; });
  NOITE = r.noite; CENTRO = r.centro; CEU = r.ceu; desenhar(r.L, r.c, t);
  const g = tela2d, e = LARG / 1080; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(cena3d, 0, 0); g.setTransform(e, 0, 0, e, 0, 0);
  const P = projetor(r.c);
  if (r.under) r.under(g, P);
  if (r.spr) desenharSprites(g, r.spr, P);
  if (r.over) r.over(g, P);
  referencia(g, t); legenda(g, t);
}
// tábua de pedra "LEI: 30 DIAS" (marcador dentro da cena)
function montarPlacas() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d');
  g.fillStyle = '#e9d3a4'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#8a5a28'; g.lineWidth = 10; g.strokeRect(8, 8, 496, 112);
  g.fillStyle = '#5a2a10'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 78px "Arial Black", Arial'; g.fillText('30 DIAS', 256, 68);
  subirPlaca(c);
  const b = new Malha(); b.mat(0xffffff, LETREIRO, 0.1, 0, 0.15).caixa(6, 3, 0.4, 0.04, 1); G.lugar.tabua = b.gpu();
}

// ---------- MP4 (H.264 + AAC) ----------
function montarMP4(am, desc, w, h, fps, som) {
  const u8 = (...a) => new Uint8Array(a), u16 = (...a) => u8(...a.flatMap(x => [x >> 8 & 255, x & 255])), u32 = (...a) => u8(...a.flatMap(x => [x >>> 24, x >> 16 & 255, x >> 8 & 255, x & 255])), txt = s => new TextEncoder().encode(s);
  const junta = l => { const o = new Uint8Array(l.reduce((s, x) => s + x.length, 0)); let k = 0; for (const x of l) { o.set(x, k); k += x.length; } return o; };
  const cx = (n, ...c) => { const d = junta(c); return junta([u32(d.length + 8), txt(n), d]); }, z = n => new Uint8Array(n), esc = 90000, d = esc / fps, tot = am.length * d;
  const matriz = u32(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000), chaves = am.map((a, i) => a.chave ? i + 1 : 0).filter(Boolean);
  const avc1 = cx('avc1', z(6), u16(1), z(16), u16(w, h), u32(0x480000, 0x480000, 0), u16(1), z(32), u16(24, 0xffff), cx('avcC', desc), cx('colr', txt('nclx'), u16(1, 1, 1), u8(0)));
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
      cx('mdia', cx('mdhd', u32(0, 0, 0, esc, tot), u16(0x55c4, 0)), cx('hdlr', u32(0, 0), txt('vide'), z(12), txt('Bento\0')),
        cx('minf', cx('vmhd', u32(1, 0, 0)), cx('dinf', cx('dref', u32(0, 1), cx('url ', u32(1)))),
          cx('stbl', cx('stsd', u32(0, 1), avc1), cx('stts', u32(0, 1, am.length, d)), cx('stss', u32(0, chaves.length, ...chaves)), stsc(pv), cx('stsz', u32(0, 0, am.length), tab(am.map(a => a.d.length))), stco(pv, off))))), trilhaSom(off));
  const off = ftyp.length + moov(0).length + 8; return new Blob([ftyp, moov(off), u32(pos + 8), txt('mdat'), ...dados], { type: 'video/mp4' });
}
async function exportar(cv, aviso, total, gpu, som) {
  if (!window.VideoEncoder) throw new Error('Este navegador não tem WebCodecs. Use Chrome ou Edge atualizado.');
  let desc = null, erro = null, ult = -1; const am = [], base = { codec: 'avc1.640028', width: LARG, height: ALT, bitrate: TAXA_VIDEO || 8e6, framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } };
  let cfg = null; for (const hw of [...(gpu ? ['prefer-hardware'] : []), 'prefer-software', 'no-preference']) for (const codec of ['avc1.640028', 'avc1.4d0028', 'avc1.420028']) if (!cfg) { const c = { ...base, codec, hardwareAcceleration: hw }; if ((await VideoEncoder.isConfigSupported(c).catch(() => ({}))).supported) cfg = c; }
  if (!cfg) throw new Error('Nenhum codificador H.264 disponível neste navegador.');
  const enc = new VideoEncoder({ error: e => erro = e, output: (c, m) => { if (m && m.decoderConfig && m.decoderConfig.description) { const x = m.decoderConfig.description; desc = new Uint8Array(ArrayBuffer.isView(x) ? x.buffer.slice(x.byteOffset, x.byteOffset + x.byteLength) : x.slice(0)); } if (c.timestamp <= ult) erro = new Error('Quadros fora de ordem'); ult = c.timestamp; const d = new Uint8Array(c.byteLength); c.copyTo(d); am.push({ d, chave: c.type === 'key' }); } });
  enc.configure(cfg);
  for (let i = 0; i < total; i++) {
    if (erro) throw erro; quadro(i / FPS); const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); enc.encode(f, { keyFrame: i % (2 * FPS) === 0 }); f.close();
    await aviso(i + 1); while (enc.encodeQueueSize > 3) await new Promise(r => setTimeout(r, 1));
  }
  await enc.flush(); if (erro) throw erro; if (am.length !== total) throw new Error(`Saíram ${am.length} de ${total} quadros`); return montarMP4(am, desc, LARG, ALT, FPS, som);
}

// ---------- página ----------
(async () => {
  const cv = document.getElementById('tela'), info = document.getElementById('info'), arg = new URLSearchParams(location.search), auto = arg.has('render') || arg.has('quadros');
  const manda = (rota, corpo) => fetch(rota, { method: 'POST', body: corpo }).then(r => { if (!r.ok) throw new Error('Servidor respondeu ' + r.status); });
  try {
    TAXA_VIDEO = parseFloat(arg.get('taxa')) || 0; cv.width = 1080; cv.height = 1920;
    cena3d = document.createElement('canvas'); cena3d.width = cv.width; cena3d.height = cv.height; tela2d = cv.getContext('2d', { alpha: false });
    for (const q of ['bento', 'jesus']) { ARTE[q] = new Image(); ARTE[q].src = `arte/${q}.png`; await ARTE[q].decode(); }
    iniciarMotor(cena3d); montarElenco(); montarLugares(); montarPlacas();
    if (arg.has('quadros')) {
      if (arg.get('quadros') === 'cenas') { const ponto = parseFloat(arg.get('ponto')) || 0.6; arg.set('quadros', TOMADAS.map((c, i) => (c[0] + ((i + 1 < TOMADAS.length ? TOMADAS[i + 1][0] : EP.duracao) - c[0]) * ponto).toFixed(2)).join(',')); }
      for (const s of arg.get('quadros').split(',')) { quadro(+s); const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.9)); await manda('/foto?t=' + s, b); }
      return void await manda('/fim', 'ok');
    }
    if (arg.has('render')) {
      const x = gl.getExtension('WEBGL_debug_renderer_info'); await manda('/log', 'Desenhando com: ' + (x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'WebGL2'));
      const total = Math.min(QUADROS, Math.round((parseFloat(arg.get('segundos')) || EP.duracao) * FPS)), voz = await lerNarracao(); if (!voz) throw new Error('Falta a narração em saida\\audio.');
      const mx = mixar(misturar(voz), total / FPS), som = await codificarSom(mx.y, total / FPS);
      await manda('/log', `Narração ${voz.duration.toFixed(2)} s; volume final ${mx.depois.toFixed(1)} LUFS, pico ${mx.pico.toFixed(1)} dB; ${TOMADAS.length} tomadas; ${EFEITOS.length} efeitos`);
      const v = await exportar(cv, async n => { if (n % 150 === 0 || n === total) await manda('/log', `quadro ${n}/${total}`); }, total, arg.has('gpu'), som);
      await manda('/video', v); await manda('/log', await conferirSom(v, mx.y)); return void await manda('/fim', 'ok');
    }
    let ini = performance.now(); const gira = () => { quadro(((performance.now() - ini) / 1000) % EP.duracao); requestAnimationFrame(gira); }; gira(); info.textContent = 'Prévia ao vivo (sem som)';
  } catch (e) { info.textContent = 'Erro: ' + e.message; if (auto) await manda('/erro', String(e.stack || e)); }
})();
