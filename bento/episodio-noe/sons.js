'use strict';
/* Cama de som contínua e efeitos, todos feitos por código. Cada efeito nasce de um acontecimento da tela (EFEITOS
   em cenas.js). Não há whoosh nem ruído varrendo. */
function somar(y, ini, dur, f) { const a = Math.round(ini * TAXA), n = Math.round(dur * TAXA); for (let i = 0; i < n && a + i < y.length; i++) y[a + i] += f(i / TAXA, i / n); }
const seno = f => Math.sin(2 * PI * f);
// varredura de frequência com fase certa
function voz(y, ini, dur, f0, f1, amp, env, harm = [1]) { let fase = 0; somar(y, ini, dur, (s, k) => { fase += mix(f0, f1, k) / TAXA; let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * seno(fase * (h + 1)); return v * amp * env(k, s); }); }
const sino = (y, t, f, amp, d = 0.9) => { for (const [m, a, q] of [[1, 1, 4], [2.01, 0.4, 7], [3.0, 0.15, 10]]) somar(y, t, d, s => seno(f * m * s) * a * amp * Math.exp(-s * q) * Math.min(1, s * 400)); };
function efeito(y, t, tipo, dura) {
  const r = semente(Math.round(t * 1000)), ar = k => Math.sin(PI * k);
  if (tipo === 'pop') voz(y, t, 0.11, 280, 820, 0.2, k => Math.sin(PI * k) ** 0.7);
  else if (tipo === 'ding') sino(y, t, 1318, 0.12);
  else if (tipo === 'brilho') [1047, 1319, 1568, 2093].forEach((f, i) => sino(y, t + i * 0.075, f, 0.06, 0.8));
  else if (tipo === 'chegada') { [523, 659, 784, 1047].forEach((f, i) => sino(y, t + i * 0.1, f, 0.085, 1.4)); }
  else if (tipo === 'batida') for (const [d, a] of [[0, 0.42], [0.17, 0.3]]) voz(y, t + d, 0.16, 90, 45, a, k => Math.exp(-k * 4) * Math.min(1, k * 30));
  else if (tipo === 'tensao') { voz(y, t, 1.0, 110, 98, 0.13, ar, [1, 0.5, 0.3]); voz(y, t, 1.0, 156, 139, 0.07, ar, [1, 0.4]); }
  else if (tipo === 'impacto') { voz(y, t, 0.55, 110, 34, 0.55, k => Math.exp(-k * 4.5) * Math.min(1, k * 60)); let z = 0; somar(y, t, 0.22, (s, k) => { z += (r() * 2 - 1 - z) * 0.08; return z * 0.7 * (1 - k) ** 3; }); }
  else if (tipo === 'rolar') { let z = 0; somar(y, t, 1.0, (s, k) => { z += (r() * 2 - 1 - z) * 0.025; return z * 1.3 * ar(k) * (0.55 + 0.45 * Math.abs(seno(7 * s))); }); }
  else if (tipo === 'lata') { [0, 0.16, 0.29].forEach((d, i) => { for (const [f, a] of [[523, 1], [846, 0.7], [1370, 0.5], [2230, 0.3]]) somar(y, t + d, 0.4, s => seno(f * (1 + i * 0.03) * s) * a * (0.11 - i * 0.025) * Math.exp(-s * 13)); }); }
  else if (tipo === 'bocejo') voz(y, t, 0.62, 175, 92, 0.12, k => Math.sin(PI * k) ** 1.4, [1, 0.6, 0.35, 0.2]);
  else if (tipo === 'ronco') { let fase = 0; somar(y, t, 0.8, (s, k) => { fase += (78 - 16 * k) / TAXA; return (seno(fase) + 0.6 * seno(fase * 2) + 0.35 * seno(fase * 3)) * 0.14 * ar(k) * (0.6 + 0.4 * seno(26 * s)); }); }
  else if (tipo === 'miau') { let fase = 0; somar(y, t, 0.55, (s, k) => { fase += (520 + 330 * Math.sin(PI * Math.min(1, k * 1.25))) / TAXA; return (seno(fase) + 0.45 * seno(2 * fase) + 0.2 * seno(3 * fase)) * 0.11 * ar(k) ** 0.8; }); }
  else if (tipo === 'chuva') { const D = dura || 2, n = Math.round(D * 70); for (let i = 0; i < n; i++) { const q = t + r() * D, f = 1800 + r() * 3200, a = (0.008 + r() * 0.014) * Math.min(1, (q - t) / 0.5, (t + D - q) / 0.6); somar(y, q, 0.03, s => seno(f * s) * a * Math.exp(-s * 190)); } }
  else if (tipo === 'trovao') { let z = 0; somar(y, t, 1.7, (s, k) => { z += (r() * 2 - 1 - z) * 0.018; return z * 2.4 * Math.min(1, k * 25) * (1 - k) ** 2 * (0.6 + 0.4 * Math.abs(seno(4.3 * s))); }); voz(y, t, 1.1, 72, 38, 0.3, k => Math.exp(-k * 3) * Math.min(1, k * 40)); }
  else if (tipo === 'martelo') { voz(y, t, 0.09, 430, 190, 0.3, k => Math.exp(-k * 5) * Math.min(1, k * 40), [1, 0.5, 0.25]); somar(y, t, 0.03, (s, k) => (r() * 2 - 1) * 0.12 * (1 - k) ** 3); }
  else if (tipo === 'agua') { let z = 0; somar(y, t, 0.6, (s, k) => { z += (r() * 2 - 1 - z) * 0.2; return z * 0.45 * Math.min(1, k * 30) * (1 - k) ** 2.5; }); for (let i = 0; i < 6; i++) voz(y, t + 0.08 + i * 0.06, 0.07, 500 + r() * 500, 900 + r() * 700, 0.04, k => Math.sin(PI * k)); }
  else if (tipo === 'passaro') for (let i = 0; i < 4; i++) voz(y, t + i * 0.16 + r() * 0.05, 0.09, 2400 + r() * 500, 3500 + r() * 600, 0.05, k => Math.sin(PI * k));
  else if (tipo === 'pomba') for (const q of [0, 0.3]) voz(y, t + q, 0.24, 470, 390, 0.11, k => Math.sin(PI * k) ** 1.5, [1, 0.25]);
  else if (tipo === 'elefante') voz(y, t, 0.6, 290, 470, 0.07, k => Math.sin(PI * k) ** 0.7, [1, 0.8, 0.6, 0.4, 0.25]);
  else if (tipo === 'festa') [784, 988, 1175, 1568].forEach((f, i) => sino(y, t + i * 0.09, f, 0.09, 0.8));
}
/* cama: acordes macios que trocam conforme o momento da história, mais um dedilhado bem baixo */
function cama(y) {
  const N = { C: [130.8, 196, 261.6, 329.6], Am: [110, 164.8, 220, 261.6], F: [87.3, 174.6, 220, 261.6], G: [98, 146.8, 196, 246.9], Dm: [73.4, 146.8, 220, 293.7], E: [82.4, 164.8, 207.7, 246.9] };
  const dur = y.length / TAXA, passo = 2.4;
  for (let n = 0, t = 0; t < dur; n++, t += passo) {
    let p = PARTES[0]; for (const q of PARTES) if (q[0] <= t + 0.6) p = q; const L = p[1].split(' '), c = N[L[n % L.length]];
    for (let i = 0; i < c.length; i++) for (const d of [-0.35, 0.35]) somar(y, t - 0.25, passo + 0.5, (s, k) => seno((c[i] + d) * s + i * 0.21) * 0.0085 * Math.min(1, k * 5, (1 - k) * 5));
    for (let j = 0; j < 4; j++) { const f = c[[1, 2, 3, 2][j]] * 2; somar(y, t + j * 0.6, 0.6, s => (seno(f * s) + 0.25 * seno(2 * f * s)) * 0.011 * Math.exp(-s * 6) * Math.min(1, s * 250)); }
  }
}
/* narração já nivelada + cama + efeitos, com volume final perto de -14 LUFS */
function mixar(narracao, segundos) {
  const y = new Float32Array(Math.round(segundos * TAXA)); y.set(narracao.subarray(0, y.length));
  const v = volume(y, -14.4).y, fundo = new Float32Array(y.length); cama(fundo); for (const [t, q, d] of EFEITOS) efeito(fundo, t, q, d);
  for (let i = 0; i < v.length; i++) v[i] += fundo[i] * Math.min(1, i / 4800, (v.length - i) / 24000);
  return volume(v, -14, 0.86);
}
