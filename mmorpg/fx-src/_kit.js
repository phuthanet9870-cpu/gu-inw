import { fit, clamp, smooth, ease, rand, TAU, WHITE, PAL } from "../../core/index.js";
export const SIZE = [160, 144], ORIGIN = [80, 112];
const seg = (t, a, b) => clamp((t - a) / (b - a));
const env = (t, a = 0.12, b = 0.7) => Math.min(seg(t, 0, a), 1 - seg(t, b, 1));
export const mk = (name, desc, pal, dur, fn, tags = []) => ({
  meta: { name, desc, tags: ["skill", "rpg", ...tags], size: SIZE, origin: ORIGIN, duration: dur, loop: false, fps: 18, bg: "ground", options: { palette: PAL[pal] || pal } },
  draw(p, t, o) { const C = fit(o.palette, 8), u = t / dur; fn(p, u, C, K); },
});
export const eRing = (p, cx, cy, rx, ry, c, a = 1, w = 1) => {
  const n = Math.max(24, Math.round((rx + ry) * 3));
  for (let i = 0; i < n; i++) { const an = (i / n) * TAU; for (let j = 0; j < w; j++) p.dot(cx + Math.cos(an) * (rx - j), cy + Math.sin(an) * (ry - j * (ry / Math.max(rx, 1))), c, a); }
};
const K = { seg, env, ease, rand, TAU, WHITE, clamp, smooth };
// shared pieces -------------------------------------------------------
const old_rays = (p, u, C, { n = 12, y = -28, r0 = 6, r1 = 52, a = 1, spin = 0, c = 6 } = {}) => {
  const e = ease.outCubic ? ease.outCubic(seg(u, 0, 0.5)) : seg(u, 0, 0.5);
  for (let i = 0; i < n; i++) { const an = (i * TAU) / n + spin, L = r0 + (r1 - r0) * e * (0.6 + 0.4 * rand(i, 3)), s = r0 + (r1 - r0) * e * 0.35;
    p.line(Math.cos(an) * s, y + Math.sin(an) * s, Math.cos(an) * L, y + Math.sin(an) * L, C[c - (i % 2)], a * (1 - seg(u, 0.5, 1))); }
};
const old_ringOut = (p, u, C, { y = 0, r = 54, sq = 0.32, c = 6, w = 2, a = 1, d = 0 } = {}) => {
  const e = ease.outCubic ? ease.outCubic(seg(u, d, d + 0.6)) : seg(u, d, d + 0.6), A = a * (1 - seg(u, d + 0.35, d + 0.9));
  if (A > 0 && e > 0) { eRing(p, 0, y, r * e, r * e * sq, C[c], A, w); eRing(p, 0, y, r * e - w, r * e * sq - w * sq, C[c - 2], A * 0.6, 1); }
};
export const motes = (p, u, C, { n = 16, spread = 36, h = 80, y = 0, c = 6, up = true, ph = 1 } = {}) => {
  for (let i = 0; i < n; i++) { const s = (u * ph + rand(i, 1)) % 1, x = (rand(i, 2) - 0.5) * 2 * spread + Math.sin(s * 9 + i) * 3, yy = y + (up ? -s * h : s * h - h);
    p.dot(x, yy, i % 3 ? C[c] : WHITE, Math.sin(s * Math.PI) * env(u, 0.1, 0.75)); }
};
const old_column = (p, u, C, { w = 14, h = 120, y = 0, c = 5, a = 1 } = {}) => {
  const g = env(u, 0.12, 0.6) * a; if (g <= 0) return;
  for (let k = 0; k < 4; k++) p.rect(-w / 2 + k * 1.5, y - h, w - k * 3, h, C[Math.max(0, c - 3 + k)], g * (0.35 + k * 0.18));
  p.glow(0, y - 8, w * 3, C[c], 0.5 * g);
};
export const orbit = (p, u, C, { n = 3, r = 30, y = -28, sq = 0.5, c = 6, sp = 1.5, s = 2 } = {}) => {
  const g = env(u, 0.12, 0.7);
  for (let i = 0; i < n; i++) { const an = u * TAU * sp + (i * TAU) / n; p.disc(Math.cos(an) * r, y + Math.sin(an) * r * sq, s, C[c], g); p.glow(Math.cos(an) * r, y + Math.sin(an) * r * sq, s * 4, C[c - 1], 0.4 * g); }
};
const old_slashArc = (p, u, C, { r = 46, y = -30, a0 = -2.4, a1 = 0.6, w = 7, c = 6, flip = 1 } = {}) => {
  const e = seg(u, 0.05, 0.4), A = 1 - seg(u, 0.4, 0.85);
  for (let s = 0; s < 22; s++) { const q = s / 22; if (q > e) break; const an = a0 + (a1 - a0) * q, th = w * Math.sin(q * Math.PI) * (0.4 + q * 0.6);
    p.line(flip * Math.cos(an) * (r - th), y + Math.sin(an) * (r - th), flip * Math.cos(an) * (r + th), y + Math.sin(an) * (r + th), q > 0.7 ? WHITE : C[c - (s % 3 === 0 ? 1 : 0)], A); }
};
export const fall = (p, u, C, { x = 0, c = 6, size = 6, t0 = 0, t1 = 0.4, from = -150, y = -6, trail = 14 } = {}) => {
  const e = seg(u, t0, t1); if (e <= 0 || e >= 1) return e;
  const yy = from + (y - from) * e * e, xx = x + (1 - e) * -40 * (x ? 0 : 1);
  for (let i = trail; i > 0; i--) p.disc(xx - i * 1.2 * (x ? 0 : 1), yy - i * 4, size * (1 - i / (trail + 3)), C[c - 2 + (i % 2)], 0.6);
  p.disc(xx, yy, size, C[c], 1); p.disc(xx, yy, size * 0.5, WHITE, 1); p.glow(xx, yy, size * 3, C[c - 1], 0.5); return e;
};
const old_impact = (p, u, C, { t0 = 0.4, r = 60, c = 6, y = 0 } = {}) => {
  const e = seg(u, t0, t0 + 0.5); if (e <= 0 || e >= 1) return;
  p.glow(0, y - 10, 26 + r * e, C[c - 1], 0.8 * (1 - e)); ringOut(p, u, C, { y, r, d: t0, c, w: 3 });
  for (let i = 0; i < 12; i++) { const an = -Math.PI * (0.05 + 0.9 * rand(i, 1)), d = r * 0.8 * e * (0.5 + rand(i, 2)); p.dot(Math.cos(an) * d, y + Math.sin(an) * d * 1.1 + 30 * e * e, i % 3 ? C[c] : WHITE, 1 - e); }
};
export const rune = (p, u, C, { r = 40, y = 0, sq = 0.3, c = 5, n = 6, spin = 1, d = 0 } = {}) => {
  const g = env(u, 0.15, 0.7); if (g <= 0) return;
  eRing(p, 0, y, r, r * sq, C[c], g, 2); eRing(p, 0, y, r * 0.78, r * 0.78 * sq, C[c - 1], g * 0.7, 1);
  for (let i = 0; i < n; i++) { const an = (i * TAU) / n + u * TAU * spin * 0.5; const a2 = an + TAU / n * 1.4;
    p.line(Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.78 * sq, Math.cos(a2) * r * 0.78, y + Math.sin(a2) * r * 0.78 * sq, C[c + 1] || C[c], g); }
  p.glow(0, y, r, C[c - 2], 0.3 * g);
};
export const bolt = (p, u, C, { x = 0, t0 = 0.1, t1 = 0.35, c = 6, seed = 1, top = -140 } = {}) => {
  if (u < t0 || u > t1 + 0.25) return; const f = u < t1 ? 1 : 1 - (u - t1) / 0.25; let px = x, py = top;
  for (let i = 1; i <= 14; i++) { const ny = top + (-top) * (i / 14), nx = x + (rand(i, seed, Math.floor(u * 40)) - 0.5) * 22 * (i < 14 ? 1 : 0);
    p.line(px, py, nx, ny, C[c], f); p.line(px + 1, py, nx + 1, ny, C[c - 2], f * 0.6); px = nx; py = ny; }
  p.glow(x, 0, 30, C[c - 1], 0.6 * f);
};
export const heart = (p, x, y, s, c, a = 1) => { p.disc(x - s * 0.5, y - s * 0.3, s * 0.55, c, a); p.disc(x + s * 0.5, y - s * 0.3, s * 0.55, c, a); p.tri(x - s * 1.02, y - s * 0.05, x + s * 1.02, y - s * 0.05, x, y + s * 1.1, c, a); };
export const crossG = (p, x, y, s, c, a = 1) => { p.rect(x - s * 0.2, y - s, s * 0.4, s * 2, c, a); p.rect(x - s, y - s * 0.2, s * 2, s * 0.4, c, a); };
export const shard = (p, x, y, an, L, w, c, a = 1) => { const ca = Math.cos(an), sa = Math.sin(an); p.tri(x - sa * w, y + ca * w, x + sa * w, y - ca * w, x + ca * L, y + sa * L, c, a); };

