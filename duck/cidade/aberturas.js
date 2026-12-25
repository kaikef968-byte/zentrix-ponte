'use strict';
/* ABERTURA VARIÁVEL: os 3 primeiros segundos de cada episódio são uma cena própria da regra dele.
   A abertura é escrita em cenas.js com abertura({ lugar, camera, pose, ... }) e o programa NÃO gera o vídeo se:
   - as tomadas dos 3 primeiros segundos não forem de abertura;
   - houver carimbo ou placa de nome, ou faltar o marcador, a cobrança em cena ou a regra falada;
   - o lugar principal for o mesmo do episódio anterior;
   - o lugar, a câmera ou a pose repetirem os do episódio anterior, ou dois deles repetirem os de qualquer outro.
   Depois de aprovar um episódio, some a linha dele em USADAS (novo-episodio.ps1 copia esta lista). */

const USADAS = [ // [episódio, lugar da abertura, câmera, pose, lugar principal]
  ['07', 'rua-antiga', 'frente', 'aceno', 'rua-antiga'], ['08', 'rua-antiga', 'frente', 'aceno', 'rua-antiga'], ['09', 'rua-antiga', 'frente', 'aceno', 'rua-antiga'],
  ['10', 'avenida', 'lance', 'livre', 'torre'],
  ['11', 'porta', 'porta', 'segredo', 'porta'],
  ['12', 'prefeitura', 'frente', 'empurra', 'prefeitura']
];

// câmeras: (k de 0 a 1, t em segundos, alvo). Cada uma tem um jeito de chegar no Duck.
const CAMERAS = {
  chao: (k, t, a) => orb(k, V.add(a, [0, 1.6, 0]), V.add(a, [0, 0.6, 0]), 30, 25, -0.2, -0.05, -5.6, -4.4, 52),             // rente ao asfalto, olhando para cima
  queda: (k, t, a) => orb(Math.min(1, k * 1.5), V.add(a, [0, 7, -8]), a, 44, 23, 0.1, 0, 26, 1.8, 44),                            // despenca do alto até ele
  olho: (k, t, a) => { const s = suave(0.12, 0.8, k); return { olho: V.mix([0, 50, -34], V.add(a, [1.6, 1.8, -20]), s), alvo: a, fov: mix(34, 43, s) * GR, foco: mix(56, 20, s) }; }, // o olho da Prefeitura desce até ele (o Duck fica virado para ela; só na avenida)
  corrida: (k, t, a) => treme(orb(k, V.add(a, [0, 0.4, 0]), null, 21, 19, 0.2, -0.16, 0.2, 1.2, 46, 0.03 * Math.sin(t * 5)), t, 0.09),  // de ré na frente dele, tremendo
  volta: (k, t, a) => orb(k, a, null, 22, 19, 1.15, -0.1, 1.4, 1.0, 43),                                                          // dá meia-volta em torno dele (só em lugar aberto)
  espia: (k, t, a) => orb(k, V.add(a, [3.2, 0.4, 0]), V.add(a, [0.6, 0.4, 0]), 22, 21, -0.3, -0.05, 0.6, 1.0, 43, -0.06 * (1 - k)), // entra de lado, torta, como quem espia
  cara: (k, t, a) => orb(k, V.add(a, [0, 2.6, 1]), V.add(a, [0, 0.4, 0]), 8.5, 23, 0.06, -0.1, 0.4, 2.4, 42),                     // começa colada no rosto e abre
  teto: (k, t, a) => orb(k, V.add(a, [0, -1, 0]), a, 27, 23, 0.1, -0.04, 17, 6, 42),                                               // câmera de vigilância, no canto de cima
  porta: (k, t, a) => orb(k, a, null, 36, 32, -0.13, -0.02, 4.6, 3.4, 44),                                                           // um pouco de lado: porta, interfone e quem dorme atrás
  frente: (k, t, a) => orb(k, a, null, 26, 22, 0.06, -0.06, 2.2, 1.6, 44),
  lance: (k, t, a) => orb(k, a, null, 37, 32, -0.14, 0.04, 7, 5, 44)                                                                // de longe e um pouco de cima: a cena inteira da cobrança
};
// poses do Duck: (t, k) => o que muda nele
const POSES = {
  aceno: t => ({ bD: [0.4, 2.4 + 0.3 * Math.sin(t * 9)], bE: [0.1, 0.4], boca: 0.5 }),
  corre: t => ({ passo: t * 13, amp: 0.85, inclina: 0.14, boca: 0.3, sobr: 0.7, y: 0.35 * Math.abs(Math.sin(t * 13)) }),
  desafio: t => ({ bE: [-0.1, 0.62], bD: [-0.1, 0.62], abre: 0.16, cab: [-0.07, 0.12 * Math.sin(t * 2), 0.05], sobr: 0.7 }),
  encolhido: t => ({ achata: 0.86, bE: [1.7, -0.5], bD: [1.7, -0.5], cab: [0.16, 0.4 * Math.sin(t * 3), 0], triste: 1, sobr: 0.8, ginga: 0.02 * Math.sin(t * 34) }),
  assustado: t => ({ bE: [0.5, 2.0 + 0.1 * Math.sin(t * 21)], bD: [0.5, 2.0 - 0.1 * Math.sin(t * 21)], cab: [-0.12, 0.1 * Math.sin(t * 9), 0], susto: 1, sobr: 1 }),
  congelado: t => ({ pE: -0.6, pD: 0.3, bE: [0.9, 0.2], bD: [-0.7, 0.2], sE: 0.5, cab: [0, 0.35 * Math.sin(t * 6), 0], susto: 1, sobr: 0.9, ginga: 0.03 * Math.sin(t * 8) }),   // parado no meio do passo
  aponta: t => ({ bD: [1.62 + 0.07 * Math.sin(t * 9), 0.12], bE: [0.1, 0.5], inclina: 0.05, cab: [0, -0.1, 0.04], boca: 0.4 + 0.3 * Math.sin(t * 12), sobr: 0.7 }),
  segredo: t => ({ bD: [1.95, -0.52], bE: [0.1, 0.25], cab: [0.08, 0.2 * Math.sin(t * 2.4), 0.1], inclina: 0.09, sobr: 0.6 }),
  empurra: t => ({ bE: [1.5, 0.05], bD: [1.5, 0.05], inclina: 0.3, pE: 0.45, pD: -0.35, cab: [-0.2, 0, 0.04 * Math.sin(t * 20)], sobr: 0.9, triste: 1 }),
  livre: () => ({})
};
/* abertura({ lugar: 'praca', camera: 'queda', pose: 'desafio', regra: (t, k) => [peças da regra], ... })
   opções: x, z, giro, alvo [x,y,z], duck (t,k) => ajustes na pose, clima, sol, centro, m (opções da avenida), semPlaca */
