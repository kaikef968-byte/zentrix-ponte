'use strict';
/* Roteiro, câmera e exportação. Todo quadro depende só do tempo t: o render é sempre igual.
   0,0-2,9 s  Sortek vem andando pela rua, trevos caindo
   3,1-4,9 s  para e acena
   5,0-6,6 s  a coroa escorrega, ele olha para cima e empurra de volta
   6,8-8,0 s  agacha e pula, trevos voam
   8,0-10 s   pousa e termina na pose da imagem de referência */

const FPS = 30, DURACAO = 10, QUADROS = FPS * DURACAO, T_PULO = 7.12, T_POUSO = 7.98;
const pulso = (a, b, c, d, t) => suave(a, b, t) * (1 - suave(c, d, t));

function pose(t) {
  // caminhada: 5 passos de Roblox, terminando com as pernas juntas
  const T = 2.9, k = lim(t / T, 0, 1), anda = k < 0.72 ? k * 1.1628 : 0.8372 + 0.1628 * (1 - Math.pow(1 - (k - 0.72) / 0.28, 2)) ;
  const fase = anda * 5 * PI, amp = 0.56 * (1 - suave(2.4, 2.9, t)), passo = Math.sin(fase) * amp, veloz = 1 - suave(2.1, 3.1, t);
  const aceno = pulso(3.05, 3.45, 4.55, 4.95, t), escorrega = pulso(4.95, 5.25, 6.05, 6.35, t), empurra = pulso(5.45, 5.95, 6.4, 6.85, t);
  const agacha = pulso(6.75, 7.02, 7.06, 7.18, t), j = lim((t - T_PULO) / (T_POUSO - T_PULO), 0, 1), alto = 4 * j * (1 - j), noAr = j > 0 && j < 1 ? 1 : 0;
  const bracosAlto = pulso(7.05, 7.3, 7.8, 8.2, t), q = Math.max(0, t - T_POUSO), mola = q > 0 ? Math.exp(-q * 6) * Math.cos(q * 17) : 0;
  const final = suave(8.0, 8.7, t), pisca = Math.max(...[1.1, 3.0, 4.95, 6.7, 8.45, 9.35].map(p => Math.max(0, 1 - Math.abs(t - p) / 0.09)));
  const parado = suave(2.8, 3.2, t), resp = Math.sin(t * 2.6) * parado;
  return {
    x: Math.sin(fase * 0.5) * 0.12 * (1 - k), z: mix(-12.5, 0, anda), y: -4.1 * (1 - Math.cos(passo)) + alto * 3.0, giro: passo * 0.12 + 0.05 * Math.sin(t * 0.9) * parado * (1 - final),
    achata: 1 - agacha * 0.17 - Math.max(-0.05, mola) * 0.17 + noAr * 0.05 * Math.cos(j * PI), inclina: 0.07 * veloz + agacha * 0.16 - noAr * 0.05, ginga: Math.cos(fase) * 0.035 * (1 - parado) - aceno * 0.05 + empurra * 0.04, respira: resp * 0.006,
    pE: passo + noAr * 0.5 * Math.sin(j * PI), pD: -passo - noAr * 0.62 * Math.sin(j * PI), abre: 0.035 + 0.055 * parado + noAr * 0.1,
    bE: [-passo * 1.1 - empurra * 2.75 + agacha * 0.6, 0.27 + resp * 0.012 - empurra * 0.1 + bracosAlto * 2.25],
    bD: [passo * 1.1 + agacha * 0.6, 0.27 - resp * 0.012 + aceno * (2.42 + 0.25 * Math.sin((t - 3.4) * 13)) + bracosAlto * 2.25],
    ergueE: empurra * 0.9 + bracosAlto, ergueD: aceno + bracosAlto,
    cab: [0.05 * Math.abs(Math.cos(fase)) * (1 - parado) - escorrega * 0.1 - noAr * 0.14 + agacha * 0.12, -0.05 * passo + 0.12 * aceno - 0.1 * empurra + 0.06 * final * Math.sin((t - 8.7) * 1.6), 0.05 * Math.sin(fase * 0.5) * (1 - parado) + aceno * 0.09 - escorrega * 0.1 + resp * 0.01],
    coroa: [-0.02 - 0.2 * escorrega, 0.05 + 0.02 * Math.abs(Math.sin(fase)) * veloz - 0.1 * escorrega + noAr * Math.sin(j * PI) * 0.75 + Math.max(0, mola) * -0.03, 0.15 + 0.19 * escorrega + 0.03 * Math.sin(fase) * veloz + noAr * 0.12 * Math.sin(j * 7), 0.02 + 0.08 * escorrega, 0.05 + 0.13 * escorrega],
    pisca, olhar: [0.25 * Math.sin(t * 1.4) * (1 - parado) - 0.55 * escorrega + 0.1 * aceno, 1.0 * escorrega + 0.35 * noAr], susto: Math.max(escorrega, noAr * 0.7), aflito: lim(0.55 + 0.45 * parado - 0.6 * aceno - 1.1 * bracosAlto + escorrega * 0.4, -0.3, 1.1),
    sorriso: 0.92 + 0.12 * aceno - 0.34 * escorrega + 0.1 * bracosAlto, boca: Math.max(0.9 * bracosAlto, 0.62 * aceno), vento: 0.5 * veloz + 0.06 + 0.05 * Math.sin(t * 1.3), sobe: noAr * suave(0.35, 0.9, j) * 1.0 + Math.max(0, mola) * 0.25, no: 0.06 * Math.sin(t * 3) + 0.05 * passo
  };
}