export const spark = (p, x, y, r, c, a = 1) => { if (r < 0.6 || a <= 0) return; p.line(x - r, y, x + r, y, c, a); p.line(x, y - r, x, y + r, c, a); p.dot(x, y, WHITE, a); p.line(x - r * 0.45, y - r * 0.45, x + r * 0.45, y + r * 0.45, c, a * 0.6); p.line(x - r * 0.45, y + r * 0.45, x + r * 0.45, y - r * 0.45, c, a * 0.6); };
export const rays = (p, u, C, { n = 12, y = -28, r0 = 6, r1 = 56, a = 1, spin = 0, c = 6 } = {}) => {
  const e = ease.outCubic(seg(u, 0, 0.45)), A = a * (1 - seg(u, 0.45, 1));
  p.glow(0, y, 14 + r1 * 0.5 * e, C[c - 2], 0.5 * A);
  for (let i = 0; i < n; i++) { const an = (i * TAU) / n + spin, long = i % 2 ? 0.65 : 1, L = (r0 + (r1 - r0) * e) * long, s = r0 + 4 * e, w = 3.2 * (1 - seg(u, 0.3, 1)) * (i % 2 ? 0.6 : 1), ca = Math.cos(an), sa = Math.sin(an);
    p.tri(ca * s - sa * w, y + sa * s + ca * w, ca * s + sa * w, y + sa * s - ca * w, ca * L, y + sa * L, C[c - 1], A * 0.9);
    p.line(ca * s, y + sa * s, ca * L * 0.9, y + sa * L * 0.9, i % 2 ? C[c] : WHITE, A); }
  spark(p, 0, y, 10 * (1 - u) + 3, WHITE, A);
};
export const ringOut = (p, u, C, { y = 0, r = 54, sq = 0.32, c = 6, w = 2, a = 1, d = 0 } = {}) => {
  const e = ease.outCubic(seg(u, d, d + 0.6)), A = a * (1 - seg(u, d + 0.35, d + 0.9)); if (A <= 0 || e <= 0) return;
  p.glow(0, y, r * e * 0.9, C[c - 3], 0.28 * A);
  eRing(p, 0, y, r * e, r * e * sq, C[c - 2], A * 0.7, w + 2);
  eRing(p, 0, y, r * e, r * e * sq, C[c], A, w);
  eRing(p, 0, y, r * e - w, r * e * sq - w * sq, WHITE, A * 0.7, 1);
  for (let i = 0; i < 8; i++) { const an = rand(i, 4) * TAU + d; p.dot(Math.cos(an) * r * e, y + Math.sin(an) * r * e * sq - (4 + 10 * rand(i, 9)) * e, i % 2 ? C[c] : WHITE, A * 0.8); }
};
export const column = (p, u, C, { w = 14, h = 120, y = 0, c = 5, a = 1 } = {}) => {
  const g = env(u, 0.12, 0.6) * a; if (g <= 0) return;
  p.glow(0, y - h * 0.4, w * 3.2, C[c - 2], 0.35 * g); p.rect(-w / 2 - 2, y - h, w + 4, h, C[c - 3], g * 0.35);
  p.rect(-w / 2, y - h, w, h, C[c - 1], g * 0.7); p.rect(-w / 4, y - h, w / 2, h, C[c], g * 0.9); p.rect(-1, y - h, 2, h, WHITE, g);
  p.glow(0, y - 4, w * 2.6, C[c], 0.6 * g);
  for (let i = 0; i < 14; i++) { const s = (u * 1.6 + rand(i, 1)) % 1; p.dot((rand(i, 2) - 0.5) * w * 2.2, y - s * h, i % 3 ? C[c] : WHITE, Math.sin(s * Math.PI) * g); }
};
export const slashArc = (p, u, C, { r = 46, y = -30, a0 = -2.4, a1 = 0.6, w = 7, c = 6, flip = 1 } = {}) => {
  const e = seg(u, 0.05, 0.38), A = 1 - seg(u, 0.38, 0.9); if (e <= 0 || A <= 0) return; const N = 28;
  for (let s = 0; s < N; s++) { const q0 = s / N, q1 = (s + 1) / N; if (q0 > e) break; const an0 = a0 + (a1 - a0) * q0, an1 = a0 + (a1 - a0) * q1, th = w * Math.sin(Math.min(1, q0 * 1.15) * Math.PI) * (0.35 + q0 * 0.9) + 1;
    const P = (an, rr) => [flip * Math.cos(an) * rr, y + Math.sin(an) * rr];
    p.poly([P(an0, r - th), P(an0, r + th * 0.5), P(an1, r + th * 0.5), P(an1, r - th)], C[c - 3], A * 0.55);
    p.poly([P(an0, r - th * 0.55), P(an0, r + th * 0.25), P(an1, r + th * 0.25), P(an1, r - th * 0.55)], C[c - 1], A * 0.85);
    p.poly([P(an0, r - th * 0.2), P(an0, r + th * 0.1), P(an1, r + th * 0.1), P(an1, r - th * 0.2)], q0 > 0.55 ? WHITE : C[c], A); }
  const ah = a0 + (a1 - a0) * Math.min(e, 1); p.glow(flip * Math.cos(ah) * r, y + Math.sin(ah) * r, 12, C[c], 0.6 * A); spark(p, flip * Math.cos(ah) * r, y + Math.sin(ah) * r, 7 * A, WHITE, A);
  for (let i = 0; i < 10; i++) { const q = rand(i, 1) * e, an = a0 + (a1 - a0) * q, d = r + 4 + (u - 0.1) * 30 * rand(i, 2); p.dot(flip * Math.cos(an) * d, y + Math.sin(an) * d + 14 * (u - 0.1) * rand(i, 5) * 3, i % 2 ? C[c] : WHITE, A); }
};
export const impact = (p, u, C, { t0 = 0.4, r = 60, c = 6, y = 0 } = {}) => {
  const e = seg(u, t0, t0 + 0.55); if (e <= 0 || e >= 1) return; const f = 1 - e;
  p.glow(0, y - 8, 20 + r * 0.7 * ease.outCubic(e), C[c - 1], 0.85 * f); p.glow(0, y - 8, 12 + r * 0.3 * e, WHITE, 0.8 * f * f);
  if (e < 0.35) spark(p, 0, y - 8, (r * 0.55) * (1 - e / 0.35) + 4, WHITE, 1);
  ringOut(p, u, C, { y, r, d: t0, c, w: 3 });
  for (let i = 0; i < 18; i++) { const an = -Math.PI * (0.04 + 0.92 * rand(i, 1)), sp = r * (0.5 + rand(i, 2) * 0.9), t = e * 0.9; p.dot(Math.cos(an) * sp * t, y + Math.sin(an) * sp * t * 1.3 + 90 * t * t, i % 3 ? C[c] : (i % 2 ? WHITE : C[c - 1]), f * 1.2); }
  for (let i = 0; i < 5; i++) p.disc((rand(i, 7) - 0.5) * r * 1.2 * ease.outCubic(e), y - 3 - 6 * e * rand(i, 8), 3 + 4 * e, C[1 + (i % 2)], 0.3 * f);
};
export const star = (p, x, y, r, c, a = 1, rot = 0) => { for (let i = 0; i < 4; i++) { const an = rot + i * Math.PI / 2; p.tri(x + Math.cos(an + 1.57) * r * 0.18, y + Math.sin(an + 1.57) * r * 0.18, x + Math.cos(an - 1.57) * r * 0.18, y + Math.sin(an - 1.57) * r * 0.18, x + Math.cos(an) * r, y + Math.sin(an) * r, c, a); } p.disc(x, y, r * 0.2, WHITE, a); };
