'use strict';
/* Som do episódio: lê a narração, descobre a hora de cada palavra pelas pausas da voz e codifica em AAC para o MP4.
   A narração fica em saida\audio (fora do Git). Sem ela, o vídeo sai mudo. */
const TAXA = 48000;
async function lerNarracao() {
  const r = await fetch('narracao.mp3'); if (!r.ok) return null;
  return new OfflineAudioContext(1, TAXA, TAXA).decodeAudioData(await r.arrayBuffer()); // já sai em 48 kHz
}
function misturar(b) { const o = new Float32Array(b.length); for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < o.length; i++) o[i] += d[i] / b.numberOfChannels; } return o; }

// ---------- pausas da voz ----------
function pausas(x, minimo = 0.09) {
  const H = TAXA / 100, n = Math.floor(x.length / H), db = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let k = i * H; k < (i + 1) * H; k++) s += x[k] * x[k]; db[i] = 10 * Math.log10(s / H + 1e-10); }
  const ord = [...db].sort((a, b) => a - b), voz = ord[Math.floor(n * 0.8)], fundo = ord[Math.floor(n * 0.03)], corte = Math.max(voz - 32, fundo + 6 > voz - 20 ? voz - 26 : fundo + 6), P = [];
  let a = -1; for (let i = 0; i <= n; i++) { const quieto = i < n && db[i] < corte; if (quieto && a < 0) a = i; if (!quieto && a >= 0) { if ((i - a) / 100 >= minimo || a === 0 || i === n) P.push([a / 100, i / 100]); a = -1; } }
  return { P, voz, fundo, corte, dur: x.length / TAXA };
}
// ---------- encaixe das palavras entre as pausas ----------
function alinhar(palavras, info) {
  const N = palavras.length, peso = palavras.map(p => { const s = p.toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''); return Math.max(1, (s.match(/[aeiou]+/g) || []).length) + 0.16 * s.length + 0.15; }), ac = [0]; peso.forEach(p => ac.push(ac[ac.length - 1] + p));
  const P = info.P.filter(p => p[0] > 0.02 && p[1] < info.dur - 0.02), ini = info.P.length && info.P[0][0] <= 0.02 ? info.P[0][1] : 0, ultima = info.P[info.P.length - 1], fim = ultima && ultima[1] >= info.dur - 0.02 ? ultima[0] : info.dur;
  // estalos curtos (um 's' solto, por exemplo) nao sao um trecho de fala: junta com o vizinho mais perto
  for (let k = 0; k <= P.length && P.length; k++) { const x = k ? P[k - 1][1] : ini, y = k < P.length ? P[k][0] : fim; if (y - x < 0.16) { const e = k ? P[k - 1][1] - P[k - 1][0] : 9, d = k < P.length ? P[k][1] - P[k][0] : 9; P.splice(e < d ? k - 1 : k, 1); k = -1; } }
  const fala = []; let a = ini; for (const p of P) { fala.push([a, p[0]]); a = p[1]; } fala.push([a, fim]);
  const S = fala.length, ritmo = fala.reduce((s, f) => s + f[1] - f[0], 0) / ac[N], forca = i => /[.?!]"?$/.test(palavras[i]) ? 2 : /[,:;]$/.test(palavras[i]) ? 1 : 0;
  const custo = Array.from({ length: S + 1 }, () => new Float64Array(N + 1).fill(1e9)), de = Array.from({ length: S + 1 }, () => new Int32Array(N + 1)); custo[0][0] = 0;
  for (let k = 1; k <= S; k++) {
    const d = fala[k - 1][1] - fala[k - 1][0], pa = k < S ? P[k - 1][1] - P[k - 1][0] : 9;
    for (let i = 0; i < N; i++) {
      if (custo[k - 1][i] > 1e8) continue; let dentro = 0;
      for (let j = i; j <= Math.min(N, i + 45); j++) { // j = i: pausa curta dentro de uma palavra
        if (j > i + 1) dentro += [0, 0.7, 4][forca(j - 2)];
        const prev = (ac[j] - ac[i]) * ritmo, e = (d - prev) / (0.12 + 0.16 * Math.sqrt(Math.max(d, prev))); let c = custo[k - 1][i] + e * e + dentro;
        if (j === i) c += 3; if (k < S && j > i) { const f = forca(j - 1); c += f === 2 ? Math.max(0, 0.3 - pa) * 8 : f === 1 ? 0.2 : 0.5 + pa * 9; }
        if (c < custo[k][j]) { custo[k][j] = c; de[k][j] = i; }
      }
    }
  }
  const corte = [N]; for (let k = S, j = N; k > 0; k--) { j = de[k][j]; corte.unshift(j); }
  const t = []; let erros = [];
  for (let k = 0; k < S; k++) { const i = corte[k], j = corte[k + 1], d = fala[k][1] - fala[k][0], tot = ac[j] - ac[i]; for (let q = i; q < j; q++) t[q] = fala[k][0] + d * (ac[q] - ac[i]) / tot; if (j > i) erros.push([+(d / (tot * ritmo)).toFixed(2), +fala[k][0].toFixed(2), palavras.slice(i, j).join(' ')]); }
  return { t, erros, custo: custo[S][N], ritmo, S };
}