// câmera: [tempo, olho, alvo, abertura em graus]
const CAM = [
  [0.0, [-2.2, 14.5, 14], [0.3, 7.6, -12], 45], [1.5, [-3.2, 8.4, 17.0], [0.1, 7.2, -6], 44], [2.9, [-2.9, 5.2, 22.0], [0.2, 8.2, 0], 44], [4.4, [3.4, 6.4, 23.0], [1.0, 8.6, 0], 43],
  [5.6, [2.6, 9.0, 17.6], [-0.4, 10.0, 0], 41], [6.4, [1.4, 8.8, 17.4], [-0.4, 9.9, 0], 41], [7.2, [-2.6, 3.8, 23.0], [0, 8.2, 0], 46], [8.0, [-2.3, 4.6, 24.0], [0, 7.9, 0], 45], [10.0, [0.0, 7.4, 25.6], [0, 8.6, 0], 42]
];
function camera(t, p) {
  let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const val = c => [...c[1], ...c[2], c[3]], N = CAM.length, a = CAM[i], b = CAM[i + 1], h = b[0] - a[0], s = lim((t - a[0]) / h, 0, 1);
  const tang = j => { if (j === 0 || j === N - 1) return val(CAM[j]).map(() => 0); const u = CAM[j - 1], v = CAM[j + 1], x = val(u), y = val(v); return x.map((q, n) => (y[n] - q) / (v[0] - u[0]) * 0.75); };
  const A = val(a), B = val(b), ma = tang(i), mb = tang(i + 1), s2 = s * s, s3 = s2 * s;
  const c = A.map((q, n) => (2 * s3 - 3 * s2 + 1) * q + (s3 - 2 * s2 + s) * h * ma[n] + (3 * s2 - 2 * s3) * B[n] + (s3 - s2) * h * mb[n]);
  const q = Math.max(0, t - T_POUSO), treme = q > 0 ? Math.exp(-q * 7) * 0.16 : 0;
  const olho = [c[0] + Math.sin(t * 1.1) * 0.06, c[1] + Math.sin(q * 60) * treme, c[2]], alvo = [c[3], c[4] + Math.sin(q * 60 + 1) * treme + (p.y > 0 ? p.y * 0.25 : 0), c[5]];
  return { olho, alvo, fov: c[6] * GR, foco: V.len(V.sub(olho, [p.x, 8, p.z])), rola: Math.sin(t * 0.8) * 0.006 };
}
function quadro(t) { const p = pose(t); desenhar([...desenharMundo(t, T_PULO, T_POUSO), ...desenharSortek(p, t)], camera(t, p), t); }

