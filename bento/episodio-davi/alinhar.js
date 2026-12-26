'use strict';
/* Mede a hora de cada palavra numa narração nova: acha as pausas da voz e encaixa o roteiro entre elas.
   O peso de cada palavra vem da duração que ela teve na narração anterior (medida). Só roda com -Analise. */
function pausas(x, minimo = 0.09) {
  const H = TAXA / 100, n = Math.floor(x.length / H), db = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let k = i * H; k < (i + 1) * H; k++) s += x[k] * x[k]; db[i] = 10 * Math.log10(s / H + 1e-10); }
  const ord = [...db].sort((a, b) => a - b), voz = ord[Math.floor(n * 0.8)], fundo = ord[Math.floor(n * 0.03)], corte = Math.max(voz - 32, fundo + 6 > voz - 20 ? voz - 26 : fundo + 6), P = [];
  let a = -1; for (let i = 0; i <= n; i++) { const quieto = i < n && db[i] < corte; if (quieto && a < 0) a = i; if (!quieto && a >= 0) { if ((i - a) / 100 >= minimo || a === 0 || i === n) P.push([a / 100, i / 100]); a = -1; } }
  return { P, dur: x.length / TAXA };
}
function alinhar(palavras, peso, info) {
  const N = palavras.length, ac = [0]; peso.forEach(p => ac.push(ac[ac.length - 1] + p));
  const P = info.P.filter(p => p[0] > 0.02 && p[1] < info.dur - 0.02), ini = info.P.length && info.P[0][0] <= 0.02 ? info.P[0][1] : 0, ultima = info.P[info.P.length - 1], fim = ultima && ultima[1] >= info.dur - 0.02 ? ultima[0] : info.dur;
  for (let k = 0; k <= P.length && P.length; k++) { const x = k ? P[k - 1][1] : ini, y = k < P.length ? P[k][0] : fim; if (y - x < 0.16) { const e = k ? P[k - 1][1] - P[k - 1][0] : 9, d = k < P.length ? P[k][1] - P[k][0] : 9; P.splice(e < d ? k - 1 : k, 1); k = -1; } }
  const fala = []; let a = ini; for (const p of P) { fala.push([a, p[0]]); a = p[1]; } fala.push([a, fim]);
  const S = fala.length, ritmo = fala.reduce((s, f) => s + f[1] - f[0], 0) / ac[N], forca = i => /[.?!]"?$/.test(palavras[i]) ? 2 : /[,:;]$/.test(palavras[i]) ? 1 : 0;
  const custo = Array.from({ length: S + 1 }, () => new Float64Array(N + 1).fill(1e9)), de = Array.from({ length: S + 1 }, () => new Int32Array(N + 1)); custo[0][0] = 0;
  for (let k = 1; k <= S; k++) {
    const d = fala[k - 1][1] - fala[k - 1][0], pa = k < S ? P[k - 1][1] - P[k - 1][0] : 9;
    for (let i = 0; i < N; i++) {
      if (custo[k - 1][i] > 1e8) continue; let dentro = 0;
      for (let j = i; j <= Math.min(N, i + 45); j++) {
        if (j > i + 1) dentro += [0, 0.7, 4][forca(j - 2)];
        const prev = (ac[j] - ac[i]) * ritmo, e = (d - prev) / (0.12 + 0.16 * Math.sqrt(Math.max(d, prev))); let c = custo[k - 1][i] + e * e + dentro;
        if (j === i) c += 3; if (k < S && j > i) { const f = forca(j - 1); c += f === 2 ? Math.max(0, 0.3 - pa) * 8 : f === 1 ? 0.2 : 0.5 + pa * 9; }
        if (c < custo[k][j]) { custo[k][j] = c; de[k][j] = i; }
      }
    }
  }
  const corte = [N]; for (let k = S, j = N; k > 0; k--) { j = de[k][j]; corte.unshift(j); }
  const t = [], trechos = [];
  for (let k = 0; k < S; k++) {
    const i = corte[k], j = corte[k + 1], d = fala[k][1] - fala[k][0], tot = ac[j] - ac[i];
    for (let q = i; q < j; q++) t[q] = [fala[k][0] + d * (ac[q] - ac[i]) / tot, fala[k][0] + d * (ac[q + 1] - ac[i]) / tot];
    if (j > i) trechos.push([+(d / (tot * ritmo)).toFixed(2), +fala[k][0].toFixed(2), palavras.slice(i, j).join(' ')]);
  }
  return { t, trechos };
}
