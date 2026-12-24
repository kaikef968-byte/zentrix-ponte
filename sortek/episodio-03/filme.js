'use strict';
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

// ---------- montagem de uma cena ----------
const C = EP.cenas.map((c, i) => ({ ...c, i, dur: c.fim - c.ini, tem: n => c.itens.includes(n) }));
function montar(c, t) {
  const o = [], mundo = desenharMundo(t, c.acao === 'feliz' && c.sortek ? 0.75 : NUNCA, NUNCA);
  if (!SEM_RUA[c.lugar]) o.push(...mundo.filter(d => !((c.lugar === 'campinho' || c.lugar === 'parque' || c.lugar === 'porta') && d.peca === W.grama)));
  if (G.lugar[c.lugar]) o.push({ peca: G.lugar[c.lugar], m: M.id(), fixa: true });
  const por = (n, ...ms) => o.push({ peca: G[n], m: M.de(...ms) });
  const so = c.gente.filter(g => g !== 'grupo'), n = so.length, grupo = c.gente.includes('grupo');
  const p = pose(c.acao, t, c.dur), sx = c.sortek && n && !c.acao.startsWith('pedras') ? -3.0 : 0; p.x += sx;
  if (c.lugar === 'bueiro' && c.sortek) p.x = -3;
  if (c.lugar === 'alagada' && !c.acao.startsWith('pedras')) p.y += 1.05; // em cima da pedra
  const na = []; so.forEach((g, i) => { // quem fala com o Sortek fica ao lado dele; sem ele, no centro
    if (g === 'lili' && c.acao === 'carregar') return;
    const x = c.sortek ? 3.1 + (i > 0 ? (i % 2 ? 2.8 : -1.0) : 0) : (i - (n - 1) / 2) * (n > 2 ? 3.9 : 5.4), z = c.sortek ? -0.5 - i * 2.2 : -(i % 2) * 1.4;
    if (g === 'lili' && c.lugar === 'quarto') { o.push(...pessoa('lili', 5.2, -5, PI / 2, { y: 4.6, inclina: 0 }).map(d => ({ ...d, m: M.mul(M.de(M.t(6.6, 5.0, -5), M.rz(-PI / 2), M.t(-5.2, -8.2, 5)), d.m) }))); return; }
    o.push(...pessoa(g, x, z, c.sortek ? -0.55 : 0.12 * Math.sin(t + i), atuar(g, c.ato, t, i))); na.push([x, z, g]);
  });
  if (grupo) { const T = ['gente1', 'gente2', 'gente3', 'gente4', 'crianca1', 'gente2', 'gente1']; T.forEach((g, i) => { const x = -9 + i * 3, z = -5.8 - (i % 2) * 1.6; if (c.lugar === 'alagada' && i % 2) return; o.push(...pessoa(g, x, z, -x * 0.05, { ...atuar(g, c.atoGrupo, t, i + 2) })); }); }
  if (c.sortek) o.push(...desenharSortek(p, t));

  // objetos
  if (c.lugar === 'alagada') o.push({ peca: G.agua, m: M.t(0, 0.55 + 0.05 * Math.sin(t * 1.8), 0), semSombra: true });
  if (c.lugar === 'bueiro') { o.push({ peca: G.agua, m: M.de(M.t(3, 0.12 + 0.35 * lim(t / c.dur, 0, 1), 0.6), M.s(0.088, 1, 0.08), M.t(0, 0, 8)), semSombra: true }); if (!c.colo) por('cachorro', M.t(3, -0.5 + 0.15 * Math.sin(t * 5), 0.4), M.s(1.35)); }
  if (c.colo === 'cachorro') por('cachorro', M.t(p.x, p.y + 4.6, p.z), M.ry(p.giro), M.t(0, 0, 2.6), M.ry(1.2), M.s(0.95));
  if (c.colo === 'lili') { const B = M.de(M.t(p.x, p.y + 6.1, p.z), M.ry(p.giro), M.t(2.2, 0, 2.7), M.rz(PI / 2 - 0.15)); o.push(...pessoa('lili', 0, 0, 0, { bE: [0.3, 0.1], bD: [0.3, 0.1], pE: -0.5, pD: -0.5 }).map(d => ({ ...d, m: M.mul(B, d.m) }))); }
  if (c.tem('cachorro') && !c.colo && c.lugar !== 'bueiro') por('cachorro', M.t(sx + (c.sortek ? 4.4 : 0), 0.2 * Math.abs(Math.sin(t * 6)), 2.4), M.ry(-0.7), M.s(1.2));
  if (c.tem('bola')) { const k = suave(0.8, 1.9, t % 2.4); por('bola', M.t(1.6 + 7.5 * k, 1 + 6 * k * (1 - k) + 5 * k, 2.4 - 13 * k), M.rx(-t * 6)); }
  if (c.tem('saco')) { const d = na[0]; if (d && c.ato === 'oferecer') por('saco', M.t(d[0] - (c.sortek ? 1.0 : -2.2), 7.4 + 0.12 * Math.sin(t * 3), d[1] + 3.9)); else por('saco', M.t(sx + 4.2, 1.3, 2.2)); }
  if (c.tem('moeda')) for (let i = 0; i < 5; i++) { const k = (t * 0.35 + i / 5) % 1; por('moeda', M.t(-1 + i * 1.3 + k * 3, i ? 9.5 - 9 * k : 0.7, 2.6 - i * 0.3), i ? M.ry(t * 5 + i) : M.rz(-t * 5), M.s(i ? 0.8 : 1.15)); }
  if (c.tem('cartaz')) por('cartaz', M.t(0, 0, -8.2));
  if (c.tem('brilho')) { const k = 1 + 0.12 * Math.sin(t * 6); if (c.sortek) por('brilho', M.t(p.x, p.y + 7.2, p.z + 2.1), M.rz(0.12 * Math.sin(t * 2)), M.s(k)); else por('brilho', M.t(c.lugar === 'quarto' ? -1 : 0, 7.5 + 0.3 * Math.sin(t * 2), 0), M.ry(Math.sin(t * 1.5) * 0.7), M.s(2.4 * k)); }
  if (c.tem('folhas')) for (let i = 0; i < 4; i++) { const a = i / 4 * 2 * PI + t * 0.9, d = 1 + 4.2 * suave(0, c.dur * 0.7, t); por('brilho', M.t(Math.cos(a) * d, 9.5 + Math.sin(t * 2 + i) + d * 0.6, 1.5 + Math.sin(a) * d * 0.5), M.ry(t * 2 + i), M.rz(t + i), M.s(1.0)); }
  if (c.tem('envelope')) { const k = suave(0.2, 0.9, t); por('envelope', M.t(0, 0.72, mix(-4.2, -1.2, k)), M.rx(-PI / 2 + 0.25), M.rz(0.15), M.s(1.15)); }
  if (c.tem('pombas')) for (let i = 0; i < 6; i++) { const k = (t * 0.45 + i / 6) % 1, x = mix(9, -9, k), y = 7 + i % 3 * 1.8 + Math.sin(k * 9 + i), a = Math.sin(t * 16 + i * 2) * 0.8, B = M.de(M.t(x, y, 1 + (i % 2) * 2.2), M.ry(-PI / 2)); por('pomba', B); por('asa', B, M.t(0.3, 0.15, 0), M.rz(a)); por('asa', B, M.t(-0.3, 0.15, 0), M.rz(PI - a)); }
  if (c.tem('carrinho')) por('carrinho', M.t(c.sortek ? 5.4 : 0, 0, -3.4), M.ry(-0.25));
  if (c.tem('tenis')) por(t > c.dur * 0.55 ? 'tenisverde' : 'tenis', M.t(2.5, 0.05, 1.6), M.ry(0.4), M.s(1.2));
  if (c.tem('cartas')) for (let i = 0; i < 6; i++) { const k = (t * 0.3 + i / 6) % 1; por('carta', M.t(Math.sin(i * 2.4) * 3.5, 8.5 - 7.5 * k, 2.6), M.rx(t * 2 + i), M.rz(t + i)); }

  // câmera: enquadra quem está em cena e chega perto devagar
  const cheio = grupo || c.tem('cartaz') || c.acao.startsWith('pedras') || ['escola', 'loja', 'campinho'].includes(c.lugar), k = lim(t / Math.max(c.dur, 0.1), 0, 1), lado = c.i % 2 ? 1 : -1;
  let dist = c.perto === 'pes' ? 15 : c.perto ? 17 : cheio ? 35 : (n && c.sortek) || n > 1 || c.lugar === 'bueiro' || c.lugar === 'quarto' ? 32 : 26, alvo = [c.perto === 'pes' ? sx : c.perto ? p.x : 0, c.perto === 'pes' ? 1.6 : c.perto ? 8.2 : cheio ? 9 : 7.8, 0], alto = c.perto === 'pes' ? 4.5 : 8.5;
  if (!c.sortek && !c.gente.length && !c.tem('brilho') && !c.tem('cartaz')) { dist = 20; alvo = c.tem('tenis') ? [2.5, 2.4, 0] : [0, 4.2, -2]; alto = 7; }
  const pop = 1 + 0.05 * (1 - suave(0, 0.22, t)), olho = [lado * mix(3.4, 0.6, suave(0, 1, k)) + alvo[0], alto + Math.sin(t * 0.8) * 0.12, dist * mix(1.05, 0.96, k) * pop];
  NOITE = c.noite === 2 ? 0.75 * suave(0, 1, k) : c.noite ? (c.lugar === 'quarto' ? 0.55 : 0.8) : 0;
  return { lista: o, cam: { olho, alvo, fov: 42 * GR, foco: V.len(V.sub(olho, [alvo[0], 8, 0])), rola: Math.sin(t * 0.8) * 0.006 } };
}

