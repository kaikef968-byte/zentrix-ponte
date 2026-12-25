'use strict';
/* Trilha do episódio, feita só com código (nada copiado de referência): cama contínua por baixo da voz e os efeitos.
   - cama: ronco grave da cidade, chiado de rua e uma batida abafada, a uns -30 dB: nunca há silêncio;
   - abertura: impacto no quadro 1 e um estalo na primeira troca de plano;
   - troca grande de cena: whoosh ou pop (no máximo um a cada 5,5 s);
   - ding quando o marcador muda; tensao e impacto onde EP.efeitos pedir; som de volta ao começo no fim. */

const NIVEL_CAMA = -30; // dB

function efeito(nome) {
  const dur = { impacto: 0.7, whoosh: 0.45, pop: 0.14, ding: 0.9, tensao: 1.6, loop: 1.1 }[nome];
  if (!dur) throw new Error('Efeito desconhecido: ' + nome);
  const n = Math.round(dur * TAXA), x = new Float32Array(n), r = semente(nome.length * 131 + 7); let f = 0, a = 0, b = 0;
  for (let i = 0; i < n; i++) {
    const t = i / TAXA, u = i / n, ruido = r() * 2 - 1; let v = 0;
    if (nome === 'impacto') { f += 2 * PI * (38 + 110 * Math.exp(-t * 16)) / TAXA; a += 0.08 * (ruido - a); v = Math.sin(f) * Math.exp(-t * 6) + 0.7 * a * Math.exp(-t * 14); }
    else if (nome === 'whoosh') { const k = 0.02 + 0.3 * Math.sin(PI * u) ** 2; a += k * (ruido - a); b += k * (a - b); v = (a - 0.6 * b) * 1.6 * Math.sin(PI * u) ** 2; }
    else if (nome === 'pop') { f += 2 * PI * (260 + 620 * u) / TAXA; v = 0.8 * Math.sin(f) * Math.sin(PI * u); }
    else if (nome === 'ding') { v = (0.6 * Math.sin(2 * PI * 1318.5 * t) + 0.3 * Math.sin(2 * PI * 1975.5 * t) + 0.12 * Math.sin(2 * PI * 2637 * t)) * Math.exp(-t * 5) * Math.min(1, t * 300); }
    else if (nome === 'tensao') { const s = Math.sin(2 * PI * 92.5 * t) + Math.sin(2 * PI * 98 * t) + 0.5 * Math.sin(2 * PI * (185 + 40 * u) * t); v = s * 0.36 * (0.7 + 0.3 * Math.sin(2 * PI * (6 + 8 * u) * t)) * Math.min(1, u * 3) * Math.min(1, (1 - u) * 8); }
    else { f += 2 * PI * (880 - 660 * u) / TAXA; a += 0.12 * (ruido - a); v = (0.55 * Math.sin(f) + 0.5 * a) * u ** 1.5 * Math.min(1, (1 - u) * 14); }
    x[i] = v;
  }
  return x;
}
const GANHO = { impacto: 0.42, whoosh: 0.3, pop: 0.2, ding: 0.22, tensao: 0.2, loop: 0.3 };

function cama(n) {
  const x = new Float32Array(n), r = semente(2512); let a = 0, b = 0, c = 0, q = 0;
  for (let i = 0; i < n; i++) {
    const t = i / TAXA, ruido = r() * 2 - 1, batida = t % 0.667;
    a += 0.015 * (ruido - a); b += 0.25 * (ruido - b); c += 0.001 * (a - c);
    x[i] = 0.5 * Math.sin(2 * PI * 55 * t) + 0.22 * Math.sin(2 * PI * 82.4 * t + Math.sin(2 * PI * 0.11 * t)) + 0.18 * Math.sin(2 * PI * 110 * t) * (0.6 + 0.4 * Math.sin(2 * PI * 0.23 * t))
      + 2.2 * (a - c) + 0.05 * b + 0.9 * Math.sin(2 * PI * 62 * batida) * Math.exp(-batida * 14);
    q += x[i] * x[i];
  }
  const g = Math.pow(10, NIVEL_CAMA / 20) / Math.sqrt(q / n); for (let i = 0; i < n; i++) x[i] *= g * Math.min(1, i / 2400);
  return x;
}

// lista [segundo, efeito] do episódio inteiro
function marcacoes(cenas) {
  const L = [[0.02, 'impacto']], primeiro = cenas.length ? cortesDe(cenas[0]) : 1;
  L.push([primeiro > 1 ? cenas[0].dur / primeiro : 1.5, 'pop']);
  let ultimo = 0, vez = 0;
  for (const c of cenas.slice(1)) if (c.ini >= 3 && c.ini - ultimo >= 5.5 && c.ini < EP.duracao - 1.5) { L.push([Math.max(0, c.ini - 0.18), vez++ % 2 ? 'pop' : 'whoosh']); ultimo = c.ini; }
  for (const [t] of (EP.marcador ? EP.marcador.valores : []).slice(1)) L.push([t, 'ding']);
  L.push(...(EP.efeitos || []), [EP.duracao - 1.1, 'loop']);
  return L.sort((a, b) => a[0] - b[0]);
}
// voz (ou nada) + cama + efeitos
function sonorizar(voz, segundos, cenas) {
  const n = Math.round(segundos * TAXA), y = new Float32Array(n), base = cama(Math.round(EP.duracao * TAXA)), L = marcacoes(cenas);
  for (let i = 0; i < n; i++) y[i] = (voz && voz[i] || 0) + (base[i] || 0);
  for (const [t, nome] of L) { const e = efeito(nome), ini = Math.round(t * TAXA); for (let i = 0; i < e.length && ini + i < n; i++) y[ini + i] += e[i] * GANHO[nome]; }
  for (let i = 0; i < n; i++) y[i] = lim(y[i], -0.89, 0.89);
  return { y, efeitos: L.filter(m => m[0] < segundos) };
}
// trechos de meio segundo abaixo de -45 dB
function silencio(x) { const P = TAXA / 2; let m = 0, n = 0; for (let i = 0; i + P <= x.length; i += P) { let s = 0; for (let k = i; k < i + P; k++) s += x[k] * x[k]; n++; if (10 * Math.log10(s / P + 1e-12) < -45) m++; } return n ? m / n : 0; }
