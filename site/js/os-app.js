import { createGlitchFrame } from '../../js/glitch-core.js?v=2';
import { HUD } from '../../js/hud.js?v=2';
import { ProjectManager } from '../../js/projects.js?v=6';
import { Terminal } from '../../js/terminal.js?v=2';
import { THEMES, applyTheme, loadSavedThemeId } from '../../js/themes.js?v=2';
import { CalculatorApp } from './calc.js?v=2';
import { MailApp } from './mail.js?v=2';
import { WindowManager } from './wm.js?v=2';
const glitchTimers = new WeakMap();
const GLYPH_FRAMES = [
' /\\\n/__\\',
'/||\n\\||',
' __\n|__|',
'|/|\n|/|',
'\\|/\n/|\\',
' ()\n/__\\',
];
const KERNEL_BOOT_LINES = [
{ ts: '0.000000', tag: 'SYS', cls: 'sys', text: 'Linux version 6.12.4-datadyne (gcc 14.2.1) #1 SMP PREEMPT_DYNAMIC x86_64', pause: 150 },
{ ts: '0.041920', tag: 'OK', cls: 'ok', text: 'BIOS-e820: [mem 0x0000000000100000-0x00000000bffdffff] usable', pause: 130 },
{ ts: '0.098412', tag: 'OK', cls: 'ok', text: 'ACPI: dataDyne Neural Bus bridge detected [rev 09 // sector 09]', pause: 150 },
{ ts: '0.164208', tag: 'OK', cls: 'ok', text: 'smpboot: Bringing up virtual cores ... 8 threads online', pause: 140 },
{ ts: '0.249115', tag: 'OK', cls: 'ok', text: 'pci 0000:01:00.0: CRT Phosphor Display Controller initialized', pause: 160 },
{ ts: '0.331004', tag: 'OK', cls: 'ok', text: 'input: dataDyne HID Pointer & Console Keyboard attached', pause: 140 },
{ ts: '0.412880', tag: 'WAIT', cls: 'wait', text: 'systemd[1]: Probing Gh0st-1n-Th3-5h311 Watchdog Daemon...', pause: 140, think: 580 },
{ ts: '0.994210', tag: 'OK', cls: 'ok', text: 'ext4: Mounted /dev/datadyne0 -> /site/ (Skedar HUB rootfs, ro)', pause: 150 },
{ ts: '1.148902', tag: 'OK', cls: 'ok', text: 'net: dead-channel loopback carrier UP @ 144.08 MHz', pause: 150 },
{ ts: '1.310224', tag: 'WAIT', cls: 'wait', text: 'systemd[1]: Decrypting project catalog & userland modules...', pause: 160, think: 620 },
{ ts: '1.941015', tag: 'OK', cls: 'ok', text: 'compositor: Skedar Window Manager [Wayland/100dvh] ready', pause: 160 },
{ ts: '2.118490', tag: 'OK', cls: 'ok', text: 'systemd[1]: Reached target Graphical Desktop Environment.', pause: 240 },
];
const KNOWN_APPS = new Set(['terminal', 'projects', 'calc', 'mail', 'about', 'archive']);
class DataDyneOSApp {
constructor() {
this.kernelScreen = document.getElementById('os-kernel-screen');
this.kernelLog = document.getElementById('os-kernel-log');
this.skipBtn = document.getElementById('os-skip-boot');
this.splashScreen = document.getElementById('os-splash-screen');
this.splashFill = document.getElementById('os-splash-fill');
this.splashStatus = document.getElementById('os-splash-status');
this.welcomeScreen = document.getElementById('os-welcome-screen');
this.desktopEl = document.getElementById('os-desktop');
this.topbarIcon = document.getElementById('os-topbar-icon');
this.topbarTitle = document.getElementById('os-topbar-title');
this.topbarPath = document.getElementById('os-topbar-path');
this.topbarControls = document.getElementById('os-topbar-controls');
this.themeBtn = document.getElementById('os-theme-btn');
this.themePicker = document.getElementById('os-theme-picker');
this.themeList = document.getElementById('os-theme-list');
this.themeSwatches = document.getElementById('os-theme-swatches');
this.themePickerOpen = false;
this.activeTheme = applyTheme(loadSavedThemeId(), { persist: false });
this.hud = null;
this.projectManager = null;
this.terminal = null;
this.calcApp = null;
this.mailApp = null;
this.wm = null;
this.bootSkipped = false;
this.bootFinished = false;
this.terminalBooted = false;
this.glyphFrameIndex = 0;
this.intervals = [];
this.timers = [];
this.initialApp = this.resolveInitialApp();
this.init();
}
prefersReducedMotion() {
return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}
sleep(ms) {
return new Promise((resolve) => {
const id = window.setTimeout(resolve, ms);
this.timers.push(id);
});
}
resolveInitialApp() {
const params = new URLSearchParams(window.location.search);
const paramApp = params.get('app')?.toLowerCase();
if (paramApp && KNOWN_APPS.has(paramApp)) return paramApp;
const path = window.location.pathname.toLowerCase();
for (const app of KNOWN_APPS) {
if (path.includes(`/site/${app}`)) return app;
}
return 'terminal';
}
init() {
this.setupStaticChrome();
this.setupOSCore();
this.skipBtn?.addEventListener('click', () => this.skipBoot());
document.addEventListener('keydown', (event) => {
if (!this.bootFinished && (event.key === 'Escape' || event.key === ' ')) {
event.preventDefault();
this.skipBoot();
}
});
window.addEventListener('pagehide', () => this.destroy(), { once: true });
if (this.prefersReducedMotion()) {
this.finishBootAndLaunchDesktop({ instant: true });
} else {
this.runFullOSBootEmulation();
}
}
setupStaticChrome() {
this.hud = new HUD();
this.setupThemePicker();
this.setupSystemGlyph();
this.setupAmbientGlitches();
this.addScanlineEffect();
const logo = document.getElementById('site-logo');
logo?.addEventListener('click', () => {
this.triggerGlitchEffect(logo);
if (!this.bootFinished) this.skipBoot();
this.openApp('terminal');
});
document.querySelectorAll('[data-topbar-action]').forEach((btn) => {
btn.addEventListener('click', () => {
const active = this.wm?.getActiveWindowState();
if (!active) return;
const action = btn.getAttribute('data-topbar-action');
if (action === 'minimize') this.wm.minimize(active.app);
else if (action === 'maximize') this.wm.toggleMaximize(active.app);
else if (action === 'close') this.wm.close(active.app);
});
});
document.addEventListener('keydown', (event) => {
if (event.key === 'Escape' && this.themePickerOpen) {
this.closeThemePicker();
return;
}
if (!this.bootFinished) return;
if (event.key === 'Escape' && this.projectManager?.isModalOpen()) {
this.projectManager.closeModal();
return;
}
const target = event.target;
const isTyping = target instanceof HTMLInputElement
|| target instanceof HTMLSelectElement
|| target instanceof HTMLTextAreaElement;
if (!isTyping && ['1', '2', '3', '4'].includes(event.key)) {
const map = { 1: 'terminal', 2: 'projects', 3: 'about', 4: 'archive' };
this.openApp(map[event.key]);
}
});
}
setupOSCore() {
this.projectManager = new ProjectManager({ catalogUrl: '../projects/projects.json' });
this.wm = new WindowManager({
container: document.getElementById('os-windows-layer'),
dock: document.getElementById('os-window-dock'),
onStateChange: (activeWin) => this.updateTopbarWindow(activeWin),
onOpenApp: (app) => {
if (app === 'terminal' && !this.terminalBooted) {
this.terminalBooted = true;
this.terminal?.playBootIntro({ instant: this.prefersReducedMotion() });
}
if (app === 'terminal') {
window.requestAnimationFrame(() => this.terminal?.focus());
}
if (app === 'mail') {
this.mailApp?.onOpen();
}
},
});
this.terminal = new Terminal({
projectManager: this.projectManager,
hud: this.hud,
navigate: (section) => this.openApp(section),
deferIntro: true,
});
this.calcApp = new CalculatorApp({
windowEl: document.getElementById('win-calc'),
isFocused: () => this.wm?.getActiveWindowState()?.app === 'calc',
});
this.mailApp = new MailApp();
document.querySelectorAll('[data-open-app]').forEach((icon) => {
icon.addEventListener('click', () => {
const app = icon.getAttribute('data-open-app');
if (app) this.openApp(app);
});
});
document.querySelectorAll('[data-os-action="games"]').forEach((icon) => {
icon.addEventListener('click', () => {
window.location.href = '../games/';
});
});
document.querySelectorAll('[data-os-action="jack-in"]').forEach((icon) => {
icon.addEventListener('click', () => {
window.location.href = '../?return=1';
});
});
this.updateTopbarWindow(null);
}
updateTopbarWindow(activeWin) {
const barWin = document.getElementById('os-topbar-window');
if (!activeWin) {
if (this.topbarIcon) this.topbarIcon.textContent = '◎';
if (this.topbarTitle) this.topbarTitle.textContent = 'dataDyne OS';
if (this.topbarPath) this.topbarPath.textContent = '/site';
if (this.topbarControls) this.topbarControls.hidden = true;
barWin?.classList.add('is-idle');
return;
}
barWin?.classList.remove('is-idle');
if (this.topbarIcon) this.topbarIcon.textContent = activeWin.icon;
if (this.topbarTitle) this.topbarTitle.textContent = activeWin.title;
if (this.topbarPath) this.topbarPath.textContent = activeWin.path;
if (this.topbarControls) this.topbarControls.hidden = !activeWin.maximized;
}
openApp(app) {
if (!KNOWN_APPS.has(app)) return;
this.wm?.open(app);
}
skipBoot() {
if (this.bootFinished) return;
this.bootSkipped = true;
this.finishBootAndLaunchDesktop({ instant: true });
}
async runFullOSBootEmulation() {
if (this.kernelScreen && this.kernelLog) {
this.kernelScreen.hidden = false;
this.kernelLog.replaceChildren();
for (const entry of KERNEL_BOOT_LINES) {
if (this.bootSkipped) return;
const row = document.createElement('div');
row.className = 'os-kline';
const ts = document.createElement('span');
ts.className = 'os-kts';
ts.textContent = `[${entry.ts.padStart(10, ' ')}]`;
const tag = document.createElement('span');
tag.className = `os-ktag ${entry.cls}`;
tag.textContent = entry.think ? '[ .. ]' : `[ ${entry.tag} ]`;
const msg = document.createElement('span');
msg.textContent = entry.text;
row.append(ts, tag, msg);
this.kernelLog.appendChild(row);
if (entry.think) {
const frames = ['[ .  ]', '[ .. ]', '[ ...]', '[  ..]'];
const ticks = Math.max(4, Math.floor(entry.think / 95));
for (let t = 0; t < ticks; t += 1) {
if (this.bootSkipped) return;
tag.textContent = frames[t % frames.length];
await this.sleep(95);
}
tag.className = 'os-ktag ok';
tag.textContent = '[ OK ]';
}
await this.sleep(entry.pause);
}
}
if (this.bootSkipped) return;
if (this.kernelScreen) this.kernelScreen.hidden = true;
if (this.splashScreen) {
this.splashScreen.hidden = false;
const splashSteps = [
{ pct: 18, msg: 'Inicializando compositor gráfico dataDyne...', wait: 420 },
{ pct: 44, msg: 'Carregando paleta de fósforo e shaders CRT...', wait: 440 },
{ pct: 72, msg: 'Montando programas e catálogo de projetos...', wait: 460 },
{ pct: 92, msg: 'Sincronizando daemon Gh0st-1n-Th3-5h311...', wait: 420 },
{ pct: 100, msg: 'Sessão Skedar HUB pronta.', wait: 380 },
];
for (const step of splashSteps) {
if (this.bootSkipped) return;
if (this.splashFill) this.splashFill.style.width = `${step.pct}%`;
if (this.splashStatus) this.splashStatus.textContent = step.msg;
await this.sleep(step.wait);
}
}
if (this.bootSkipped) return;
if (this.splashScreen) this.splashScreen.hidden = true;
if (this.welcomeScreen) {
this.welcomeScreen.hidden = false;
await this.sleep(950);
}
if (this.bootSkipped) return;
this.finishBootAndLaunchDesktop({ instant: false });
}
async finishBootAndLaunchDesktop({ instant = false } = {}) {
if (this.bootFinished) return;
this.bootFinished = true;
if (this.kernelScreen) this.kernelScreen.hidden = true;
if (this.splashScreen) this.splashScreen.hidden = true;
if (this.welcomeScreen) this.welcomeScreen.hidden = true;
if (this.desktopEl) this.desktopEl.hidden = false;
if (!instant) {
await this.sleep(380);
}
this.openApp('terminal');
if (this.initialApp !== 'terminal') {
if (!instant) await this.sleep(180);
this.openApp(this.initialApp);
}
}
setupThemePicker() {
if (!this.themeBtn || !this.themePicker || !this.themeList) return;
this.renderThemePicker();
this.updateThemeSwatches();
this.themeBtn.addEventListener('click', (event) => {
event.stopPropagation();
if (this.themePickerOpen) this.closeThemePicker();
else this.openThemePicker();
});
this.boundOutsideThemeClick = (event) => {
if (!this.themePickerOpen) return;
if (event.target instanceof Node) {
if (this.themePicker.contains(event.target) || this.themeBtn.contains(event.target)) return;
}
this.closeThemePicker();
};
document.addEventListener('click', this.boundOutsideThemeClick);
}
renderThemePicker() {
if (!this.themeList || this.themeList.childElementCount > 0) {
this.updateThemePickerUI();
return;
}
THEMES.forEach((theme) => {
const li = document.createElement('li');
const btn = document.createElement('button');
btn.type = 'button';
btn.className = 'os-picker-item';
btn.dataset.themeId = theme.id;
btn.setAttribute('role', 'option');
const caret = document.createElement('span');
caret.className = 'os-picker-caret';
caret.textContent = ' ';
const name = document.createElement('span');
name.className = 'os-picker-name';
name.textContent = theme.label;
const dots = document.createElement('span');
dots.className = 'os-picker-dots';
[theme.accent, theme.accentSecondary, theme.accentGreen].forEach((hex) => {
const dot = document.createElement('span');
dot.style.backgroundColor = hex;
dots.appendChild(dot);
});
btn.append(caret, name, dots);
btn.addEventListener('mouseenter', () => {
this.selectTheme(theme, { persist: true });
});
btn.addEventListener('click', (event) => {
event.stopPropagation();
this.selectTheme(theme, { persist: true });
this.closeThemePicker();
});
li.appendChild(btn);
this.themeList.appendChild(li);
});
this.updateThemePickerUI();
}
updateThemePickerUI() {
if (!this.themeList) return;
this.themeList.querySelectorAll('.os-picker-item').forEach((btn) => {
const selected = btn.dataset.themeId === this.activeTheme.id;
btn.classList.toggle('is-selected', selected);
btn.setAttribute('aria-selected', selected ? 'true' : 'false');
const caret = btn.querySelector('.os-picker-caret');
if (caret) caret.textContent = selected ? '▸' : ' ';
});
}
updateThemeSwatches() {
if (!this.themeSwatches) return;
const colors = [this.activeTheme.accent, this.activeTheme.accentSecondary, this.activeTheme.accentGreen];
this.themeSwatches.querySelectorAll('span').forEach((el, idx) => {
if (colors[idx]) el.style.backgroundColor = colors[idx];
});
}
selectTheme(theme, { persist = true } = {}) {
this.activeTheme = applyTheme(theme, { persist });
this.updateThemeSwatches();
this.updateThemePickerUI();
}
openThemePicker() {
if (!this.themePicker) return;
this.themePickerOpen = true;
this.renderThemePicker();
this.themePicker.hidden = false;
this.themeBtn?.setAttribute('aria-expanded', 'true');
}
closeThemePicker() {
if (!this.themePicker) return;
this.themePickerOpen = false;
this.themePicker.hidden = true;
this.themeBtn?.setAttribute('aria-expanded', 'false');
}
setupSystemGlyph() {
if (this.prefersReducedMotion()) return;
const glyphEl = document.querySelector('.system-glyph-lines');
if (!glyphEl) return;
const id = window.setInterval(() => {
if (document.hidden || this.prefersReducedMotion()) return;
this.glyphFrameIndex = (this.glyphFrameIndex + 1) % GLYPH_FRAMES.length;
glyphEl.textContent = GLYPH_FRAMES[this.glyphFrameIndex];
}, 350);
this.intervals.push(id);
const scheduleGlyphGlitch = () => {
const tid = window.setTimeout(() => {
if (!document.hidden && !this.prefersReducedMotion()) {
const container = document.getElementById('system-glyph');
if (container) {
container.classList.add('glitching');
window.setTimeout(() => container.classList.remove('glitching'), 250);
}
}
scheduleGlyphGlitch();
}, 3500 + Math.random() * 8500);
this.timers.push(tid);
};
scheduleGlyphGlitch();
}
setupAmbientGlitches() {
const logo = document.getElementById('site-logo');
if (logo) {
logo.addEventListener('mouseenter', () => this.triggerGlitchEffect(logo));
}
document.querySelectorAll('.os-app-icon').forEach((icon) => {
icon.addEventListener('mouseenter', () => this.triggerIconGlitch(icon));
icon.addEventListener('click', () => this.triggerIconGlitch(icon));
});
if (this.prefersReducedMotion()) return;
const scheduleNext = () => {
this.ambientTimerId = window.setTimeout(() => {
if (!document.hidden && !this.prefersReducedMotion() && this.bootFinished) {
this.runRandomAmbientGlitch(logo);
}
scheduleNext();
}, 3200 + Math.random() * 4200);
};
scheduleNext();
}
triggerIconGlitch(icon) {
if (this.prefersReducedMotion() || !icon) return;
if (icon.classList.contains('glitching')) return;
icon.classList.add('glitching');
window.setTimeout(() => icon.classList.remove('glitching'), 420);
const label = icon.querySelector('.os-app-name');
if (label instanceof HTMLElement) {
this.scrambleGlitchLabel(label);
}
}
runRandomAmbientGlitch(logo) {
const visibleCards = [];
for (const winId of ['win-projects', 'win-archive']) {
const win = document.getElementById(winId);
if (win && !win.hidden && !win.classList.contains('is-minimized')) {
win.querySelectorAll('.project-card').forEach((c) => visibleCards.push(c));
}
}
const roll = Math.random();
if (visibleCards.length > 0 && roll < 0.52) {
const card = visibleCards[Math.floor(Math.random() * visibleCards.length)];
this.projectManager?.triggerGlitchOnCard(card, false);
return;
}
if (roll < 0.84) {
const icons = Array.from(document.querySelectorAll('.os-app-icon'));
if (icons.length > 0) {
const icon = icons[Math.floor(Math.random() * icons.length)];
this.triggerIconGlitch(icon);
return;
}
}
if (logo) this.triggerGlitchEffect(logo);
}
addScanlineEffect() {
if (document.querySelector('.scanline-overlay')) return;
const scanline = document.createElement('div');
scanline.className = 'scanline-overlay';
scanline.setAttribute('aria-hidden', 'true');
document.body.appendChild(scanline);
}
triggerGlitchEffect(element) {
if (this.prefersReducedMotion()) return;
element.classList.add('glitching');
window.setTimeout(() => element.classList.remove('glitching'), 300);
const labels = element.classList.contains('glitch-label')
? [element]
: Array.from(element.querySelectorAll('.glitch-label'));
for (const label of labels) {
this.scrambleGlitchLabel(label);
}
}
scrambleGlitchLabel(label) {
if (label.childElementCount > 0) return;
const existing = glitchTimers.get(label);
if (existing) {
window.clearTimeout(existing.timerId);
label.textContent = existing.original;
}
const original = label.dataset.glitchText || label.textContent;
if (!original) return;
label.dataset.glitchText = original;
let frame = 0;
const TOTAL_FRAMES = 4;
const state = { timerId: null, original };
glitchTimers.set(label, state);
const step = () => {
if (this.prefersReducedMotion() || frame >= TOTAL_FRAMES) {
label.textContent = original;
glitchTimers.delete(label);
return;
}
const intensity = (TOTAL_FRAMES - frame) / TOTAL_FRAMES;
label.textContent = createGlitchFrame(original, intensity, Math.random);
frame += 1;
state.timerId = window.setTimeout(step, 50);
};
step();
}
destroy() {
if (this.ambientTimerId) window.clearTimeout(this.ambientTimerId);
if (this.boundOutsideThemeClick) {
document.removeEventListener('click', this.boundOutsideThemeClick);
}
this.intervals.forEach((id) => window.clearInterval(id));
this.timers.forEach((id) => window.clearTimeout(id));
this.intervals = [];
this.timers = [];
this.hud?.destroy();
this.calcApp?.destroy();
this.mailApp?.destroy();
this.wm?.destroy();
}
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', () => new DataDyneOSApp(), { once: true });
} else {
new DataDyneOSApp();
}