// ---------- AAC ----------
async function codificarSom(x, segundos) {
  const total = Math.min(x.length, Math.round(segundos * TAXA)), Q = []; let desc = null, erro = null;
  const cfg = { codec: 'mp4a.40.2', sampleRate: TAXA, numberOfChannels: 2, bitrate: 128000 }; if (!window.AudioEncoder || !(await AudioEncoder.isConfigSupported(cfg)).supported) throw new Error('Este navegador não grava som AAC.');
  const enc = new AudioEncoder({ error: e => erro = e, output: (c, m) => { if (m && m.decoderConfig && m.decoderConfig.description) { const d = m.decoderConfig.description; desc = new Uint8Array(ArrayBuffer.isView(d) ? d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength) : d.slice(0)); } const u = new Uint8Array(c.byteLength); c.copyTo(u); Q.push(u); } });
  enc.configure(cfg);
  for (let i = 0; i < total; i += 9600) { const n = Math.min(9600, total - i), d = new Float32Array(n * 2); d.set(x.subarray(i, i + n), 0); d.set(x.subarray(i, i + n), n); const a = new AudioData({ format: 'f32-planar', sampleRate: TAXA, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i * 1e6 / TAXA), data: d }); enc.encode(a); a.close(); }
  await enc.flush(); if (erro) throw erro; if (!desc) desc = new Uint8Array([0x11, 0x90]); return { q: Q, desc };
}

// ---------- conferência: abre o MP4 pronto e mede o som dele contra a narração ----------
async function conferirSom(mp4, x) {
  const b = await new OfflineAudioContext(1, TAXA, TAXA).decodeAudioData(await mp4.arrayBuffer()), X = b.getChannelData(0), r = [];
  for (const s of [2, Math.max(2, Math.floor(b.duration / 2)), Math.max(2, Math.floor(b.duration) - 4)]) {
    let m = -1, q = 0; for (let l = -4800; l <= 4800; l += 4) { let v = 0, ex = 0, ey = 0; for (let i = s * TAXA; i < (s + 1) * TAXA; i += 7) { const p = X[i + l] || 0, w = x[i] || 0; v += p * w; ex += p * p; ey += w * w; } v /= Math.sqrt(ex * ey) + 1e-9; if (v > m) { m = v; q = l; } }
    r.push(`${s}s: atraso ${(q / 48).toFixed(1)} ms, igual ${(m * 100).toFixed(0)}%`);
  }
  return `Som conferido: ${b.duration.toFixed(2)} s; ${r.join('; ')}`;
}

// ---------- volume: mede em LUFS (ITU-R BS.1770) e leva a voz para -14, com limite de pico ----------
function lufs(x) {
  const f = (x, b, a) => { const y = new Float32Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < x.length; i++) { const v = b[0] * x[i] + b[1] * x1 + b[2] * x2 - a[0] * y1 - a[1] * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; } return y; };
  const y = f(f(x, [1.53512485958697, -2.69169618940638, 1.19839281085285], [-1.69065929318241, 0.73248077421585]), [1, -2, 1], [-1.99004745483398, 0.99007225036621]);
  const B = TAXA * 0.4, P = TAXA * 0.1, e = []; for (let i = 0; i + B <= y.length; i += P) { let s = 0; for (let k = i; k < i + B; k++) s += y[k] * y[k]; e.push(2 * s / B); } // voz igual nos dois lados
  const L = v => -0.691 + 10 * Math.log10(v + 1e-12), med = l => l.reduce((a, b) => a + b, 0) / l.length, g1 = e.filter(v => L(v) > -70), g2 = g1.filter(v => L(v) > L(med(g1)) - 10); return L(med(g2));
}
function volume(x, alvo = -14, teto = 0.84) {
  const antes = lufs(x), N = 240, n = Math.ceil(x.length / N); let y = x, ganho = 1;
  for (let volta = 0; volta < 4; volta++) {
    ganho *= Math.pow(10, (alvo - lufs(y)) / 20); const g = new Float32Array(n + 1).fill(1); y = new Float32Array(x.length);
    for (let b = 0; b < n; b++) { let p = 0; for (let i = b * N; i < Math.min(x.length, (b + 1) * N); i++) p = Math.max(p, Math.abs(x[i]) * ganho); g[b] = Math.min(1, teto / (p + 1e-9)); }
    const m = g.map((_, b) => Math.min(g[Math.max(0, b - 1)], g[b], g[Math.min(n, b + 1)])); for (let b = 1; b <= n; b++) m[b] = Math.min(m[b], m[b - 1] + 0.04); for (let b = n - 1; b >= 0; b--) m[b] = Math.min(m[b], m[b + 1] + 0.25);
    for (let i = 0; i < x.length; i++) { const b = Math.floor(i / N), q = (i % N) / N; y[i] = lim(x[i] * ganho * mix(m[b], m[b + 1], q), -teto, teto); }
  }
  return { y, antes, depois: lufs(y), pico: 20 * Math.log10(y.reduce((a, v) => Math.max(a, Math.abs(v)), 0)) };
}