'use strict';
/* Motor de desenho 3D (so a parte tecnica: luz, sombra, materiais), no preset leve. Nao tem cenario nenhum aqui.
   Da cidade do Duck: ceu pesado com nuvens, climas (dia, tarde, noite, dentro), asfalto molhado, concreto, tijolo,
   listra de barreira, fachada de torre e 32 placas com texto. */

// ---------- matemática ----------
const PI = Math.PI, GR = PI / 180;
const lim = (x, a, b) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const suave = (a, b, t) => { t = lim((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]),
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  mix: (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]
};
const M = { // matrizes 4x4 em ordem de coluna
  id: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  mul(a, b) {
    const o = new Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  },
  t: (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1],
  s: (x, y = x, z = x) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1],
  rx: a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; },
  ry: a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; },
  rz: a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; },
  de: (...ms) => ms.reduce((a, b) => M.mul(a, b)),
  persp(fov, asp, n, f) {
    const k = 1 / Math.tan(fov / 2);
    return [k / asp, 0, 0, 0, 0, k, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0];
  },
  orto: (r, t, n, f) => [1 / r, 0, 0, 0, 0, 1 / t, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1],
  olhar(e, c, up) {
    const z = V.norm(V.sub(e, c)), x = V.norm(V.cross(up, z)), y = V.cross(z, x);
    return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V.dot(x, e), -V.dot(y, e), -V.dot(z, e), 1];
  },
  p: (m, v) => [m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14]],
  d: (m, v) => V.norm([m[0] * v[0] + m[4] * v[1] + m[8] * v[2], m[1] * v[0] + m[5] * v[1] + m[9] * v[2], m[2] * v[0] + m[6] * v[1] + m[10] * v[2]])
};
// sorteio com semente: todo render sai idêntico
function semente(n) { let s = n >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const cor = h => [16, 8, 0].map(k => Math.pow(((h >> k) & 255) / 255, 2.2));

// tipos de material (ver o fragment shader)
const PLASTICO = 0, TECIDO = 1, MADEIRA = 2, PISO = 3, TERRA = 4, PAPELAO = 5, FOLHA = 6, JANELA = 7, ROSTO = 8, PEDRA = 9, CAPA = 10, CABELO = 11, NUVEM = 12, MEIA = 13, REBOCO = 14, ASFALTO = 15, CONCRETO = 16, TIJOLO = 17, LISTRA = 18, FACHADA = 19, LETREIRO = 20; // LETREIRO + n = placa n (0 a 31)

// ---------- construtor de malhas ----------
class Malha {
  constructor() { this.v = []; this.i = []; this.n = 0; this.m = M.id(); this.mat(0xffffff); }
  mat(c, tipo = PLASTICO, brilho = 0.3, vento = 0, luz = 0) { this.c = Array.isArray(c) ? c : cor(c); this.a = [tipo, brilho, vento, luz]; return this; }
  em(m, f) { const g = this.m; this.m = M.mul(g, m); f(this); this.m = g; return this; }
  vert(p, n, c = this.c) {
    const q = M.p(this.m, p), k = M.d(this.m, n), a = this.a;
    this.v.push(q[0], q[1], q[2], k[0], k[1], k[2], c[0], c[1], c[2], p[0], p[1], p[2], a[0], a[1], a[2], a[3]);
    return this.n++;
  }
  // caixa com quinas arredondadas; "def" deforma os pontos (afunilar, inclinar)
  caixa(w, h, d, r = 0.06, k = 2, def = null) {
    const H = [w / 2, h / 2, d / 2]; r = Math.min(r, H[0], H[1], H[2]);
    const eixo = a => { const o = []; for (let i = 0; i <= k; i++) o.push(-H[a] + r * i / k); for (let i = 0; i <= k; i++) o.push(H[a] - r + r * i / k); return o; };
    const g = [eixo(0), eixo(1), eixo(2)], N = 2 * k + 2;
    for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
      const b = (a + 1) % 3, c = (a + 2) % 3, ini = this.n;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const p = [0, 0, 0]; p[a] = s * H[a]; p[b] = g[b][i]; p[c] = g[c][j];
        const q = p.map((x, e) => lim(x, -H[e] + r, H[e] - r)), n = V.norm(V.sub(p, q));
        let o = V.add(q, V.mul(n, r)); if (def) o = def(o);
        this.vert(o, n);
      }
      for (let i = 0; i < N - 1; i++) for (let j = 0; j < N - 1; j++) { const x = ini + i * N + j; this.i.push(x, x + 1, x + N, x + 1, x + N + 1, x + N); }
    }
    return this;
  }
  cx(x, y, z, w, h, d, r, k) { return this.em(M.t(x, y, z), b => b.caixa(w, h, d, r, k)); }
  // superfície paramétrica com normais calculadas
  pano(nu, nv, f, fc = null) {
    const P = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.push(f(i / nu, j / nv));
    const at = (i, j) => P[lim(i, 0, nu) * (nv + 1) + lim(j, 0, nv)], ini = this.n;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const n = V.norm(V.cross(V.sub(at(i, j + 1), at(i, j - 1)), V.sub(at(i + 1, j), at(i - 1, j))));
      this.vert(at(i, j), n, fc ? fc(i / nu, j / nv) : this.c);
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const x = ini + i * (nv + 1) + j; this.i.push(x, x + 1, x + nv + 1, x + 1, x + nv + 2, x + nv + 1); }
    return this;
  }
  cil(r0, r1, h, s = 16) {
    this.pano(s, 1, (u, v) => [Math.cos(u * 2 * PI) * mix(r0, r1, v), v * h, Math.sin(u * 2 * PI) * mix(r0, r1, v)]);
    for (const [y, r, n] of [[0, r0, -1], [h, r1, 1]]) {
      const o = this.vert([0, y, 0], [0, n, 0]);
      for (let i = 0; i <= s; i++) this.vert([Math.cos(i / s * 2 * PI) * r, y, Math.sin(i / s * 2 * PI) * r], [0, n, 0]);
      for (let i = 0; i < s; i++) this.i.push(o, o + 1 + i, o + 2 + i);
    }
    return this;
  }
  bola(x, y, z, rx, ry = rx, rz = rx, s = 12) {
    const ini = this.n;
    for (let i = 0; i <= s; i++) for (let j = 0; j <= s; j++) {
      const a = i / s * PI, b = j / s * 2 * PI, n = [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)];
      this.vert([x + n[0] * rx, y + n[1] * ry, z + n[2] * rz], V.norm([n[0] / rx, n[1] / ry, n[2] / rz]));
    }
    for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) { const q = ini + i * (s + 1) + j; this.i.push(q, q + 1, q + s + 1, q + 1, q + s + 2, q + s + 1); }
    return this;
  }
  // tubo que segue pontos; raio(t) devolve [largura, espessura]
  tubo(pts, raio, s = 8, cima = [0, 0, 1]) {
    const n = pts.length, ini = this.n;
    for (let i = 0; i < n; i++) {
      const t = V.norm(V.sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]));
      let x = V.cross(cima, t); if (V.len(x) < 0.05) x = V.cross([1, 0.1, 0], t); x = V.norm(x);
      const y = V.cross(t, x), [rx, ry] = raio(i / (n - 1));
      for (let j = 0; j <= s; j++) {
        const a = j / s * 2 * PI, c = Math.cos(a), k = Math.sin(a);
        this.vert(V.add(pts[i], V.add(V.mul(x, c * rx), V.mul(y, k * ry))), V.norm(V.add(V.mul(x, c * ry + 1e-4), V.mul(y, k * rx + 1e-4))));
      }
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < s; j++) { const q = ini + i * (s + 1) + j; this.i.push(q, q + 1, q + s + 1, q + 1, q + s + 2, q + s + 1); }
    return this;
  }
  curva(a, b, c, n, raio, s, cima) { // bezier quadrática
    const P = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; P.push([0, 1, 2].map(k => u * u * a[k] + 2 * u * t * b[k] + t * t * c[k])); }
    return this.tubo(P, raio, s, cima);
  }
  // polígono "estrelado" com volume e borda macia
  chapa(poly, esp, borda = 0, centro = null, claro = null) {
    const n = poly.length, C = centro || [poly.reduce((s, p) => s + p[0], 0) / n, poly.reduce((s, p) => s + p[1], 0) / n], z = esp / 2;
    const dir = p => V.norm([p[0] - C[0], p[1] - C[1], 0]);
    for (const s of [1, -1]) {
      const o = this.vert([C[0], C[1], s * z], [0, 0, s], claro || this.c), r = this.n;
      for (const p of poly) { const d = dir(p); this.vert([p[0] - d[0] * borda, p[1] - d[1] * borda, s * z], [d[0] * 0.3, d[1] * 0.3, s]); }
      for (let i = 0; i < n; i++) this.i.push(o, r + i, r + (i + 1) % n);
      const e = this.n;
      for (const p of poly) { const d = dir(p); this.vert([p[0] - d[0] * borda, p[1] - d[1] * borda, s * z], [d[0] * 0.5, d[1] * 0.5, s]); this.vert([p[0], p[1], 0], [d[0], d[1], s * 0.15]); }
      for (let i = 0; i < n; i++) { const a = e + i * 2, b = e + ((i + 1) % n) * 2; this.i.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    return this;
  }
  trevo(folhas, tam, esp = 0.1, det = 16, verde = 0x2f9e2c, claro = 0x6fd04a, caule = true) {
    const A = this.a.slice(), pts = [];
    for (let i = 0; i < det; i++) {
      const t = i / det * 2 * PI, x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      pts.push([x / 31 * tam, (y + 17) / 29 * tam]);
    }
    for (let f = 0; f < folhas; f++) this.em(M.rz(f / folhas * 2 * PI + (folhas === 4 ? 0.5 : 0)), b => {
      b.c = cor(verde); b.chapa(pts, esp * tam, 0.09 * tam, [0, 0.55 * tam], cor(claro));
    });
    if (caule) { this.c = cor(verde); this.curva([0, 0, 0], [0.05 * tam, -0.7 * tam, 0], [0.35 * tam, -1.25 * tam, 0], 4, () => [0.05 * tam, 0.05 * tam], 5); }
    this.a = A; return this;
  }
  gpu() { return new Peca(this); }
}

// ---------- shaders ----------
const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec3 c; layout(location=3) in vec3 l; layout(location=4) in vec4 a;
uniform mat4 uM,uVP,uSol; uniform float uT;
invariant gl_Position;
out vec3 vP,vN,vC,vL; out vec4 vA,vS;
void main(){
  vec4 w=uM*vec4(p,1.);
  float f=uT*1.9+w.x*.8+w.z*.6;
  w.x+=a.z*(sin(f)+.4*sin(f*2.3+w.y)); w.z+=a.z*.6*cos(f*.8+w.y*.5);
  vP=w.xyz; vN=mat3(uM)*n; vC=c; vL=l; vA=a; vS=uSol*w; gl_Position=uVP*w;
}`;
const FS_SOMBRA = `#version 300 es
precision mediump float; void main(){}`;
const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vP,vN,vC,vL; in vec4 vA,vS;
uniform vec3 uOlho,uDirSol; uniform sampler2DShadow uSombra; uniform sampler2D uRosto,uPlaca; uniform vec3 uKSol,uKCeu,uKChao,uKNev; uniform float uDens;
out vec4 o;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sombra(vec3 N){
  vec3 q=vS.xyz/vS.w*.5+.5; if(q.x<.0||q.x>1.||q.y<.0||q.y>1.||q.z>1.) return 1.;
  float bias=.0016+.0040*(1.-max(dot(N,uDirSol),0.)), s=0., an=h3(vP*37.)*6.28;
  for(int i=0;i<4;i++){float r=sqrt((float(i)+.5)/4.)*.0017,t=float(i)*2.4+an; s+=texture(uSombra,vec3(q.xy+r*vec2(cos(t),sin(t)),q.z-bias));}
  vec2 b=smoothstep(vec2(.5),vec2(.44),abs(q.xy-.5)); return mix(1.,s/4.,b.x*b.y);
}
void main(){
  int k=int(vA.x+.5); vec3 N=normalize(vN),E=normalize(uOlho-vP),C=vC; float br=vA.y,trans=0.,velu=0.,poca=0.,luzJ=0.,hz=abs(vN.x)>.6?vP.z:vP.x;
  if((k==6||k==10)&&dot(N,E)<0.) N=-N;
  if(k==1||k==10){ float t=ru(vL*vec3(38.,38.,38.))*.5+ru(vL*9.)*.5; C*=.9+.2*t; velu=.22; N=normalize(N+.10*(vec3(ru(vL*30.),ru(vL*30.+7.),ru(vL*30.+13.))-.5)); if(k==10)trans=.18; }
  else if(k==2){ float g=ru(vec3(vL.x*9.,vL.y*1.1,vL.z*9.)); float v=ru(vec3(vL.x*30.,vL.y*2.,vL.z*30.)); C*=.72+.38*g+.18*v; }
  else if(k==3){
    vec2 u=vP.xz; float lin=floor(u.y/2.7); u.x+=lin*1.45; vec2 id=vec2(floor(u.x/3.6),lin); vec2 f=vec2(fract(u.x/3.6)*3.6,fract(u.y/2.7)*2.7);
    float d=min(min(f.x,3.6-f.x),min(f.y,2.7-f.y)); float tom=h3(vec3(id,3.));
    C*=.86+.24*tom; C=mix(C,C*vec3(1.05,.98,.93),h3(vec3(id,9.))); C*=.88+.16*ru(vP*2.3)+.10*ru(vP*19.); C*=mix(.5,1.,smoothstep(.01,.075,d));
    vec2 g=vec2(f.x<1.8?-1.:1.,f.y<1.35?-1.:1.)*vec2(1.-smoothstep(.02,.13,min(f.x,3.6-f.x)),1.-smoothstep(.02,.13,min(f.y,2.7-f.y)));
    N=normalize(N+vec3(g.x,0.,g.y)*.35);
  }
  else if(k==4){ C*=.65+.5*ru(vP*1.3)+.25*ru(vP*8.); }
  else if(k==5){ C*=.88+.12*ru(vL*vec3(4.,40.,4.))+.10*ru(vL*22.); }
  else if(k==6){ trans=.45; }
  else if(k==7){ C*=.85+.3*ru(vL*2.); }
  else if(k==8){ if(vN.z>-2.&&vL.z>.9){ vec4 t=texture(uRosto,vec2(vL.x,vL.y)/3.2+.5); C=pow(mix(pow(C,vec3(1./2.2)),t.rgb/max(t.a,.001),t.a),vec3(2.2)); br=mix(br,.55,t.a);} }
  else if(k==9){ C*=.75+.3*ru(vP*3.)+.2*ru(vP*14.); N=normalize(N+.25*(vec3(ru(vP*7.),ru(vP*7.+5.),ru(vP*7.+9.))-.5)); }
  else if(k==11){ float s=ru(vec3(vL.x*14.,vL.y*3.,vL.z*14.)); C*=.7+.7*s; }
  else if(k==13){ float s=fract(vL.y*1.55-vL.z*.55+.12); float m=smoothstep(.47,.5,s)*smoothstep(1.,.97,s); C=mix(C,vec3(.87,.88,.82),m); C*=.86+.2*ru(vL*34.); velu=.25; }
  else if(k==14){ C*=.9+.14*ru(vP*2.)+.06*ru(vP*20.); }
  else if(k==15){ C*=.62+.35*ru(vP*2.1)+.35*ru(vP*21.); float m=ru(vec3(vP.xz*.21,3.))*.7+ru(vec3(vP.xz*.9,8.))*.3; poca=smoothstep(.54,.62,m)*step(.5,vN.y); C*=1.-.45*poca; }
  else if(k==16){ float y=vP.y+.4,a=abs(vN.y)>.6?vP.z:y; vec2 f=vec2(fract(hz/4.2)*4.2,fract(a/3.1)*3.1); float d=min(min(f.x,4.2-f.x),min(f.y,3.1-f.y)); C*=.80+.16*h3(vec3(floor(hz/4.2),floor(a/3.1),2.))+.16*ru(vP*1.1)+.10*ru(vP*16.); C*=1.-.34*smoothstep(.5,.85,ru(vec3(hz*1.5,y*.10,4.))); C*=mix(.55,1.,smoothstep(.02,.07,d)); }
  else if(k==17){ float l=floor(vP.y/.62),x=hz+mod(l,2.)*.8; vec2 f=vec2(fract(x/1.6)*1.6,fract(vP.y/.62)*.62); float d=min(min(f.x,1.6-f.x),min(f.y,.62-f.y)); C*=.68+.5*h3(vec3(floor(x/1.6),l,5.))+.12*ru(vP*14.); C=mix(vec3(.13,.12,.12),C,smoothstep(.02,.07,d)); }
  else if(k==18){ C=mix(C,vec3(.80,.78,.76),step(.5,fract((vL.x+vL.y)*.62))); C*=.88+.18*ru(vP*5.); }
  else if(k==19){ vec2 g=vec2(hz/2.5,vP.y/3.3),f=fract(g); float j=step(.2,f.x)*step(f.x,.8)*step(.22,f.y)*step(f.y,.78)*step(abs(vN.y),.5),s=h3(vec3(floor(g),7.)); C=mix(C*(.9+.2*ru(vP*.6)),vec3(.035,.04,.055),j); luzJ=j*step(.80,s)*(s>.95?2.:1.); }
  else if(k>=20&&vL.z<=.1){ C=vec3(.03,.03,.036); }
  else if(k>=20){ vec2 q=vL.xy/vec2(6.,3.)+.5; int n=k-20; C=pow(texture(uPlaca,(vec2(float(n%4),float(7-n/4))+clamp(q,.01,.99))/vec2(4.,8.)).rgb,vec3(2.2)); }
  float nl=dot(N,uDirSol), sm=nl>-.25||trans>0.?sombra(N):0.;
  float dif=k==12?nl*.5+.5:max(nl,0.);
  vec3 sol=uKSol, ceu=uKCeu, chao=uKChao;
  vec3 amb=mix(chao,ceu,N.y*.5+.5)*.82+vec3(.10,.085,.07)*max(dot(N,E),0.)*2.*min(1.,ceu.b*2.);
  vec3 L=C*(sol*dif*sm+amb);
  L+=C*vC*trans*sol*max(-nl*.6+.25,0.)*mix(.35,1.,sm);
  vec3 H=normalize(uDirSol+E); float ex=exp2(2.+br*8.);
  L+=sol*sm*max(nl,0.)*pow(max(dot(N,H),0.),ex)*(ex+8.)/90.*br*.42;
  float fr=pow(1.-max(dot(N,E),0.),4.); L+=ceu*fr*(.10+.35*br)*(k==6||k==3||k==4?.25:1.); L+=C*velu*pow(1.-max(dot(N,E),0.),2.);
  L+=C*vA.w; if(poca>0.) L=mix(L,uKNev*(.55+.5*ru(vec3(vP.x*.5,vP.z*.22,1.))),poca*(.22+.6*fr)); if(luzJ>0.) L+=(luzJ>1.5?vec3(1.1,.10,.07):vec3(1.05,.42,.16))*.85;
  float ds=length(uOlho-vP); L=mix(L,uKNev,k==12?0.:(1.-exp(-max(ds-34.,0.)*uDens))*.82);
  o=vec4(L,1.);
}`;
const VS_TELA = `#version 300 es
out vec2 u; void main(){ u=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(u*2.-1.,1.,1.); }`;
const FS_CEU = `#version 300 es
precision highp float; in vec2 u; uniform float uIncl,uGiro,uT; uniform vec3 uTopo,uBase; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float ru(vec2 x){ vec2 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){ float y=u.y*.85+uIncl, a=max(y,0.); vec2 q=vec2((u.x-.5)*.55+uGiro,1.)*3.4/(.34+a*.8)+vec2(uT*.05,uT*.02); float n=0.,g=.5; for(int i=0;i<5;i++){ n+=ru(q)*g; q=q*2.03+7.3; g*=.5; }
  vec3 c=mix(uBase,uTopo,smoothstep(.12,.95,y)); float m=smoothstep(.34,.66,n); c=mix(c*1.35,c*.55,m); c+=uBase*.30*smoothstep(.10,.0,abs(n-.44))*(1.-smoothstep(.2,1.,y)); o=vec4(c,1.); }`;
const FS_AO = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uZ; uniform vec4 uPr; out vec4 o;
float zl(vec2 q){ float d=texture(uZ,q).r*2.-1.; return uPr.z*2.*uPr.w/(uPr.w+uPr.z-d*(uPr.w-uPr.z)); }
vec3 vp(vec2 q){ float z=zl(q); return vec3((q*2.-1.)*uPr.xy*z,-z); }
void main(){
  vec3 P=vp(u); if(-P.z>uPr.w*.9){o=vec4(1);return;}
  vec3 N=normalize(cross(dFdx(P),dFdy(P))); float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.28,s=0.,R=1.1;
  for(int i=0;i<6;i++){ float r=(float(i)+.6)/6.,t=a+float(i)*2.4; vec2 q=u+vec2(cos(t),sin(t)*uPr.x/uPr.y)*r*R/(uPr.x*-P.z*2.);
    vec3 d=vp(q)-P; float l=length(d); s+=max(dot(N,d)/(l+.001)-.12,0.)*smoothstep(R*1.6,R*.3,l); }
  o=vec4(vec3(clamp(1.-s/6.*2.1,0.,1.)),1.);
}`;
const FS_BRILHO = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uC; uniform vec2 uD; uniform float uLimiar; out vec4 o;
void main(){ vec3 s=vec3(0); float w=0.; for(int i=-3;i<=3;i++){ float g=exp(-float(i*i)/5.); vec3 c=min(texture(uC,u+uD*float(i)).rgb,vec3(6.)); if(uLimiar>0.) c*=smoothstep(uLimiar,uLimiar+1.,max(c.r,max(c.g,c.b))); s+=c*g; w+=g; } o=vec4(s/w,1.); }`;
const FS_FINAL = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uC,uZ,uAO,uB; uniform vec4 uPr; uniform vec2 uPx; uniform float uFoco,uFade; out vec4 o;
float zl(vec2 q){ float d=texture(uZ,q).r*2.-1.; return uPr.z*2.*uPr.w/(uPr.w+uPr.z-d*(uPr.w-uPr.z)); }
float coc(float z){ return clamp((abs(z-uFoco)-3.5)/z*7.,0.,3.); }
void main(){
  float z=zl(u),r=coc(z); vec3 c=texture(uC,u).rgb; float w=1.;
  if(r>.4) for(int i=0;i<8;i++){ float q=sqrt((float(i)+.5)/8.)*r,t=float(i)*2.4; vec2 v=u+vec2(cos(t),sin(t))*q*uPx; float zz=zl(v); float k=zz<z-2.?smoothstep(.2,1.5,coc(zz)):1.; c+=min(texture(uC,v).rgb,vec3(5.))*k; w+=k; }
  c/=w; float ao=0.; for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++) ao+=texture(uAO,u+(vec2(i,j)-.5)*uPx*2.).r; ao/=16.;
  c*=mix(vec3(.10,.09,.16),vec3(1.),ao); c+=texture(uB,u).rgb*.13;
  c*=.70; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.38); c*=mix(vec3(1.09,.93,.91),vec3(1.),smoothstep(.15,.85,l));
  vec2 q=u-.5; c*=1.-dot(q,q)*.42; o=vec4(c*uFade,1.);
}`;

// ---------- desenho ----------
const CLIMAS = { // luz do sol, luz do ceu, luz do chao, nevoa e as duas cores do ceu
  dia: { sol: [2.5, 2.2, 1.92], ceu: [0.52, 0.55, 0.64], chao: [0.38, 0.33, 0.33], nevoa: [0.60, 0.52, 0.54], dens: 0.0075, base: [0.98, 0.72, 0.66], topo: [0.25, 0.27, 0.34] },
  tarde: { sol: [2.9, 1.66, 1.05], ceu: [0.46, 0.42, 0.52], chao: [0.38, 0.27, 0.25], nevoa: [0.80, 0.33, 0.25], dens: 0.0058, base: [1.55, 0.48, 0.26], topo: [0.20, 0.13, 0.19] },
  noite: { sol: [1.0, 1.06, 1.36], ceu: [0.34, 0.36, 0.50], chao: [0.32, 0.21, 0.21], nevoa: [0.17, 0.09, 0.12], dens: 0.0085, base: [0.42, 0.11, 0.10], topo: [0.03, 0.035, 0.065] },
  dentro: { sol: [2.3, 2.0, 1.7], ceu: [0.52, 0.52, 0.57], chao: [0.42, 0.37, 0.35], nevoa: [0.60, 0.52, 0.54], dens: 0.004, base: [0.98, 0.72, 0.66], topo: [0.25, 0.27, 0.34] }
};
let gl, P = {}, T = {}, LARG, ALT, CLIMA = CLIMAS.dia;
class Peca {
  constructor(b, dinamica = false) {
    this.va = gl.createVertexArray(); this.vb = gl.createBuffer(); this.ib = gl.createBuffer(); gl.bindVertexArray(this.va);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ib);
    [[3, 0], [3, 12], [3, 24], [3, 36], [4, 48]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 64, o); });
    this.troca(b);
  }
  troca(b) {
    gl.bindVertexArray(this.va); gl.bindBuffer(gl.ARRAY_BUFFER, this.vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(b.v), gl.DYNAMIC_DRAW);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(b.i), gl.DYNAMIC_DRAW); this.n = b.i.length;
  }
}
function programa(vs, fs) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error('Shader: ' + gl.getShaderInfoLog(o)); gl.attachShader(p, o);
  }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Programa: ' + gl.getProgramInfoLog(p));
  const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
  return { p, u };
}
function textura(w, h, ifmt, fmt, tipo, filtro) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, tipo, null);
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, filtro);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); return t;
}
function alvo(cor, z) {
  const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  if (cor) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, cor, 0);
  if (z) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, z, 0); return f;
}
const TAM_SOMBRA = 1024;
function iniciarMotor(cv) {
  LARG = cv.width; ALT = cv.height;
  gl = cv.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true, alpha: false });
  if (!gl) throw new Error('Este navegador não abriu WebGL2.');
  if (!gl.getExtension('EXT_color_buffer_float')) throw new Error('Falta EXT_color_buffer_float.');
  gl.getExtension('OES_texture_float_linear');
  P = { cena: programa(VS, FS), sombra: programa(VS, FS_SOMBRA), ceu: programa(VS_TELA, FS_CEU), ao: programa(VS_TELA, FS_AO), brilho: programa(VS_TELA, FS_BRILHO), fim: programa(VS_TELA, FS_FINAL) };
  const L = gl.LINEAR, N = gl.NEAREST, HF = gl.HALF_FLOAT;
  T.vazio = gl.createVertexArray();
  T.sz = textura(TAM_SOMBRA, TAM_SOMBRA, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, L);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); T.fs = alvo(null, T.sz);
  T.szFixa = textura(TAM_SOMBRA, TAM_SOMBRA, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, N); T.fsFixa = alvo(null, T.szFixa); T.fixaPronta = false;
  const am = Math.min(2, gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES)[0] || 0);
  T.fm = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, T.fm);
  for (const [f, a] of [[gl.RGBA16F, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]]) {
    const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, am, f, LARG, ALT); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, a, gl.RENDERBUFFER, r);
  }
  T.c = textura(LARG, ALT, gl.RGBA16F, gl.RGBA, HF, L); T.z = textura(LARG, ALT, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, N); T.fc = alvo(T.c, T.z);
  T.ao = textura(LARG >> 1, ALT >> 1, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, L); T.fa = alvo(T.ao);
  T.b1 = textura(LARG >> 2, ALT >> 2, gl.RGBA16F, gl.RGBA, HF, L); T.f1 = alvo(T.b1); T.b2 = textura(LARG >> 2, ALT >> 2, gl.RGBA16F, gl.RGBA, HF, L); T.f2 = alvo(T.b2);
  T.placa = textura(1024, 1024, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, L);
  T.rosto = textura(512, 512, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, L);
}
function subirRosto(cv) {
  gl.bindTexture(gl.TEXTURE_2D, T.rosto); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv);
}
function subirPlaca(cv) {
  gl.bindTexture(gl.TEXTURE_2D, T.placa); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv);
}
/* lista: [{peca, m, semSombra}]; cam: {olho, alvo, fov, foco, rola} */
let CENTRO = [0, 3, -9]; // meio da area com sombra
const DIR_SOL = V.norm([-0.62, 1.0, 0.72]);
function desenhar(lista, cam, tempo, fade = 1) {
  const c = CENTRO, vs = M.mul(M.orto(27, 27, 1, 120), M.olhar(V.add(c, V.mul(DIR_SOL, 60)), c, [0, 1, 0]));
  const passe = (pr, vp, sombra, fixa) => {
    gl.useProgram(pr.p); gl.uniformMatrix4fv(pr.u.uVP, false, vp); if (pr.u.uSol) gl.uniformMatrix4fv(pr.u.uSol, false, vs); gl.uniform1f(pr.u.uT, tempo);
    for (const d of lista) { if (sombra && (d.semSombra || !!d.fixa !== fixa)) continue; gl.uniformMatrix4fv(pr.u.uM, false, d.m); gl.bindVertexArray(d.peca.va); gl.drawElements(gl.TRIANGLES, d.peca.n, gl.UNSIGNED_INT, 0); }
  };
  const tex = (i, t) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); };
  // 1. sombra do sol
  // a sombra da rua e calculada uma vez so e copiada; a cada quadro entra apenas o que se mexe
  gl.viewport(0, 0, TAM_SOMBRA, TAM_SOMBRA); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3);
  if (!T.fixaPronta) { gl.bindFramebuffer(gl.FRAMEBUFFER, T.fsFixa); gl.clear(gl.DEPTH_BUFFER_BIT); passe(P.sombra, vs, true, true); T.fixaPronta = true; }
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.fsFixa); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.fs);
  gl.blitFramebuffer(0, 0, TAM_SOMBRA, TAM_SOMBRA, 0, 0, TAM_SOMBRA, TAM_SOMBRA, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER, T.fs); passe(P.sombra, vs, true, false); gl.disable(gl.POLYGON_OFFSET_FILL);
  // 2. cena
  const n = 1, f = 220, asp = LARG / ALT, tg = Math.tan(cam.fov / 2), up = [Math.sin(cam.rola || 0), Math.cos(cam.rola || 0), 0];
  const vp = M.mul(M.persp(cam.fov, asp, n, f), M.olhar(cam.olho, cam.alvo, up));
  gl.bindFramebuffer(gl.FRAMEBUFFER, T.fm); gl.viewport(0, 0, LARG, ALT); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.DEPTH_TEST); gl.useProgram(P.ceu.p); const dr = V.norm(V.sub(cam.alvo, cam.olho)); gl.uniform3fv(P.ceu.u.uTopo, CLIMA.topo); gl.uniform3fv(P.ceu.u.uBase, CLIMA.base); gl.uniform1f(P.ceu.u.uT, tempo); gl.uniform1f(P.ceu.u.uGiro, Math.atan2(dr[0], -dr[2])); gl.uniform1f(P.ceu.u.uIncl, dr[1] * 1.1); gl.bindVertexArray(T.vazio); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST);
  // primeiro so a profundidade: assim cada ponto da tela e pintado uma vez, o que alivia muito sem GPU
  gl.colorMask(false, false, false, false); passe(P.sombra, vp, false); gl.colorMask(true, true, true, true); gl.depthMask(false); gl.depthFunc(gl.LEQUAL);
  gl.useProgram(P.cena.p); tex(0, T.sz); tex(1, T.rosto); tex(2, T.placa); gl.uniform1i(P.cena.u.uPlaca, 2); for (const [n, v] of [['uKSol', CLIMA.sol], ['uKCeu', CLIMA.ceu], ['uKChao', CLIMA.chao], ['uKNev', CLIMA.nevoa]]) gl.uniform3fv(P.cena.u[n], v); gl.uniform1f(P.cena.u.uDens, CLIMA.dens); gl.uniform1i(P.cena.u.uSombra, 0); gl.uniform1i(P.cena.u.uRosto, 1);
  gl.uniform3fv(P.cena.u.uOlho, cam.olho); gl.uniform3fv(P.cena.u.uDirSol, DIR_SOL); passe(P.cena, vp, false); gl.depthMask(true); gl.depthFunc(gl.LESS);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.fm); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.fc);
  gl.blitFramebuffer(0, 0, LARG, ALT, 0, 0, LARG, ALT, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST);
  // 3. oclusão, brilho e acabamento
  gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(T.vazio);
  const tela = (fb, w, h, pr, prep) => { gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, w, h); gl.useProgram(pr.p); prep(pr.u); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const proj = u => gl.uniform4f(u.uPr, tg * asp, tg, n, f), w4 = LARG >> 2, h4 = ALT >> 2;
  tela(T.fa, LARG >> 1, ALT >> 1, P.ao, u => { tex(0, T.z); gl.uniform1i(u.uZ, 0); proj(u); });
  tela(T.f1, w4, h4, P.brilho, u => { tex(0, T.c); gl.uniform1i(u.uC, 0); gl.uniform2f(u.uD, 1.5 / w4, 0); gl.uniform1f(u.uLimiar, 2.2); });
  tela(T.f2, w4, h4, P.brilho, u => { tex(0, T.b1); gl.uniform1i(u.uC, 0); gl.uniform2f(u.uD, 0, 1.5 / h4); gl.uniform1f(u.uLimiar, 0); });
  tela(null, LARG, ALT, P.fim, u => {
    tex(0, T.c); tex(1, T.z); tex(2, T.ao); tex(3, T.b2); gl.uniform1i(u.uC, 0); gl.uniform1i(u.uZ, 1); gl.uniform1i(u.uAO, 2); gl.uniform1i(u.uB, 3);
    proj(u); gl.uniform2f(u.uPx, 1 / LARG, 1 / ALT); gl.uniform1f(u.uFoco, cam.foco); gl.uniform1f(u.uFade, fade);
  });
  gl.activeTexture(gl.TEXTURE0);
}