function abertura(o) {
  if (!CAMERAS[o.camera] || !POSES[o.pose]) throw new Error('Abertura sem câmera ou pose conhecida: ' + o.camera + ' / ' + o.pose);
  const f = (t, d, k) => {
    const x = o.x || 0, z = o.z === undefined ? 1 : o.z, av = o.lugar === 'avenida', dentro = ['guiche', 'sala', 'casa', 'quarto'].includes(o.lugar);
    const L = [...(av ? (o.semPlaca ? avenida : avenidaRegra)(t, o.m) : dentro ? [lugar(o.lugar)] : fora(o.lugar, t)), ...duck(t, { x, z, giro: o.giro === undefined ? (o.camera === 'olho' ? PI : 0) : o.giro, ...POSES[o.pose](t, k), ...(o.duck ? o.duck(t, k) : {}) }), ...(o.regra ? o.regra(t, k) : [])];
    return { ...(dentro ? DENTRO : {}), ...(o.clima ? { clima: o.clima } : {}), ...(o.sol ? { sol: o.sol } : {}), ...(o.centro ? { centro: o.centro } : {}), L, c: CAMERAS[o.camera](k, t, o.alvo || [x, 5.6, z]) };
  };
  f.abertura = o; return f;
}
function conferirAbertura(C) {
  if (EP.livre) return; // só a demonstração da cidade usa isto
  if (EP.carimbo) throw new Error('Sem carimbo nem placa de nome na abertura: tire EP.carimbo.');
  if (!EP.marcador || !EP.marcador.valores.length) throw new Error('Falta o marcador no cenário (EP.marcador).');
  const antes = USADAS.filter(u => +u[0] < +EP.numero), ultimo = antes.length ? antes[antes.length - 1] : null;
  if (!LUGARES[EP.lugar] && EP.lugar !== 'avenida') throw new Error('Diga o lugar principal do episódio (EP.lugar).');
  if (ultimo && EP.lugar === ultimo[4]) throw new Error(`O lugar principal "${EP.lugar}" é o mesmo do episódio ${ultimo[0]}.`);
  const minhas = C.filter(c => c.ini < 2.95).map(c => { if (!c.faz.abertura) throw new Error(`A tomada ${c.cena} está nos 3 primeiros segundos e não é uma abertura.`); return c.faz.abertura; });
  if (!minhas.some(a => a.regra)) throw new Error('A abertura precisa mostrar a cobrança acontecendo (regra).');
  if (EP.palavras.filter(p => p[0] < 3).length < 9) throw new Error('A regra tem que ser falada nos 3 primeiros segundos (13 a 16 palavras).');
  for (const a of minhas) for (const [ep, l, c, p] of antes) { const n = (a.lugar === l) + (a.camera === c) + (a.pose === p); if (n > 1 || (n && ep === ultimo[0])) throw new Error(`Abertura repetida: ${a.lugar}/${a.camera}/${a.pose} parece a do episódio ${ep} (${l}/${c}/${p}).`); }
}