export const STORAGE_KEY = 'skedar-theme';
export const DEFAULT_THEME_ID = 'datadyne';
export const DARK_RETURN_WARP_COLORS = Object.freeze([
'#4b7399',
'#2a6f7f',
'#5b467a',
'#64748b',
'#94a3b8',
]);
export const THEMES = Object.freeze([
{
id: 'datadyne',
name: 'datadyne',
label: 'DATADYNE CORE',
tagline: 'dead channel // cold cyan + signal magenta',
bg: '#070a10',
bgSecondary: '#0f1622',
bgTertiary: '#172234',
bgElevated: '#0a1019',
ink: '#e6f1ff',
textSecondary: '#8ea4bf',
textTertiary: '#637a96',
border: '#243449',
borderSecondary: '#162130',
accent: '#00f3ff',
accentDim: '#009fb3',
accentSecondary: '#ff006e',
accentSecondaryDim: '#aa004a',
accentGreen: '#00ff9d',
accentGreenDim: '#00a868',
accentYellow: '#ffb703',
accentRed: '#ff2e54',
cursorline: '#111b2a',
warpColors: ['#00f3ff', '#ff006e', '#00ff9d', '#7b2cbf', '#e6f1ff'],
syntax: {
keyword: '#ff006e',
string: '#00ff9d',
number: '#ffb703',
function: '#00f3ff',
type: '#a78bfa',
comment: '#58708d',
member: '#7dd3fc',
ident: '#cbd5e1',
punct: '#64748b',
},
},
{
id: 'ultraviolet',
name: 'ultraviolet',
label: 'ULTRAVIOLET',
tagline: 'rain-slicked neon // arcade magenta',
bg: '#090612',
bgSecondary: '#140d26',
bgTertiary: '#1f1538',
bgElevated: '#0e091b',
ink: '#f3e8ff',
textSecondary: '#a78bfa',
textTertiary: '#7c65a9',
border: '#35225c',
borderSecondary: '#201438',
accent: '#ff2a85',
accentDim: '#b81d60',
accentSecondary: '#38bdf8',
accentSecondaryDim: '#0284c7',
accentGreen: '#4ade80',
accentGreenDim: '#16a34a',
accentYellow: '#facc15',
accentRed: '#fb7185',
cursorline: '#1b1133',
warpColors: ['#ff2a85', '#38bdf8', '#c084fc', '#facc15', '#f3e8ff'],
syntax: {
keyword: '#ff2a85',
string: '#4ade80',
number: '#facc15',
function: '#38bdf8',
type: '#e879f9',
comment: '#6b5594',
member: '#93c5fd',
ident: '#e9d5ff',
punct: '#7e67a8',
},
},
{
id: 'amber-crt',
name: 'amber-crt',
label: 'AMBER CRT',
tagline: 'burned phosphor amber // industrial rust',
bg: '#0d0906',
bgSecondary: '#19120c',
bgTertiary: '#261b12',
bgElevated: '#120d08',
ink: '#ffedd5',
textSecondary: '#c29b76',
textTertiary: '#8a6b4f',
border: '#422e1d',
borderSecondary: '#291c11',
accent: '#ff9e00',
accentDim: '#b86f00',
accentSecondary: '#ff3d00',
accentSecondaryDim: '#aa2900',
accentGreen: '#a3e635',
accentGreenDim: '#65a30d',
accentYellow: '#fde047',
accentRed: '#ef4444',
cursorline: '#22170e',
warpColors: ['#ff9e00', '#ff3d00', '#fde047', '#a3e635', '#ffedd5'],
syntax: {
keyword: '#ff5722',
string: '#a3e635',
number: '#fde047',
function: '#ff9e00',
type: '#fb923c',
comment: '#7c5d43',
member: '#fdba74',
ident: '#fed7aa',
punct: '#8c6b4f',
},
},
{
id: 'ice-core',
name: 'ice-core',
label: 'ICE CORE',
tagline: 'subzero mainframe // glacial telemetry',
bg: '#050b12',
bgSecondary: '#0c1826',
bgTertiary: '#132438',
bgElevated: '#08111c',
ink: '#e0f2fe',
textSecondary: '#7fa6c7',
textTertiary: '#4f7394',
border: '#1d3652',
borderSecondary: '#112236',
accent: '#67e8f9',
accentDim: '#0891b2',
accentSecondary: '#818cf8',
accentSecondaryDim: '#4f46e5',
accentGreen: '#34d399',
accentGreenDim: '#059669',
accentYellow: '#fcd34d',
accentRed: '#f43f5e',
cursorline: '#0f2136',
warpColors: ['#67e8f9', '#818cf8', '#38bdf8', '#34d399', '#e0f2fe'],
syntax: {
keyword: '#818cf8',
string: '#34d399',
number: '#fcd34d',
function: '#67e8f9',
type: '#38bdf8',
comment: '#4d6f8f',
member: '#a5f3fc',
ident: '#bae6fd',
punct: '#5c7f9e',
},
},
{
id: 'noir-gold',
name: 'noir-gold',
label: 'NOIR GOLD',
tagline: 'executive tower // crimson + gold leaf',
bg: '#09080c',
bgSecondary: '#16131c',
bgTertiary: '#211c2b',
bgElevated: '#0f0d14',
ink: '#faf5ff',
textSecondary: '#a89eb8',
textTertiary: '#736885',
border: '#342c42',
borderSecondary: '#201a29',
accent: '#fbbf24',
accentDim: '#b45309',
accentSecondary: '#f43f5e',
accentSecondaryDim: '#be123c',
accentGreen: '#10b981',
accentGreenDim: '#047857',
accentYellow: '#fde047',
accentRed: '#fb7185',
cursorline: '#1b1624',
warpColors: ['#fbbf24', '#f43f5e', '#10b981', '#e879f9', '#faf5ff'],
syntax: {
keyword: '#f43f5e',
string: '#10b981',
number: '#fbbf24',
function: '#fde047',
type: '#f472b6',
comment: '#6e6282',
member: '#fcd34d',
ident: '#e9e2f5',
punct: '#786b8d',
},
},
{
id: 'dead-channel',
name: 'dead-channel',
label: 'DEAD CHANNEL',
tagline: 'static snow // raw broadcast signal',
bg: '#08090c',
bgSecondary: '#13161d',
bgTertiary: '#1d222d',
bgElevated: '#0d1015',
ink: '#f1f5f9',
textSecondary: '#94a3b8',
textTertiary: '#64748b',
border: '#2d3646',
borderSecondary: '#1c222e',
accent: '#00e5ff',
accentDim: '#0091a8',
accentSecondary: '#ff1e56',
accentSecondaryDim: '#b3123b',
accentGreen: '#22c55e',
accentGreenDim: '#15803d',
accentYellow: '#f59e0b',
accentRed: '#ff1e56',
cursorline: '#161b24',
warpColors: ['#f1f5f9', '#00e5ff', '#ff1e56', '#94a3b8', '#ffffff'],
syntax: {
keyword: '#ff1e56',
string: '#00e5ff',
number: '#f59e0b',
function: '#f8fafc',
type: '#38bdf8',
comment: '#64748b',
member: '#cbd5e1',
ident: '#e2e8f0',
punct: '#738299',
},
},
]);
export function hexToRgbString(hex) {
if (typeof hex !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(hex)) {
return '0, 243, 255';
}
const r = parseInt(hex.slice(1, 3), 16);
const g = parseInt(hex.slice(3, 5), 16);
const b = parseInt(hex.slice(5, 7), 16);
return `${r}, ${g}, ${b}`;
}
export function getThemeById(id) {
return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}
export function loadSavedThemeId() {
try {
const stored = window.localStorage?.getItem(STORAGE_KEY);
if (stored && THEMES.some((theme) => theme.id === stored)) {
return stored;
}
} catch {
}
return DEFAULT_THEME_ID;
}
export function saveThemeId(id) {
try {
window.localStorage?.setItem(STORAGE_KEY, id);
} catch {
}
}
let faviconLogoPromise = null;
function resolveLogoAssetUrl() {
const iconHref = document.querySelector('link[rel="icon"]')?.getAttribute('href');
if (iconHref && iconHref.endsWith('skedar-logo.png')) return iconHref;
return new URL('../assets/images/skedar-logo.png', import.meta.url).href;
}
function loadFaviconLogoImage() {
if (faviconLogoPromise) return faviconLogoPromise;
faviconLogoPromise = new Promise((resolve, reject) => {
if (typeof Image === 'undefined') {
reject(new Error('No Image constructor'));
return;
}
const img = new Image();
img.decoding = 'async';
img.onload = () => resolve(img);
img.onerror = () => reject(new Error('Logo image failed to load'));
img.src = resolveLogoAssetUrl();
});
return faviconLogoPromise;
}
export function updateFaviconColor(accentHex) {
const link = document.querySelector('link[rel="icon"]');
if (!link || typeof document === 'undefined') return;
const color = accentHex || '#00f3ff';
loadFaviconLogoImage()
.then((img) => {
const canvas = document.createElement('canvas');
canvas.width = 64;
canvas.height = 64;
const ctx = canvas.getContext('2d');
if (!ctx) return;
const scale = Math.min(56 / img.width, 56 / img.height);
const dw = img.width * scale;
const dh = img.height * scale;
const dx = (64 - dw) / 2;
const dy = (64 - dh) / 2;
ctx.drawImage(img, dx, dy, dw, dh);
ctx.globalCompositeOperation = 'source-in';
ctx.fillStyle = color;
ctx.fillRect(0, 0, 64, 64);
link.setAttribute('href', canvas.toDataURL('image/png'));
})
.catch(() => {
link.setAttribute('href', resolveLogoAssetUrl());
});
}
export function applyTheme(themeOrId, { persist = true } = {}) {
const theme = typeof themeOrId === 'string' ? getThemeById(themeOrId) : (themeOrId ?? THEMES[0]);
const root = document.documentElement;
if (!root) return theme;
const accentRgb = hexToRgbString(theme.accent);
const secondaryRgb = hexToRgbString(theme.accentSecondary);
const bgRgb = hexToRgbString(theme.bg);
root.dataset.theme = theme.id;
root.style.setProperty('--bg-primary', theme.bg);
root.style.setProperty('--bg-secondary', theme.bgSecondary);
root.style.setProperty('--bg-tertiary', theme.bgTertiary);
root.style.setProperty('--bg-elevated', theme.bgElevated);
root.style.setProperty('--bg-primary-rgb', bgRgb);
root.style.setProperty('--accent-cyan', theme.accent);
root.style.setProperty('--accent-cyan-dim', theme.accentDim);
root.style.setProperty('--accent-cyan-glow', `rgba(${accentRgb}, 0.34)`);
root.style.setProperty('--accent-cyan-rgb', accentRgb);
root.style.setProperty('--accent-magenta', theme.accentSecondary);
root.style.setProperty('--accent-magenta-dim', theme.accentSecondaryDim);
root.style.setProperty('--accent-magenta-rgb', secondaryRgb);
root.style.setProperty('--accent-green', theme.accentGreen);
root.style.setProperty('--accent-green-dim', theme.accentGreenDim);
root.style.setProperty('--accent-yellow', theme.accentYellow);
root.style.setProperty('--accent-red', theme.accentRed);
root.style.setProperty('--text-primary', theme.ink);
root.style.setProperty('--text-secondary', theme.textSecondary);
root.style.setProperty('--text-tertiary', theme.textTertiary);
root.style.setProperty('--text-inverse', theme.bg);
root.style.setProperty('--border-primary', theme.border);
root.style.setProperty('--border-secondary', theme.borderSecondary);
root.style.setProperty('--intro-cursorline', theme.cursorline);
const themeMeta = document.querySelector('meta[name="theme-color"]');
if (themeMeta) {
themeMeta.setAttribute('content', theme.bg);
}
updateFaviconColor(theme.accent);
if (persist) {
saveThemeId(theme.id);
}
return theme;
}