// ---------- MP4 (H.264) feito aqui mesmo, sem ffmpeg ----------
function montarMP4(am, desc, w, h, fps) {
  const u8 = (...a) => new Uint8Array(a), u16 = (...a) => u8(...a.flatMap(x => [x >> 8 & 255, x & 255])), u32 = (...a) => u8(...a.flatMap(x => [x >>> 24, x >> 16 & 255, x >> 8 & 255, x & 255])), txt = s => new TextEncoder().encode(s);
  const junta = l => { const o = new Uint8Array(l.reduce((s, x) => s + x.length, 0)); let k = 0; for (const x of l) { o.set(x, k); k += x.length; } return o; };
  const cx = (n, ...c) => { const d = junta(c); return junta([u32(d.length + 8), txt(n), d]); }, z = n => new Uint8Array(n), esc = 90000, d = esc / fps, tot = am.length * d;
  const matriz = u32(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000), chaves = am.map((a, i) => a.chave ? i + 1 : 0).filter(Boolean);
  const avc1 = cx('avc1', z(6), u16(1), z(16), u16(w, h), u32(0x480000, 0x480000, 0), u16(1), z(32), u16(24, 0xffff), cx('avcC', desc), cx('colr', txt('nclx'), u16(1, 1, 1), u8(0)));
  const ftyp = cx('ftyp', txt('isom'), u32(512), txt('isomiso2avc1mp41'));
  const moov = off => cx('moov', cx('mvhd', u32(0, 0, 0, esc, tot, 0x10000), u16(0x100), z(10), matriz, z(24), u32(2)),
    cx('trak', cx('tkhd', u32(3, 0, 0, 1, 0, tot, 0, 0, 0, 0), matriz, u32(w * 65536, h * 65536)),
      cx('mdia', cx('mdhd', u32(0, 0, 0, esc, tot), u16(0x55c4, 0)), cx('hdlr', u32(0, 0), txt('vide'), z(12), txt('Sortek\0')),
        cx('minf', cx('vmhd', u32(1, 0, 0)), cx('dinf', cx('dref', u32(0, 1), cx('url ', u32(1)))),
          cx('stbl', cx('stsd', u32(0, 1), avc1), cx('stts', u32(0, 1, am.length, d)), cx('stss', u32(0, chaves.length, ...chaves)), cx('stsc', u32(0, 1, 1, am.length, 1)), cx('stsz', u32(0, 0, am.length, ...am.map(a => a.d.length))), cx('stco', u32(0, 1, off)))))));
  const off = ftyp.length + moov(0).length + 8; return new Blob([ftyp, moov(off), cx('mdat', ...am.map(a => a.d))], { type: 'video/mp4' });
}
async function exportar(cv, aviso, total = QUADROS, gpu = false) {
  if (!window.VideoEncoder) throw new Error('Este navegador não tem WebCodecs. Use Chrome ou Edge atualizado.');
  let desc = null, erro = null, ult = -1; const am = [], base = { codec: 'avc1.640028', width: LARG, height: ALT, bitrate: Math.round(16e6 * Math.max(0.3, LARG * ALT / (1080 * 1920))), framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } };
  let cfg = null; for (const hw of [...(gpu ? ['prefer-hardware'] : []), 'prefer-software', 'no-preference']) for (const codec of ['avc1.640028', 'avc1.4d0028', 'avc1.420028']) if (!cfg) { const c = { ...base, codec, hardwareAcceleration: hw }; if ((await VideoEncoder.isConfigSupported(c).catch(() => ({}))).supported) cfg = c; }
  if (!cfg) throw new Error('Nenhum codificador H.264 disponível neste navegador.');
  const enc = new VideoEncoder({ error: e => erro = e, output: (c, m) => { if (m && m.decoderConfig && m.decoderConfig.description) { const x = m.decoderConfig.description; desc = new Uint8Array(ArrayBuffer.isView(x) ? x.buffer.slice(x.byteOffset, x.byteOffset + x.byteLength) : x.slice(0)); } if (c.timestamp <= ult) erro = new Error('Quadros fora de ordem'); ult = c.timestamp; const d = new Uint8Array(c.byteLength); c.copyTo(d); am.push({ d, chave: c.type === 'key' }); } });
  enc.configure(cfg);
  for (let i = 0; i < total; i++) {
    if (erro) throw erro; quadro(i / FPS); const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); enc.encode(f, { keyFrame: i % FPS === 0 }); f.close();
    await aviso(i + 1); while (enc.encodeQueueSize > 3) await new Promise(r => setTimeout(r, 1));
  }
  await enc.flush(); if (erro) throw erro; if (am.length !== total) throw new Error(`Saíram ${am.length} de ${total} quadros`); return montarMP4(am, desc, LARG, ALT, FPS);
}

// ---------- página ----------
(async () => {
  const cv = document.getElementById('tela'), info = document.getElementById('info'), arg = new URLSearchParams(location.search), auto = arg.has('render') || arg.has('quadros');
  const manda = (rota, corpo) => fetch(rota, { method: 'POST', body: corpo });
  try {
    const esc = parseFloat(arg.get('escala')) || 1; cv.width = Math.round(1080 * esc / 2) * 2; cv.height = Math.round(1920 * esc / 2) * 2;
    iniciarMotor(cv); montarMundo(); montarSortek();
    if (arg.has('quadros')) { // tira fotos nos tempos pedidos
      for (const s of arg.get('quadros').split(',')) { quadro(+s); const b = await new Promise(r => cv.toBlob(r, 'image/png')); await manda('/foto?t=' + s, b); }
      return void await manda('/fim', 'ok');
    }
    if (arg.has('render')) {
      const x = gl.getExtension('WEBGL_debug_renderer_info'); await manda('/log', 'Desenhando com: ' + (x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'WebGL2'));
      const total = Math.min(QUADROS, Math.round((parseFloat(arg.get('segundos')) || DURACAO) * FPS)), v = await exportar(cv, async n => { if (n % 10 === 0) await manda('/log', `quadro ${n}/${total}`); }, total, arg.has('gpu')); await manda('/video', v); return void await manda('/fim', 'ok');
    }
    let ocupado = false, ini = performance.now();
    const gira = () => { if (!ocupado) quadro(((performance.now() - ini) / 1000) % DURACAO); requestAnimationFrame(gira); }; gira(); info.textContent = 'Prévia ao vivo';
    document.getElementById('baixar').onclick = async () => {
      if (ocupado) return; ocupado = true;
      try { const v = await exportar(cv, async n => { info.textContent = `Gerando ${n} de ${QUADROS}`; }), a = document.createElement('a'); a.href = URL.createObjectURL(v); a.download = 'sortek-teste-01.mp4'; a.click(); info.textContent = 'Vídeo pronto'; } catch (e) { info.textContent = 'Erro: ' + e.message; }
      ocupado = false; ini = performance.now();
    };
  } catch (e) { info.textContent = 'Erro: ' + e.message; if (auto) await manda('/erro', String(e.stack || e)); }
})();
