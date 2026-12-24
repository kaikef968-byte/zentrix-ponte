'use strict';
/* Atuação, câmera, carimbo e exportação. Todo quadro depende só do tempo t: o render é sempre igual.
   0,0-4,3 s  Duck anda pela calçada, olhando a cidade
   4,3-5,2 s  para e vira o rosto para a câmera
   5,3-8,5 s  acena sorrindo
   8,5-10 s   baixa o braço e fica parado, na pose da ficha */

const FPS = 30, DURACAO = 10, QUADROS = FPS * DURACAO, CARIMBO = 'NESSA CIDADE';
const pulso = (a, b, c, d, t) => suave(a, b, t) * (1 - suave(c, d, t));

// caminhada sem patinar: o corpo avança exatamente o que o pé de apoio recua
const PASSOS = 6.5, ABRE = 0.5, T_ANDA = 4.4, T_FREIA = 3.5, PASSADA = 2 * ALT_QUADRIL * Math.sin(ABRE);
function pose(t) {
  const vel = PASSOS / (T_FREIA + (T_ANDA - T_FREIA) / 2), q = lim((t - T_FREIA) / (T_ANDA - T_FREIA), 0, 1), dado = vel * (Math.min(t, T_FREIA) + (T_ANDA - T_FREIA) * (q - q * q / 2)), ritmo = 1 - q;
  const fase = (0.5 + dado) * PI, onda = Math.asin(0.97 * Math.sin(fase)) / Math.asin(0.97), perna = Math.asin(Math.sin(ABRE) * onda), c = Math.cos(fase), solto = Math.min(1, ritmo * 2.5);
  const sE = 0.42 * Math.max(0, -c) * solto, sD = 0.42 * Math.max(0, c) * solto; // pé que vai para a frente sai do chão
  const fundo = (a, s) => Math.min(...[CALCANHAR, BICO].map(z => s - ALT_QUADRIL * Math.cos(a) - z * Math.sin(a)));
  const parado = suave(4.1, 4.7, t), resp = Math.sin(t * 2.6) * parado, ve = suave(4.35, 4.95, t), aceno = pulso(5.2, 5.7, 8.3, 8.9, t), k = Math.max(0, t - T_ANDA), mola = k > 0 ? Math.exp(-k * 6) * Math.sin(k * 14) : 0;
  return {
    x: 0, z: (dado - PASSOS) * PASSADA, y: -(ALT_QUADRIL + Math.min(fundo(perna, sE), fundo(-perna, sD))), giro: 0.1 * (1 - ve), torce: -0.16 * onda * solto, achata: 1 - mola * 0.05, inclina: 0.05 * ritmo - 0.05 * mola, ginga: -0.035 * c * solto - 0.05 * aceno, respira: resp * 0.006,
    pE: perna, pD: -perna, sE, sD, abre: 0.05 * parado,
    bE: [-onda * 0.75 * (0.25 + 0.75 * solto) * (1 - parado) + 0.05 * resp, 0.2 + resp * 0.015], bD: [onda * 0.75 * (0.25 + 0.75 * solto) * (1 - parado) - 0.05 * resp - 4 * aceno * (1 - aceno), 0.2 - resp * 0.015 + aceno * (2.52 + 0.22 * Math.sin((t - 5.7) * 11))],
    cab: [0.03 * Math.abs(c) * solto - 0.02 * ve + 0.1 * pulso(9.0, 9.25, 9.3, 9.6, t), -0.42 * pulso(0.7, 1.2, 2.0, 2.5, t) + 0.32 * pulso(2.4, 2.9, 3.6, 4.3, t) + 0.14 * onda * solto, 0.1 * aceno + 0.02 * resp], olhaCamera: ve,
    sobr: aceno, boca: Math.max(0, aceno * (0.86 + 0.14 * Math.sin(t * 9))) * suave(0, 0.35, aceno)
  };
}