// ---------- carimbo e legenda, desenhados por cima ----------
let tela2d, cena3d, atual = -1;
function letreiros(t) {
  const g = tela2d, e = LARG / 1080; g.setTransform(e, 0, 0, e, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (EP.carimbo && t < 2.6) {
    const some = 1 - suave(2.2, 2.6, t), bate = 1 + 0.12 * Math.exp(-t * 9) * Math.cos(t * 30); g.save(); g.globalAlpha = some; g.translate(540, 400); g.rotate(-0.07); g.scale(bate, bate);
    let tam = 170, linhas; do { tam -= 6; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`; linhas = ['']; for (const p of EP.carimbo.split(' ')) { const u = linhas.length - 1, n = (linhas[u] + ' ' + p).trim(); if (linhas[u] && g.measureText(n).width > 820) linhas.push(p); else linhas[u] = n; } } while (tam > 60 && (linhas.length > 3 || linhas.some(l => g.measureText(l).width > 860)));
    const w = Math.max(...linhas.map(l => g.measureText(l).width)) + 90, h = linhas.length * tam * 1.1 + 70; g.fillStyle = '#fff8e6'; g.strokeStyle = '#c4201a'; g.lineWidth = 20; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 28); g.fill(); g.stroke();
    g.fillStyle = '#c4201a'; linhas.forEach((l, i) => g.fillText(l, 0, (i - (linhas.length - 1) / 2) * tam * 1.1 + tam * 0.04)); g.restore();
  }
  const L = EP.palavras; let a = 0, b = L.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (L[m][0] <= t + 1e-6) a = m; else b = m - 1; }
  if (L.length && t < DURACAO - 0.02) {
    const pal = L[a][1].toUpperCase(), k = 1 + 0.16 * (1 - suave(0, 0.1, t - L[a][0])); let tam = 128; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`; const lw = g.measureText(pal).width; if (lw > 940) { tam *= 940 / lw; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`; }
    g.save(); g.translate(540, 1500); g.scale(k, k); g.lineWidth = 30; g.strokeStyle = '#120c1c'; g.strokeText(pal, 0, 0); g.fillStyle = '#ffffff'; if (/TREVO|SORTE|SORTEK/.test(pal)) g.fillStyle = '#ffd21f'; g.fillText(pal, 0, 0); g.restore();
  }
}
function quadro(t) {
  let i = C.findIndex(c => t < c.fim - 1e-6); if (i < 0) i = C.length - 1; const c = C[i];
  if (i !== atual) { atual = i; T.fixaPronta = false; pintarPlacas(c.letreiro, c.placa); }
  const f = montar(c, Math.max(0, t - c.ini)); desenhar(f.lista, f.cam, t);
  tela2d.setTransform(1, 0, 0, 1, 0, 0); tela2d.drawImage(cena3d, 0, 0); letreiros(t);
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
      cx('mdia', cx('mdhd', u32(0, 0, 0, esc, tot), u16(0x55c4, 0)), cx('hdlr', u32(0, 0), txt('vide'), z(12), txt('Sortek\0')),
        cx('minf', cx('vmhd', u32(1, 0, 0)), cx('dinf', cx('dref', u32(0, 1), cx('url ', u32(1)))),
          cx('stbl', cx('stsd', u32(0, 1), avc1), cx('stts', u32(0, 1, am.length, d)), cx('stss', u32(0, chaves.length, ...chaves)), cx('stsc', u32(0, 1, 1, am.length, 1)), cx('stsz', u32(0, 0, am.length, ...am.map(a => a.d.length))), cx('stco', u32(0, 1, off)))))));
  const off = ftyp.length + moov(0).length + 8; return new Blob([ftyp, moov(off), cx('mdat', ...am.map(a => a.d))], { type: 'video/mp4' });
}
async function exportar(cv, aviso, total = QUADROS, gpu = false) {
  if (!window.VideoEncoder) throw new Error('Este navegador não tem WebCodecs. Use Chrome ou Edge atualizado.');
  let desc = null, erro = null, ult = -1; const am = [], base = { codec: 'avc1.640028', width: LARG, height: ALT, bitrate: Math.round(8e6 * Math.max(0.3, LARG * ALT / (1080 * 1920))), framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } };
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
  const manda = (rota, corpo) => fetch(rota, { method: 'POST', body: corpo }).then(r => { if (!r.ok) throw new Error('Servidor respondeu ' + r.status); });
  try {
    const esc = parseFloat(arg.get('escala')) || 1; cv.width = Math.round(1080 * esc / 2) * 2; cv.height = Math.round(1920 * esc / 2) * 2;
    cena3d = document.createElement('canvas'); cena3d.width = cv.width; cena3d.height = cv.height; tela2d = cv.getContext('2d', { alpha: false });
    iniciarMotor(cena3d); montarMundo(); montarSortek(); montarCenario();
    if (arg.has('quadros')) {
      for (const s of arg.get('quadros').split(',')) { quadro(+s); const b = await new Promise(r => cv.toBlob(r, 'image/png')); await manda('/foto?t=' + s, b); }
      return void await manda('/fim', 'ok');
    }
    if (arg.has('render')) {
      const x = gl.getExtension('WEBGL_debug_renderer_info'); await manda('/log', 'Desenhando com: ' + (x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'WebGL2'));
      const total = Math.min(QUADROS, Math.round((parseFloat(arg.get('segundos')) || DURACAO) * FPS)), v = await exportar(cv, async n => { if (n % 30 === 0 || n === total) await manda('/log', `quadro ${n}/${total}`); }, total, arg.has('gpu')); await manda('/video', v); return void await manda('/fim', 'ok');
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
