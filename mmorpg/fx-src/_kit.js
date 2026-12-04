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
export const rays = (p, u, C, { n = 12, y = -28, r0 = 6, r1 = 52, a = 1, spin = 0, c = 6 } = {}) => {
  const e = ease.outCubic ? ease.outCubic(seg(u, 0, 0.5)) : seg(u, 0, 0.5);
  for (let i = 0; i < n; i++) { const an = (i * TAU) / n + spin, L = r0 + (r1 - r0) * e * (0.6 + 0.4 * rand(i, 3)), s = r0 + (r1 - r0) * e * 0.35;
    p.line(Math.cos(an) * s, y + Math.sin(an) * s, Math.cos(an) * L, y + Math.sin(an) * L, C[c - (i % 2)], a * (1 - seg(u, 0.5, 1))); }
};
export const ringOut = (p, u, C, { y = 0, r = 54, sq = 0.32, c = 6, w = 2, a = 1, d = 0 } = {}) => {
  const e = ease.outCubic ? ease.outCubic(seg(u, d, d + 0.6)) : seg(u, d, d + 0.6), A = a * (1 - seg(u, d + 0.35, d + 0.9));
  if (A > 0 && e > 0) { eRing(p, 0, y, r * e, r * e * sq, C[c], A, w); eRing(p, 0, y, r * e - w, r * e * sq - w * sq, C[c - 2], A * 0.6, 1); }
};
export const motes = (p, u, C, { n = 16, spread = 36, h = 80, y = 0, c = 6, up = true, ph = 1 } = {}) => {
  for (let i = 0; i < n; i++) { const s = (u * ph + rand(i, 1)) % 1, x = (rand(i, 2) - 0.5) * 2 * spread + Math.sin(s * 9 + i) * 3, yy = y + (up ? -s * h : s * h - h);
    p.dot(x, yy, i % 3 ? C[c] : WHITE, Math.sin(s * Math.PI) * env(u, 0.1, 0.75)); }
};
export const column = (p, u, C, { w = 14, h = 120, y = 0, c = 5, a = 1 } = {}) => {
  const g = env(u, 0.12, 0.6) * a; if (g <= 0) return;
  for (let k = 0; k < 4; k++) p.rect(-w / 2 + k * 1.5, y - h, w - k * 3, h, C[Math.max(0, c - 3 + k)], g * (0.35 + k * 0.18));
  p.glow(0, y - 8, w * 3, C[c], 0.5 * g);
};
export const orbit = (p, u, C, { n = 3, r = 30, y = -28, sq = 0.5, c = 6, sp = 1.5, s = 2 } = {}) => {
  const g = env(u, 0.12, 0.7);
  for (let i = 0; i < n; i++) { const an = u * TAU * sp + (i * TAU) / n; p.disc(Math.cos(an) * r, y + Math.sin(an) * r * sq, s, C[c], g); p.glow(Math.cos(an) * r, y + Math.sin(an) * r * sq, s * 4, C[c - 1], 0.4 * g); }
};
export const slashArc = (p, u, C, { r = 46, y = -30, a0 = -2.4, a1 = 0.6, w = 7, c = 6, flip = 1 } = {}) => {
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
export const impact = (p, u, C, { t0 = 0.4, r = 60, c = 6, y = 0 } = {}) => {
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