// câmera: [tempo, olho, alvo, abertura em graus]; o z acompanha o Duck
const CAM = [
  [0.0, [1.7, 7.2, 19.8], [-0.3, 7.9, 0], 45], [2.2, [-0.7, 5.8, 20.4], [-0.1, 7.3, 0], 46], [4.4, [-0.4, 5.4, 20.5], [0, 6.4, 0], 44], [5.7, [-0.4, 6.4, 21.2], [0.7, 6.2, 0], 43], [8.3, [1.1, 6.9, 21.4], [0.9, 6.2, 0], 43], [10.0, [0.9, 7.0, 18.8], [0, 6.2, 0], 42]
];
function camera(t, p) {
  let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const val = c => [...c[1], ...c[2], c[3]], N = CAM.length, a = CAM[i], b = CAM[i + 1], h = b[0] - a[0], s = lim((t - a[0]) / h, 0, 1);
  const tang = j => { if (j === 0 || j === N - 1) return val(CAM[j]).map(() => 0); const u = CAM[j - 1], v = CAM[j + 1], x = val(u), y = val(v); return x.map((q, n) => (y[n] - q) / (v[0] - u[0]) * 0.75); };
  const A = val(a), B = val(b), ma = tang(i), mb = tang(i + 1), s2 = s * s, s3 = s2 * s;
  const c = A.map((q, n) => (2 * s3 - 3 * s2 + 1) * q + (s3 - 2 * s2 + s) * h * ma[n] + (3 * s2 - 2 * s3) * B[n] + (s3 - s2) * h * mb[n]);
  const olho = [c[0] + Math.sin(t * 1.1) * 0.05, c[1], c[2] + p.z], alvo = [c[3], c[4], c[5] + p.z];
  return { olho, alvo, fov: c[6] * GR, foco: V.len(V.sub(olho, [p.x, 6, p.z])), rola: Math.sin(t * 0.8) * 0.004 };
}

// ---------- carimbo, igual ao dos episódios do Sortek ----------
let tela2d, cena3d;
function carimbo(t) {
  if (t >= 2.6) return; const g = tela2d, e = LARG / 1080; g.setTransform(e, 0, 0, e, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const some = 1 - suave(2.2, 2.6, t), bate = 1 + 0.12 * Math.exp(-t * 9) * Math.cos(t * 30), linhas = CARIMBO.split(' '), tam = 148; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`;
  g.save(); g.globalAlpha = some; g.translate(540, 262); g.rotate(-0.07); g.scale(bate, bate);
  const w = Math.max(...linhas.map(l => g.measureText(l).width)) + 90, h = linhas.length * tam * 1.1 + 60; g.fillStyle = '#fff8e6'; g.strokeStyle = '#c4201a'; g.lineWidth = 20; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 28); g.fill(); g.stroke();
  g.fillStyle = '#c4201a'; linhas.forEach((l, i) => g.fillText(l, 0, (i - (linhas.length - 1) / 2) * tam * 1.1 + tam * 0.04)); g.restore();
}
function quadro(t) {
  const p = pose(t), c = camera(t, p); p.cab[1] += p.olhaCamera * (Math.atan2(c.olho[0] - p.x, c.olho[2] - p.z) - p.giro); // rosto virado para a lente
  desenhar([...desenharCidade(t), ...desenharDuck(p)], c, t); tela2d.setTransform(1, 0, 0, 1, 0, 0); tela2d.globalAlpha = 1; tela2d.drawImage(cena3d, 0, 0); carimbo(t);
}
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
      cx('mdia', cx('mdhd', u32(0, 0, 0, esc, tot), u16(0x55c4, 0)), cx('hdlr', u32(0, 0), txt('vide'), z(12), txt('Duck\0')),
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
    cena3d = document.createElement('canvas'); cena3d.width = cv.width; cena3d.height = cv.height; tela2d = cv.getContext('2d', { alpha: false }); iniciarMotor(cena3d); montarCidade(); montarDuck();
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
      try { const v = await exportar(cv, async n => { info.textContent = `Gerando ${n} de ${QUADROS}`; }), a = document.createElement('a'); a.href = URL.createObjectURL(v); a.download = 'duck-teste-01.mp4'; a.click(); info.textContent = 'Vídeo pronto'; } catch (e) { info.textContent = 'Erro: ' + e.message; }
      ocupado = false; ini = performance.now();
    };
  } catch (e) { info.textContent = 'Erro: ' + e.message; if (auto) await manda('/erro', String(e.stack || e)); }
})();
