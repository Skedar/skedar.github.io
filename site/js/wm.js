const DEFAULT_LAYOUTS = {
terminal: { xRatio: 0.17, yRatio: 0.06, wRatio: 0.72, hRatio: 0.8, minW: 360, minH: 240 },
projects: { xRatio: 0.14, yRatio: 0.04, wRatio: 0.78, hRatio: 0.86, minW: 360, minH: 280 },
calc: { fixed: true, fixedW: 320, fixedH: 468, xRatio: 0.36, yRatio: 0.09, minW: 280, minH: 410 },
mail: { xRatio: 0.2, yRatio: 0.04, wRatio: 0.58, hRatio: 0.88, minW: 340, minH: 430 },
about: { xRatio: 0.2, yRatio: 0.1, wRatio: 0.64, hRatio: 0.72, minW: 320, minH: 240 },
archive: { xRatio: 0.16, yRatio: 0.07, wRatio: 0.72, hRatio: 0.8, minW: 360, minH: 260 },
};
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
export class WindowManager {
constructor({ container, dock, onStateChange, onOpenApp } = {}) {
this.container = container;
this.dock = dock;
this.onStateChange = typeof onStateChange === 'function' ? onStateChange : () => {};
this.onOpenApp = typeof onOpenApp === 'function' ? onOpenApp : () => {};
this.windows = new Map();
this.zCounter = 10;
this.focusedApp = null;
this.interaction = null;
this.boundMove = (e) => this.handlePointerMove(e);
this.boundUp = () => this.handlePointerUp();
this.boundResize = () => this.clampAllWindows();
this.init();
}
init() {
if (!this.container) return;
const nodes = this.container.querySelectorAll('.os-window[data-app]');
nodes.forEach((el) => {
const app = el.getAttribute('data-app');
if (!app) return;
const cfg = DEFAULT_LAYOUTS[app] || {};
this.windows.set(app, {
app,
icon: el.getAttribute('data-icon') || '□',
title: el.getAttribute('data-title') || app.toUpperCase(),
path: el.getAttribute('data-path') || `/site/${app}`,
fixed: el.dataset.fixed === 'true' || Boolean(cfg.fixed),
el,
open: false,
minimized: false,
maximized: false,
positioned: false,
rect: null,
z: 10,
});
this.wireWindow(app, el);
});
window.addEventListener('pointermove', this.boundMove);
window.addEventListener('pointerup', this.boundUp);
window.addEventListener('pointercancel', this.boundUp);
window.addEventListener('resize', this.boundResize);
}
wireWindow(app, el) {
el.addEventListener('pointerdown', () => this.focus(app));
const titlebar = el.querySelector('[data-drag-handle]');
if (titlebar) {
titlebar.addEventListener('pointerdown', (event) => {
if (event.button !== 0) return;
if (event.target instanceof Element && event.target.closest('button')) return;
const state = this.windows.get(app);
if (!state || state.maximized) return;
this.focus(app);
this.startDrag(state, event);
});
titlebar.addEventListener('dblclick', (event) => {
if (event.target instanceof Element && event.target.closest('button')) return;
const state = this.windows.get(app);
if (state?.fixed) return;
this.toggleMaximize(app);
});
}
const resizeHandle = el.querySelector('[data-resize-handle]');
if (resizeHandle) {
resizeHandle.addEventListener('pointerdown', (event) => {
if (event.button !== 0) return;
const state = this.windows.get(app);
if (!state || state.maximized || state.fixed) return;
event.stopPropagation();
this.focus(app);
this.startResize(state, event);
});
}
el.querySelectorAll('[data-win-action]').forEach((btn) => {
btn.addEventListener('click', (event) => {
event.stopPropagation();
const action = btn.getAttribute('data-win-action');
if (action === 'minimize') this.minimize(app);
else if (action === 'maximize') this.toggleMaximize(app);
else if (action === 'close') this.close(app);
});
});
}
getBounds() {
const w = this.container?.clientWidth || window.innerWidth;
const h = this.container?.clientHeight || (window.innerHeight - 120);
return { w: Math.max(280, w), h: Math.max(200, h) };
}
applyInitialGeometry(state) {
const bounds = this.getBounds();
const cfg = DEFAULT_LAYOUTS[state.app] || DEFAULT_LAYOUTS.terminal;
if (state.fixed) {
const w = Math.min(cfg.fixedW || 320, Math.max(264, bounds.w - 16));
const h = Math.min(cfg.fixedH || 468, Math.max(320, bounds.h - 16));
const minX = bounds.w <= 768 ? 8 : 118;
const x = bounds.w <= 768
? Math.max(8, Math.round((bounds.w - w) / 2))
: clamp(Math.round((bounds.w - w) / 2), minX, Math.max(minX, bounds.w - w - 12));
const y = clamp(Math.round((bounds.h - h) / 2), 8, Math.max(8, bounds.h - h - 8));
state.rect = { x, y, w, h };
} else if (bounds.w <= 768) {
state.rect = { x: 8, y: 52, w: Math.max(264, bounds.w - 16), h: Math.max(180, bounds.h - 60) };
} else {
const availW = Math.max(300, bounds.w - 132);
const w = clamp(Math.round(bounds.w * cfg.wRatio), Math.min(cfg.minW, availW), availW);
const h = clamp(Math.round(bounds.h * cfg.hRatio), Math.min(cfg.minH, bounds.h - 24), bounds.h - 24);
const x = clamp(Math.round(bounds.w * cfg.xRatio), 118, Math.max(118, bounds.w - w - 12));
const y = clamp(Math.round(bounds.h * cfg.yRatio), 12, Math.max(12, bounds.h - h - 12));
state.rect = { x, y, w, h };
}
state.positioned = true;
this.applyRectToDom(state);
}
applyRectToDom(state) {
if (!state.rect) return;
state.el.style.left = `${state.rect.x}px`;
state.el.style.top = `${state.rect.y}px`;
state.el.style.width = `${state.rect.w}px`;
state.el.style.height = `${state.rect.h}px`;
}
normalizeZIndices() {
const ordered = Array.from(this.windows.values()).sort((a, b) => a.z - b.z);
let z = 10;
for (const win of ordered) {
win.z = z;
win.el.style.zIndex = String(z);
z += 1;
}
this.zCounter = z;
}
getActiveWindowState() {
if (!this.focusedApp) return null;
const win = this.windows.get(this.focusedApp);
if (!win || !win.open || win.minimized) return null;
return win;
}
notifyState() {
this.onStateChange(this.getActiveWindowState());
}
open(app) {
const state = this.windows.get(app);
if (!state) return;
const wasClosed = !state.open;
if (!state.positioned) {
this.applyInitialGeometry(state);
}
state.open = true;
state.minimized = false;
state.el.hidden = false;
state.el.classList.remove('is-minimized');
if (wasClosed && window.innerWidth < 640 && !state.maximized && !state.fixed) {
state.maximized = true;
state.el.classList.add('is-maximized');
}
this.focus(app);
if (wasClosed) {
this.onOpenApp(app);
}
}
focus(app) {
const state = this.windows.get(app);
if (!state || !state.open || state.minimized) return;
this.zCounter += 1;
if (this.zCounter > 200) {
this.normalizeZIndices();
this.zCounter += 1;
}
state.z = this.zCounter;
state.el.style.zIndex = String(state.z);
for (const [key, win] of this.windows) {
win.el.classList.toggle('is-focused', key === app);
}
this.focusedApp = app;
this.renderDock();
this.notifyState();
}
minimize(app) {
const state = this.windows.get(app);
if (!state || !state.open) return;
state.minimized = true;
state.el.classList.add('is-minimized');
state.el.classList.remove('is-focused');
if (this.focusedApp === app) {
this.focusedApp = null;
this.focusTopRemaining();
} else {
this.renderDock();
this.notifyState();
}
}
toggleMaximize(app) {
const state = this.windows.get(app);
if (!state || !state.open || state.fixed) return;
state.maximized = !state.maximized;
state.el.classList.toggle('is-maximized', state.maximized);
const btn = state.el.querySelector('[data-win-action="maximize"]');
if (btn) btn.textContent = state.maximized ? '❐' : '□';
if (!state.maximized) {
this.clampWindow(state);
}
this.focus(app);
}
close(app) {
const state = this.windows.get(app);
if (!state) return;
state.open = false;
state.minimized = false;
state.maximized = false;
state.el.hidden = true;
state.el.classList.remove('is-focused', 'is-minimized', 'is-maximized');
const btn = state.el.querySelector('[data-win-action="maximize"]');
if (btn) btn.textContent = '□';
if (this.focusedApp === app) {
this.focusedApp = null;
this.focusTopRemaining();
} else {
this.renderDock();
this.notifyState();
}
}
focusTopRemaining() {
let best = null;
let bestZ = -1;
for (const win of this.windows.values()) {
if (!win.open || win.minimized) continue;
if (win.z > bestZ) {
bestZ = win.z;
best = win;
}
}
if (best) {
this.focus(best.app);
} else {
this.renderDock();
this.notifyState();
}
}
startDrag(state, event) {
state.el.classList.add('is-dragging');
this.interaction = {
type: 'drag',
state,
startX: event.clientX,
startY: event.clientY,
origX: state.rect.x,
origY: state.rect.y,
};
}
startResize(state, event) {
state.el.classList.add('is-resizing');
const cfg = DEFAULT_LAYOUTS[state.app] || DEFAULT_LAYOUTS.terminal;
this.interaction = {
type: 'resize',
state,
startX: event.clientX,
startY: event.clientY,
origW: state.rect.w,
origH: state.rect.h,
minW: Math.min(cfg.minW, this.getBounds().w - 16),
minH: Math.min(cfg.minH, this.getBounds().h - 16),
};
}
handlePointerMove(event) {
if (!this.interaction) return;
const { type, state } = this.interaction;
const bounds = this.getBounds();
if (type === 'drag') {
const dx = event.clientX - this.interaction.startX;
const dy = event.clientY - this.interaction.startY;
state.rect.x = clamp(this.interaction.origX + dx, -state.rect.w + 140, bounds.w - 140);
state.rect.y = clamp(this.interaction.origY + dy, 0, Math.max(0, bounds.h - 42));
this.applyRectToDom(state);
} else if (type === 'resize') {
const dx = event.clientX - this.interaction.startX;
const dy = event.clientY - this.interaction.startY;
state.rect.w = clamp(this.interaction.origW + dx, this.interaction.minW, bounds.w - state.rect.x);
state.rect.h = clamp(this.interaction.origH + dy, this.interaction.minH, bounds.h - state.rect.y);
this.applyRectToDom(state);
}
}
handlePointerUp() {
if (!this.interaction) return;
this.interaction.state.el.classList.remove('is-dragging', 'is-resizing');
this.interaction = null;
}
clampWindow(state) {
if (!state.positioned || !state.rect || state.maximized) return;
const bounds = this.getBounds();
if (state.fixed) {
const cfg = DEFAULT_LAYOUTS[state.app] || {};
state.rect.w = Math.min(cfg.fixedW || 320, Math.max(264, bounds.w - 16));
state.rect.h = Math.min(cfg.fixedH || 468, Math.max(320, bounds.h - 16));
} else {
state.rect.w = clamp(state.rect.w, Math.min(280, bounds.w - 16), Math.max(280, bounds.w - 16));
state.rect.h = clamp(state.rect.h, Math.min(200, bounds.h - 16), Math.max(200, bounds.h - 16));
}
state.rect.x = clamp(state.rect.x, 8, Math.max(8, bounds.w - state.rect.w - 8));
state.rect.y = clamp(state.rect.y, 8, Math.max(8, bounds.h - state.rect.h - 8));
this.applyRectToDom(state);
}
clampAllWindows() {
for (const state of this.windows.values()) {
this.clampWindow(state);
}
}
renderDock() {
if (!this.dock) return;
this.dock.replaceChildren();
for (const state of this.windows.values()) {
if (!state.open) continue;
const btn = document.createElement('button');
btn.type = 'button';
btn.className = 'os-dock-item';
btn.dataset.dockApp = state.app;
if (state.minimized) btn.classList.add('is-minimized');
if (this.focusedApp === state.app && !state.minimized) btn.classList.add('is-focused');
const dot = document.createElement('span');
dot.className = 'os-dock-dot';
const label = document.createElement('span');
label.textContent = state.title;
btn.append(dot, label);
btn.addEventListener('click', () => {
if (state.minimized) {
this.open(state.app);
} else if (this.focusedApp === state.app) {
this.minimize(state.app);
} else {
this.focus(state.app);
}
});
this.dock.appendChild(btn);
}
}
destroy() {
window.removeEventListener('pointermove', this.boundMove);
window.removeEventListener('pointerup', this.boundUp);
window.removeEventListener('pointercancel', this.boundUp);
window.removeEventListener('resize', this.boundResize);
}
}
