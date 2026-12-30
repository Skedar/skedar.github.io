import { applyTheme, hexToRgbString, loadSavedThemeId } from '../js/themes.js?v=2';
const theme = applyTheme(loadSavedThemeId(), { persist: false });
const canvas = document.getElementById('arcade-canvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('arcade-score');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SPRITES = [
['..#..#..', '...##...', '.######.', '##.##.##', '########', '.#....#.'],
['...##...', '..####..', '.##..##.', '########', '#.#..#.#'],
['..####..', '.######.', '##.##.##', '########', '..#..#..', '.#....#.'],
];
let width = 0;
let height = 0;
let score = 0;
let pointerX = 0.5;
let pointerY = 0.5;
let rafId = 0;
const stars = Array.from({ length: 110 }, () => ({
x: Math.random(),
y: Math.random() * 0.62,
z: 0.2 + Math.random() * 0.8,
tw: Math.random() * Math.PI * 2,
}));
const invaders = Array.from({ length: 9 }, (_, i) => ({
x: 0.1 + (i / 8) * 0.8,
y: 0.14 + (i % 3) * 0.12,
vx: (i % 2 === 0 ? 1 : -1) * (0.04 + (i % 3) * 0.015),
phase: i * 1.1,
sprite: SPRITES[i % SPRITES.length],
color: i % 3 === 0 ? theme.accent : i % 3 === 1 ? theme.accentSecondary : theme.accentGreen,
alive: true,
respawnAt: 0,
}));
const sparks = [];
function resize() {
width = window.innerWidth;
height = window.innerHeight;
canvas.width = width;
canvas.height = height;
}
function spawnSparks(x, y, color, count = 18) {
for (let i = 0; i < count; i += 1) {
const a = (i / count) * Math.PI * 2 + Math.random() * 0.4;
const sp = 60 + Math.random() * 190;
sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color });
}
if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
}
window.addEventListener('pointermove', (e) => {
pointerX = e.clientX / Math.max(1, width);
pointerY = e.clientY / Math.max(1, height);
}, { passive: true });
window.addEventListener('click', (e) => {
if (e.target instanceof Element && e.target.closest('a')) return;
const now = performance.now();
let hit = false;
for (const inv of invaders) {
if (!inv.alive) continue;
const ix = inv.x * width;
const iy = inv.y * height;
if (Math.hypot(e.clientX - ix, e.clientY - iy) < 42) {
inv.alive = false;
inv.respawnAt = now + 2600;
score += 150;
spawnSparks(ix, iy, inv.color, 26);
hit = true;
}
}
if (!hit) {
score += 10;
spawnSparks(e.clientX, e.clientY, theme.accent, 14);
}
if (scoreEl) scoreEl.textContent = `SCORE ${String(score).padStart(5, '0')}`;
});
const accentRgb = hexToRgbString(theme.accent);
const secondaryRgb = hexToRgbString(theme.accentSecondary);
function drawSprite(sprite, cx, cy, px, color, alpha) {
ctx.fillStyle = color;
ctx.globalAlpha = alpha;
const rows = sprite.length;
const cols = sprite[0].length;
const x0 = cx - (cols * px) / 2;
const y0 = cy - (rows * px) / 2;
for (let r = 0; r < rows; r += 1) {
for (let c = 0; c < cols; c += 1) {
if (sprite[r][c] === '#') {
ctx.fillRect(x0 + c * px, y0 + r * px, px - 0.5, px - 0.5);
}
}
}
ctx.globalAlpha = 1;
}
let last = performance.now();
function frame(now) {
const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
last = now;
const t = now * 0.001;
ctx.fillStyle = theme.bg;
ctx.fillRect(0, 0, width, height);
const horizon = height * (0.6 + (pointerY - 0.5) * 0.05);
const vanishX = width * (0.5 + (pointerX - 0.5) * 0.14);
const glow = ctx.createRadialGradient(vanishX, horizon, 10, vanishX, horizon, width * 0.55);
glow.addColorStop(0, `rgba(${secondaryRgb}, 0.22)`);
glow.addColorStop(0.5, `rgba(${accentRgb}, 0.08)`);
glow.addColorStop(1, 'rgba(0,0,0,0)');
ctx.fillStyle = glow;
ctx.fillRect(0, 0, width, height);
for (const s of stars) {
const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + s.tw));
ctx.fillStyle = `rgba(${accentRgb}, ${(twinkle * s.z * 0.75).toFixed(2)})`;
const sx = ((s.x + (pointerX - 0.5) * 0.03 * s.z + 1) % 1) * width;
ctx.fillRect(sx, s.y * height, 2 * s.z, 2 * s.z);
}
ctx.save();
ctx.strokeStyle = `rgba(${accentRgb}, 0.28)`;
ctx.lineWidth = 1;
const cols = 18;
for (let i = -cols; i <= cols; i += 1) {
const bottomX = vanishX + i * (width / 10);
ctx.beginPath();
ctx.moveTo(vanishX, horizon);
ctx.lineTo(bottomX, height);
ctx.stroke();
}
const gridSpeed = reduced ? 0 : (t * 0.9) % 1;
for (let r = 0; r < 14; r += 1) {
const p = ((r + gridSpeed) / 14) ** 2.1;
const y = horizon + p * (height - horizon);
ctx.strokeStyle = `rgba(${secondaryRgb}, ${(0.12 + p * 0.42).toFixed(2)})`;
ctx.beginPath();
ctx.moveTo(0, y);
ctx.lineTo(width, y);
ctx.stroke();
}
ctx.restore();
for (const inv of invaders) {
if (!inv.alive) {
if (now >= inv.respawnAt) {
inv.alive = true;
inv.x = 0.1 + Math.random() * 0.8;
}
continue;
}
if (!reduced) {
inv.x += inv.vx * dt;
if (inv.x < 0.06 || inv.x > 0.94) inv.vx *= -1;
}
const bob = reduced ? 0 : Math.sin(t * 2.4 + inv.phase) * 9;
drawSprite(inv.sprite, inv.x * width, inv.y * height + bob, 4, inv.color, 0.72);
}
for (let i = sparks.length - 1; i >= 0; i -= 1) {
const sp = sparks[i];
sp.x += sp.vx * dt;
sp.y += sp.vy * dt;
sp.life -= dt * 1.9;
if (sp.life <= 0) {
sparks.splice(i, 1);
continue;
}
ctx.fillStyle = sp.color;
ctx.globalAlpha = sp.life;
ctx.fillRect(sp.x, sp.y, 4, 4);
}
ctx.globalAlpha = 1;
if (!document.hidden && !reduced) {
rafId = requestAnimationFrame(frame);
}
}
document.addEventListener('visibilitychange', () => {
if (document.hidden && rafId) {
cancelAnimationFrame(rafId);
rafId = 0;
} else if (!document.hidden && !reduced && !rafId) {
last = performance.now();
rafId = requestAnimationFrame(frame);
}
});
resize();
window.addEventListener('resize', resize);
frame(performance.now());
