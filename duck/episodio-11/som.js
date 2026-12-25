'use strict';
/* Som do episódio: lê a narração, descobre a hora de cada palavra pelas pausas da voz e codifica em AAC para o MP4.
   A narração fica em saida\audio (fora do Git). Sem ela, o vídeo sai mudo. */
const TAXA = 48000;
async function lerNarracao() {
  const r = await fetch('narracao.mp3'); if (!r.ok) return null;
  return new OfflineAudioContext(1, TAXA, TAXA).decodeAudioData(await r.arrayBuffer()); // já sai em 48 kHz
}
function misturar(b) { const o = new Float32Array(b.length); for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < o.length; i++) o[i] += d[i] / b.numberOfChannels; } return o; }

// ---------- hora de cada palavra ----------
/* A narração quase não tem pausa, mas entre trechos a voz sempre afunda por alguns centésimos. O texto é cortado
   na pontuação e cada trecho é encaixado entre dois desses vales, comparando a duração dele com o número de sílabas. */
function alinhar(palavras, x) {
  const H = TAXA / 100, n = Math.floor(x.length / H), db = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let k = i * H; k < (i + 1) * H; k++) s += x[k] * x[k]; db[i] = 10 * Math.log10(s / H + 1e-10); }
  const corte = [...db].sort((a, b) => a - b)[Math.floor(n * 0.8)] - 18, quieto = i => db[i] < corte;
  let ini = 0, fim = n; while (ini < n && quieto(ini)) ini++; while (fim > ini && quieto(fim - 1)) fim--;
  const V = [{ a: ini, b: ini }]; for (let i = ini, a = -1; i < fim; i++) { if (quieto(i)) { if (a < 0) a = i; } else if (a >= 0) { if (i - a >= 3) V.push({ a, b: i }); a = -1; } } V.push({ a: fim, b: fim });
  const peso = palavras.map(p => { const s = p.toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''); return Math.max(1, (s.match(/[aeiou]+/g) || []).length) + 0.16 * s.length + 0.15; });
  const T = []; for (let i = 0, a = 0; i < palavras.length; i++) if (/[.?!,:;]"?$/.test(palavras[i]) || i === palavras.length - 1) { T.push({ a, b: i + 1, forte: /[.?!]"?$/.test(palavras[i]), p: peso.slice(a, i + 1).reduce((s, v) => s + v, 0) }); a = i + 1; }
  const ritmo = (fim - ini) / 100 / peso.reduce((s, v) => s + v, 0), C = T.map(() => new Float64Array(V.length).fill(1e12)), de = T.map(() => new Int32Array(V.length).fill(-1));
  for (let k = 0; k < T.length; k++) {
    const esp = T[k].p * ritmo, ultimo = k === T.length - 1;
    for (let c = 1; c < V.length; c++) {
      if (ultimo !== (c === V.length - 1)) continue;
      const pausa = (V[c].b - V[c].a) / 100, preco = ultimo ? 0 : T[k].forte ? Math.max(0, 0.12 - pausa) * 16 : Math.max(0, 0.07 - pausa) * 6;
      for (let o = k ? c - 1 : 0; o >= 0; o--) {
        const dur = (V[c].a - V[o].b) / 100; if (dur > 2.2 * esp + 1) break; if (dur < 0.4 * esp - 0.3 || (k && C[k - 1][o] >= 1e12)) continue;
        const e = (dur - esp) / (0.16 + 0.1 * esp), v = (k ? C[k - 1][o] : 0) + e * e + preco; if (v < C[k][c]) { C[k][c] = v; de[k][c] = o; }
      }
    }
  }
  const fimDe = []; for (let k = T.length - 1, c = V.length - 1; k >= 0; k--) { if (de[k][c] < 0) throw new Error('Não consegui encaixar o trecho ' + (k + 1) + ' na voz.'); fimDe[k] = c; c = de[k][c]; }
  const t = [], trechos = [];
  T.forEach((tr, k) => {
    const a = V[k ? fimDe[k - 1] : 0].b, b = V[fimDe[k]].a, voz = []; for (let i = a; i < b; i++) if (!quieto(i)) voz.push(i);
    let ac = 0; for (let q = tr.a; q < tr.b; q++) { t[q] = (voz[Math.min(voz.length - 1, Math.round(ac / tr.p * voz.length))] ?? a) / 100; ac += peso[q]; }
    trechos.push([+((b - a) / 100 / (tr.p * ritmo)).toFixed(2), +(a / 100).toFixed(2), (V[fimDe[k]].b - V[fimDe[k]].a) / 100, palavras.slice(tr.a, tr.b).join(' ')]);
  });
  return { t, trechos, dur: x.length / TAXA };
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