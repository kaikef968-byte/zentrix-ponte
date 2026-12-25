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

// ---------- trilha: voz no volume certo, cama contínua e efeitos, tudo criado aqui em código ----------
const db = v => Math.pow(10, v / 20), hz = n => 130.81 * Math.pow(2, n / 12);
function lufs(x) { // volume percebido (BS.1770) de um som mono gravado nos dois lados
  const f = (y, b, a) => { let x1 = 0, x2 = 0, y1 = 0, y2 = 0; const o = new Float32Array(y.length); for (let i = 0; i < y.length; i++) { const v = b[0] * y[i] + b[1] * x1 + b[2] * x2 - a[0] * y1 - a[1] * y2; x2 = x1; x1 = y[i]; y2 = y1; y1 = v; o[i] = v; } return o; };
  const y = f(f(x, [1.53512485958697, -2.69169618940638, 1.19839281085285], [-1.69065929318241, 0.73248077421585]), [1, -2, 1], [-1.99004745483398, 0.99007225036621]), B = [];
  for (let i = 0; i + 19200 <= y.length; i += 4800) { let s = 0; for (let k = i; k < i + 19200; k++) s += y[k] * y[k]; B.push(2 * s / 19200); }
  const L = v => -0.691 + 10 * Math.log10(v + 1e-12), med = l => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length), g = B.filter(v => L(v) > -70), r = L(med(g)) - 10; return L(med(g.filter(v => L(v) > r)));
}
function limitar(x, teto) { // segura os picos sem estalar
  const H = 96, n = Math.ceil(x.length / H), g = new Float32Array(n + 1).fill(1); for (let i = 0; i < n; i++) { let p = 0; for (let k = i * H; k < Math.min(x.length, (i + 1) * H); k++) p = Math.max(p, Math.abs(x[k])); g[i] = p > teto ? teto / p : 1; }
  const m = g.map((_, i) => { let v = 1; for (let k = Math.max(0, i - 3); k <= Math.min(n, i + 3); k++) v = Math.min(v, g[k]); return v; }); for (let i = 1; i <= n; i++) m[i] = Math.min(m[i], m[i - 1] + 0.02); for (let i = n - 1; i >= 0; i--) m[i] = Math.min(m[i], m[i + 1] + 0.12);
  for (let i = 0; i < x.length; i++) { const a = i / H | 0, f = i / H - a; x[i] = lim(x[i] * (m[a] * (1 - f) + m[Math.min(n, a + 1)] * f), -teto, teto); } return x;
}
const EFEITOS = {
  pop: [0.14, t => Math.sin(2 * PI * (900 * t - 2300 * t * t)) * Math.exp(-t * 26) * 0.34],
  ding: [1.1, t => (Math.sin(2 * PI * 1318.5 * t) + 0.5 * Math.sin(2 * PI * 1975.5 * t) + 0.25 * Math.sin(2 * PI * 3951 * t)) * Math.exp(-t * 5.5) * Math.min(1, t * 400) * 0.16],
  tensao: [1.6, (t, r) => { const k = t / 1.6; return (Math.sin(2 * PI * 73.4 * t) + Math.sin(2 * PI * 77.8 * t) + 0.5 * Math.sin(2 * PI * 146.8 * t) + 0.3 * Math.sin(2 * PI * 311 * t) * (0.5 + 0.5 * Math.sin(t * 50))) * Math.sin(k * PI) * 0.14; }],
  impacto: [0.7, (t, r) => Math.sin(2 * PI * (48 * t + 5 * (1 - Math.exp(-t * 26)))) * Math.exp(-t * 7) * 0.55 + r * Math.exp(-t * 45) * 0.2],
  tambor: [0.5, (t, r) => Math.sin(2 * PI * (72 * t + 3 * (1 - Math.exp(-t * 30)))) * Math.exp(-t * 9) * 0.6 + r * Math.exp(-t * 70) * 0.15],
  tic: [0.09, (t, r) => (Math.sin(2 * PI * 2100 * t) * 0.6 + r * 0.4) * Math.exp(-t * 85) * 0.3],
  sino: [2.0, t => (Math.sin(2 * PI * 392 * t) + 0.6 * Math.sin(2 * PI * 523.3 * t) + 0.4 * Math.sin(2 * PI * 938 * t)) * Math.exp(-t * 2.6) * Math.min(1, t * 300) * 0.2],
  toc: [0.12, (t, r) => (Math.sin(2 * PI * 420 * t) + 0.4 * r) * Math.exp(-t * 48) * 0.42],
  vento: [1.5, (t, r, e) => { const k = t / 1.5, c = 0.03 + 0.05 * (1 + Math.sin(t * 7)); e.a = (e.a || 0) + c * (r - (e.a || 0)); e.b = (e.b || 0) + 0.015 * (e.a - (e.b || 0)); return (e.a - e.b) * Math.sin(k * PI) * 0.62; }],
  pingos: [1.5, t => { let s = 0; [0, 0.21, 0.36, 0.6, 0.83, 1.12].forEach((a, i) => { const d = t - a; if (d > 0) s += Math.sin(2 * PI * ((620 + (i * 137) % 300) * d + 2400 * d * d)) * Math.exp(-d * 34); }); return s * 0.24; }],
  ploc: [0.5, t => (Math.sin(2 * PI * (260 * t + 900 * t * t)) * Math.exp(-t * 11) + 0.5 * Math.sin(2 * PI * (520 * Math.max(0, t - 0.14) + 2600 * Math.max(0, t - 0.14) ** 2)) * (t > 0.14 ? Math.exp(-(t - 0.14) * 22) : 0)) * 0.36],
  palmas: [2.2, (t, r, e) => { if (Math.abs(r) > 0.9988) e.a = 0.6 + 0.4 * Math.abs(r); e.a = (e.a || 0) * 0.9968; e.b = (e.b || 0) + 0.35 * (r - (e.b || 0)); e.c = (e.c || 0) + 0.06 * (e.b - (e.c || 0)); return (e.b - e.c) * e.a * Math.min(1, t * 5) * Math.min(1, (2.2 - t) * 1.6) * 0.9; }],
  canto: [3.3, t => { const N = [7, 9, 12, 16, 14, 12, 16, 19], i = Math.min(7, t / 0.4 | 0), d = t - i * 0.4, f = hz(N[i] + 12), v = 2 * PI * f * t + 0.5 * Math.sin(2 * PI * 5.5 * t); return (Math.sin(v) + 0.32 * Math.sin(2 * v) + 0.1 * Math.sin(3 * v)) * Math.min(1, d * 22) * (i === 7 ? Math.max(0, 1 - d * 2) : Math.min(1, (0.4 - d) * 16)) * 0.17; }],
  fio: [0.75, t => { const f = 210 * t + 190 * t * t; return (Math.sin(2 * PI * f) + 0.45 * Math.sin(4 * PI * f) + 0.25 * Math.sin(6 * PI * f)) * Math.sin(PI * Math.min(1, t / 0.75)) * (0.75 + 0.25 * Math.sin(t * 90)) * 0.2; }],
  corta: [0.3, (t, r) => { const p = d => d > 0 ? (r * 0.5 + Math.sin(2 * PI * 3100 * d) * 0.5) * Math.exp(-d * 60) : 0; return (p(t) + 1.2 * p(t - 0.12)) * 0.4; }],
  volta: [1.3, t => { const k = t / 1.3; return (Math.sin(2 * PI * 659.3 * t) + 0.6 * Math.sin(2 * PI * 987.8 * t) + 0.5 * Math.sin(2 * PI * 164.8 * t)) * k ** 3 * Math.min(1, (1 - k) * 30) * 0.2; }]
};
// lista de efeitos: cada um nasce de um acontecimento visível, com nome e hora na tomada. Nada na tela, nenhum efeito.
const DING0 = () => C[0].planos[1] && C[0].planos[1].ini < 1.9 ? C[0].planos[1].ini : 1.3; // junto do primeiro corte
function pontosDeSom() {
  const P = [['impacto', 0.02, C[0].op.abre[0]], ['ding', DING0(), C[0].op.abre[1]]];
  for (const c of C) for (const [n, k, evento] of c.op.fx || []) { if (!EFEITOS[n] || !evento) throw new Error(`Efeito sem som ou sem acontecimento: ${n} em "${c.frase}"`); P.push([n, c.ini + c.dur * k, evento]); }
  P.push(['volta', EP.duracao - 1.32, 'fim: volta ao começo']); return P;
}function camaDeSom(n) {
  const x = new Float32Array(n), tempo = 0.56, comp = tempo * 4, FELIZ = [[0, 7, 12, 16], [-5, 7, 11, 14], [-3, 9, 12, 16], [-7, 5, 9, 12]], TENSO = [[-3, 4, 9, 12], [-4, 3, 8, 11], [-3, 4, 9, 13], [-5, 2, 8, 11]], NOITE_ = [[-3, 9, 12, 16], [-7, 5, 9, 12], [0, 7, 12, 16], [-5, 7, 11, 14]];
  const acorde = t => { const c = C.find(c => t < c.fim) || C[C.length - 1], L = c.op.cl === 't' ? TENSO : c.op.cl === 'n' ? NOITE_ : FELIZ; return L[Math.floor(t / comp) % 4]; }, borda = 0.25 * TAXA;
  for (let q = 0; q * comp * TAXA < n; q++) { const A = acorde(q * comp + 0.3), a = Math.floor(q * comp * TAXA), N = Math.floor(comp * TAXA + borda); // almofada com emenda suave entre os acordes
    A.forEach((nota, v) => { const w = 2 * PI * hz(nota) / TAXA; for (let i = 0; i < N && a + i < n; i++) { const e = Math.min(1, i / borda, (N - i) / borda); x[a + i] += (Math.sin(w * i) + 0.35 * Math.sin(2.003 * w * i)) * e * (v ? 0.5 : 0.8); } }); }
  for (let q = 0; q * tempo / 2 * TAXA < n; q++) { const A = acorde(q * tempo / 2), a = Math.floor(q * tempo / 2 * TAXA), w = 2 * PI * hz(A[[1, 2, 3, 2, 1, 3, 2, 3][q % 8]] + 12) / TAXA, N = 0.45 * TAXA; for (let i = 0; i < N && a + i < n; i++) x[a + i] += (Math.sin(w * i) + 0.3 * Math.sin(4 * w * i) * Math.exp(-i / 1500)) * Math.exp(-i / 6000) * Math.min(1, i / 100) * 1.1; }
  return x;
}
function sonorizar(voz, segundos) {
  const n = Math.round(segundos * TAXA), x = new Float32Array(n), cama = camaDeSom(n), P = pontosDeSom(), fx = new Float32Array(n), r = semente(77); let s = 0; for (const v of cama) s += v * v; const gC = db(-30) / Math.sqrt(s / n);
  for (const [nome, t0] of P) { const [d, f] = EFEITOS[nome], a = Math.max(0, Math.round(t0 * TAXA)), e = {}; for (let i = 0; i < d * TAXA && a + i < n; i++) fx[a + i] += f(i / TAXA, r() * 2 - 1, e); }
  let gV = db(-14 - lufs(voz)), y = x;
  for (let v = 0; v < 3; v++) { y = new Float32Array(n); for (let i = 0; i < n; i++) y[i] = (voz[i] || 0) * gV + cama[i] * gC + fx[i] * 0.55; limitar(y, db(-1.5)); if (v < 2) gV *= db(lim(-14 - lufs(y), -3, 3)); }
  for (let i = 0; i < 2400; i++) y[n - 1 - i] *= i / 2400;
  let q = 0, tot = 0; for (let i = 0; i + 2400 <= n; i += 2400) { let e = 0; for (let k = i; k < i + 2400; k++) e += y[k] * y[k]; tot++; if (e / 2400 < 1e-5) q++; }
  return { x: y, resumo: `volume ${lufs(y).toFixed(1)} LUFS, silêncio ${(q / tot * 100).toFixed(2)}%, ${P.length} efeitos (${(P.length / segundos * 60).toFixed(1)}/min)` };
}