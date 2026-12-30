import { DARK_RETURN_WARP_COLORS, THEMES, applyTheme, hexToRgbString } from './themes.js?v=2';
const FONT_PX = 12;
const CELL_W = 7.4;
const CELL_H = 15;
const GUTTER = 5;
const GLYPHS = '░▒▓/\\<>+=*#%&@$0123456789ABCDEFΞΩλ';
const DEFAULT_NOTE = '// dataDyne OS · arquitetura neural de projetos vivos.';
const WARP_DURATION_MS = 1600;
const RETURN_WARP_DURATION_MS = 1500;
const KEYWORDS = new Set([
'import', 'export', 'from', 'const', 'let', 'var', 'function', 'async', 'await',
'return', 'if', 'else', 'for', 'while', 'struct', 'fn', 'pub', 'impl', 'match',
'uniform', 'vec2', 'vec3', 'vec4', 'float', 'void', 'true', 'false', 'null',
'new', 'class', 'extends', 'yield', 'mut', 'ref', 'in', 'of', 'type', 'signal',
]);
const ENTITY_FRAMES = [
[
'        .-==+==-.        ',
'     .-/  :: ::  \\-.     ',
'   .:/  /[  *  ]\\  \\:.   ',
'  <=[  | ( <#> ) |  ]=>  ',
'   `:\  \\[  *  ]/  /:`   ',
'     `-\\  :: ::  /-`     ',
'        `-==+==-`        ',
],
[
'       .--==*==--.       ',
'     ./   .: :.   \\.     ',
'   .:/  /{  +  }\\  \\:.   ',
' <<=[  | ( [@] ) |  ]=>> ',
'   `:\  \\{  +  }/  /:`   ',
'     `\\   .: :.   /`     ',
'       `--==*==--`       ',
],
[
'        .-==#==-.        ',
'    .-/   :: ::   \\-.    ',
'   :/  /<  ::  >\\  \\:    ',
'  <-[  | (( O )) |  ]->  ',
'   :\\  \\<  ::  >/  /:    ',
'    `-\\   :: ::   /-`    ',
'        `-==#==-`        ',
],
[
'       .-=++*++=-.       ',
'     ./  ::: :::  \\.     ',
'  .:/  /[  /\\   ]\\  \\:.  ',
' <=[   | ( <%> ) |   ]=> ',
'  `:\  \\[  \\/   ]/  /:`  ',
'     `\\  ::: :::  /`     ',
'       `-=++*++=-`       ',
],
];
const ENTITY_GLITCH_FRAME = [
'      ░░.-==#==-.▒▒      ',
'    ▓-/  :░ ▒:  \\-░      ',
'  ▒:/  /[ ▓*░ ]\\  \\:.    ',
' <=[  | ( <X> ) |  ]=> ▓ ',
'  `:\  \\[ ░*▓ ]/  /:`    ',
'    ░-\\  :▒ ░:  /-▓      ',
'      ▒▒`-==#==-`░░      ',
];
const GHOST_TYPING_SNIPPETS = [
'// dataDyne OS :: consenso de barramento validado [OK]',
'const bus = dataDyne.mount("hub://skedar/live-nodes");',
'// Gh0st-1n-Th3-5h311 :: varrendo setores de memória...',
'signal.dispatch({ channel: "dead-freq", gain: 0.94 });',
'// compilação incremental: 0 erros · latência 4.2ms',
'daemon.sync("dataDyne.core", { ghost: "Gh0st-1n-Th3-5h311" });',
];
const COMPILE_SEQUENCES = [
[
'[CC]  datadyne/kernel_bus.o .................. OK (14ms)',
'[CC]  datadyne/neural_router.o ............... OK (19ms)',
'[CC]  datadyne/crt_sync_fault.o .............. OK (11ms)',
'[CC]  ghost/Gh0st-1n-Th3-5h311.o ............. OK (23ms)',
'[LD]  linking skedar_hub.bin ................. 0x4F2A',
'[SEC] verifying dataDyne signature ........... VALID',
'[OK]  build complete // 6 targets · 0 warnings',
],
[
'[SCAN] probing dead-channel carrier .......... 144.08MHz',
'[SYNC] locking CRT horizontal phase .......... 99.4%',
'[INIT] waking Gh0st-1n-Th3-5h311 ............. ONLINE',
'[MAP]  mounting /site/projects ............... 12 nodes',
'[MAP]  mounting /site/archive ................ READY',
'[OK]   dataDyne OS telemetry stream active',
],
[
'[ASM]  compiling core_bus_table.s ............ OK',
'[OPT]  folding hyperspace_ring_lut ........... -O3',
'[SHD]  linking crt_phosphor_bloom.glsl ....... OK',
'[MEM]  zero-copy viewport lock ............... 100dvh',
'[OK]   Skedar HUB runtime image sealed',
],
];
const HACKER_TYPER_SOURCE = [
'/* dataDyne OS // NEURAL KERNEL OVERRIDE STREAM */',
'struct datadyne_packet *pkt = alloc_neural_frame(0x09F4, GFP_ATOMIC);',
'if (!verify_bus_checksum(pkt->header, 0xA5A51337)) {',
'    inject_dead_channel_sync(pkt, CARRIER_144_08_MHZ);',
'    escalate_ring0_privilege("Gh0st-1n-Th3-5h311");',
'}',
'for (uint32_t sector = 0; sector < 64; ++sector) {',
'    ice_matrix[sector] ^= rotl32(sector * 2654435761u, 13);',
'    commit_dma_ring(&datadyne_bus, ice_matrix[sector]);',
'}',
'const uplink = await NeuralSocket.open("wss://datadyne.hub/sector-09");',
'uplink.transmit({ token: "OMEGA-9", stealth: true, jitter: 0.014 });',
'// [OK] firewall lattice bypassed — streaming encrypted payload...',
'fn decrypt_lattice_block(buf: &mut [u8; 32], key: u64) -> u64 {',
'    buf.iter_mut().enumerate().fold(key, |acc, (i, b)| {',
'        *b ^= ((acc >> ((i & 7) * 8)) & 0xFF) as u8;',
'        acc.wrapping_mul(0x9E37_79B9_7F4A_7C15)',
'    })',
'}',
'export const SESSION_READY = mountDataDyneDesktop("/site/");',
];
const HACK_COMMANDS = Object.freeze({
1: {
code: 'SYS // OP-01',
title: 'ACCESS GRANTED',
tone: 'success',
sub: 'CLEARANCE OMEGA-9 // TOKEN VERIFIED',
buildFrames: (tick) => {
const hashes = ['9F4A-77C2-00E1-D8A9', '9F4A-77C2-A31F-D8A9', '9F4A-77C2-00E1-FF02'];
const bar = '█'.repeat(Math.min(16, 4 + tick * 2)).padEnd(16, '░');
return {
progress: Math.min(100, 28 + tick * 14),
body: [
'OPERATOR : SKEDAR_HUB',
'DAEMON   : Gh0st-1n-Th3-5h311 [ROOT]',
`TOKEN    : 0x${hashes[tick % hashes.length]}`,
`AUTH     : [${bar}] ${Math.min(100, 28 + tick * 14)}%`,
].join('\n'),
};
},
},
2: {
code: 'SYS // OP-02',
title: 'ACCESS DENIED // ICE',
tone: 'danger',
sub: 'COUNTERMEASURE ICE-V4 ENGAGED',
buildFrames: (tick) => {
const hop = String((tick % 9) + 1).padStart(2, '0');
const hex = ((tick * 48271 + 0x1A3F) & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
return {
progress: Math.min(100, 20 + tick * 12),
body: [
'ALERT    : INTRUSION SIGNATURE DETECTED',
`REROUTE  : HOP_${hop} -> 10.0x${hex.slice(0, 2)}.0x${hex.slice(2)} [MASKED]`,
`SHIELD   : DEAD-CHANNEL SCRAMBLER ACTIVE`,
`EVASION  : ${Math.min(99.9, 88.4 + tick * 1.4).toFixed(1)}% [NOMINAL]`,
].join('\n'),
};
},
},
3: {
code: 'SYS // OP-03',
title: 'DECRYPTING PAYLOAD',
tone: 'info',
sub: 'AES-4096 NEURAL LATTICE STREAM',
buildFrames: (tick) => {
const rndByte = (n) => ((Math.imul(tick + 11, n * 2654435761) >>> 24) & 0xFF).toString(16).toUpperCase().padStart(2, '0');
const rowA = [1, 2, 3, 4, 5, 6, 7, 8].map(rndByte).join(' ');
const rowB = [9, 10, 11, 12, 13, 14, 15, 16].map(rndByte).join(' ');
const pct = Math.min(100, 18 + tick * 11);
return {
progress: pct,
body: [
`BLK_01   : ${rowA}  ${pct > 45 ? '[OK]' : '[..]'}`,
`BLK_02   : ${rowB}  ${pct > 85 ? '[OK]' : '[..]'}`,
`KEYRATE  : ${(780 + (tick % 7) * 18.4).toFixed(1)} Mkeys/s`,
`STATUS   : ${pct >= 100 ? 'PAYLOAD UNLOCKED' : `DECODING ${pct}%`}`,
].join('\n'),
};
},
},
4: {
code: 'SYS // OP-04',
title: 'ORBITAL UPLINK LOCK',
tone: 'info',
sub: 'SAT-RELAY // DATADYNE-07',
buildFrames: (tick) => {
const az = (144.02 + Math.sin(tick * 0.6) * 0.14).toFixed(2);
const el = (48.18 + Math.cos(tick * 0.5) * 0.11).toFixed(2);
const pct = Math.min(100, 32 + tick * 10);
const bar = '█'.repeat(Math.floor(pct / 6.25)).padEnd(16, '░');
return {
progress: pct,
body: [
`AZIMUTH  : ${az}°   ELEVATION : +${el}°`,
`CARRIER  : 28.42 GHz  PING : ${(9.8 + (tick % 4) * 0.7).toFixed(1)}ms`,
`LOCK     : [${bar}] ${pct}%`,
'TARGET   : /site/ -> LIVE TELEMETRY',
].join('\n'),
};
},
},
5: {
code: 'SYS // OP-05',
title: 'FIREWALL BREACH',
tone: 'warn',
sub: 'PORT MATRIX // ZERO-DAY INJECTION',
buildFrames: (tick) => {
const s = (n) => (tick >= n ? 'BYPASSED' : 'PROBING.');
return {
progress: Math.min(100, 20 + tick * 13),
body: [
`PORT 22   [SSH]    -> ${s(1)}`,
`PORT 443  [TLS]    -> ${s(2)}`,
`PORT 8080 [BUS]    -> ${s(4)}`,
`PORT 9120 [CORTEX] -> ${s(6)}`,
].join('\n'),
};
},
},
6: {
code: 'SYS // OP-06',
title: 'BIOMETRIC VERIFIED',
tone: 'success',
sub: 'NEURAL SIGNATURE MATCH 99.97%',
buildFrames: (tick) => {
const wave = '▁▂▃▄▆█▆▄▃▂▁▂▄▇█▅▃▁';
const shift = tick % wave.length;
const liveWave = wave.slice(shift) + wave.slice(0, shift);
return {
progress: Math.min(100, 35 + tick * 11),
body: [
'ENTITY   : Gh0st-1n-Th3-5h311',
`SYNAPSE  : ${liveWave}`,
'PROFILE  : dataDyne OS ARCHITECT',
`MATCH    : ${Math.min(99.98, 94.1 + tick * 0.95).toFixed(2)}% [RING-0]`,
].join('\n'),
};
},
},
7: {
code: 'SYS // OP-07',
title: 'KERNEL OVERCLOCK',
tone: 'warn',
sub: 'THERMAL THRESHOLD // TURBO BUS',
buildFrames: (tick) => {
const ghz = (5.4 + Math.min(0.65, tick * 0.08)).toFixed(2);
const temp = (68.4 + Math.min(16.8, tick * 2.1)).toFixed(1);
return {
progress: Math.min(100, 30 + tick * 10),
body: [
`CORE CLK : ${ghz} GHz    VCORE : 1.48V`,
`THERMAL  : ${temp}°C      LOOP  : ACTIVE`,
`NEURAL   : ${112 + tick * 4} TFLOPS [OVERDRIVE]`,
'CRT SYNC : 144.08 Hz  DRIFT : 0.02%',
].join('\n'),
};
},
},
8: {
code: 'SYS // OP-08',
title: 'SIGNAL INTERCEPTED',
tone: 'info',
sub: 'DEAD-CHANNEL FREQUENCY CAPTURE',
buildFrames: (tick) => {
const base = '▂▄█▆▃▁▅▇█▅▂▆█▄▂▁▄▇▆▃';
const off = (tick * 2) % base.length;
const stream = base.slice(off) + base.slice(0, off);
return {
progress: Math.min(100, 24 + tick * 11),
body: [
`WAVEFORM : ${stream}`,
`FREQ     : 144.08${tick % 9} MHz [LOCKED]`,
'SOURCE   : dataDyne TOWER // FLOOR 88',
`BUFFERED : ${Math.min(4096, 512 + tick * 512)} BYTES`,
].join('\n'),
};
},
},
9: {
code: 'SYS // OP-09',
title: 'PURGING AUDIT LOGS',
tone: 'danger',
sub: 'ZERO-TRACE PROTOCOL ACTIVE',
buildFrames: (tick) => {
const rem = Math.max(0, 4096 - tick * 585);
return {
progress: Math.min(100, 18 + tick * 13),
body: [
`SCRUB /var/log/datadyne.auth ... ${tick >= 2 ? '[ZEROED]' : '[WIPING]'}`,
`FLUSH /proc/kmsg ring .......... ${tick >= 4 ? '[ZEROED]' : '[WIPING]'}`,
`ROTATE session hash ............ ${tick >= 6 ? '[OK]' : '[..]'}`,
`FOOTPRINT : ${rem} BYTES REMAINING`,
].join('\n'),
};
},
},
});
const PACE_PROFILES = [
{ name: 'TURBO', charMin: 12, charMax: 24, actionDelay: 550, compileChance: 0.25 },
{ name: 'COMPILE', charMin: 22, charMax: 40, actionDelay: 900, compileChance: 0.85 },
{ name: 'SLOW', charMin: 85, charMax: 155, actionDelay: 2000, compileChance: 0.15 },
{ name: 'BURST', charMin: 18, charMax: 34, actionDelay: 700, compileChance: 0.45 },
];
const CODE_FILES = [
{
path: 'datadyne/kernel_os.sys',
lang: 'js',
object: 'lattice',
lines: [
'// dataDyne OS // NEURAL BUS & TELEMETRY DAEMON',
'import { NeuralBus, DeadChannel } from "@datadyne/core";',
'import { ChromaticStatic, WarpTunnel } from "./crt_optics";',
'',
'const CARRIER_HZ = 144.08;',
'const STATIC_FLOOR = 0.27;',
'const SECTOR_GRID = "datadyne.sector.09";',
'',
'export async function jackIn(deck, operator = "skedar_hub") {',
'    const carrier = await DeadChannel.lock({',
'        frequency: CARRIER_HZ,',
'        noiseFloor: STATIC_FLOOR,',
'        phosphor: deck.activeTheme,',
'    });',
'',
'    if (!carrier.synced) {',
'        return carrier.recalibrate(0x7F, "dead-channel");',
'    }',
'',
'    // linhas de luz dispostas no não-espaço da rede neural',
'    const lattice = NeuralBus.project(SECTOR_GRID, {',
'        chromaticSplit: 2.4,',
'        scanlineDrift: 0.018,',
'        crtSyncFaults: true,',
'    });',
'',
'    return WarpTunnel.arm(lattice, { velocity: 1.0 });',
'}',
],
},
{
path: 'datadyne/ghost_daemon.rs',
lang: 'rs',
object: 'ratchet',
lines: [
'// Gh0st-1n-Th3-5h311 // AUTONOMOUS SIGNAL DAEMON',
'pub struct GhostDaemon {',
'    pub sector: u32,',
'    pub entropy: f32,',
'    pub resonance: [f32; 4],',
'}',
'',
'impl GhostDaemon {',
'    pub fn rotate_cipher(&mut self, seed: u32) -> u32 {',
'        let next = seed.wrapping_mul(2654435761) ^ 0xA5A5_1337;',
'        self.entropy = (next & 0xFFFF) as f32 / 65535.0;',
'        next',
'    }',
'',
'    pub fn trace_anomaly(&self, threshold: f32) -> bool {',
'        let harmonic = self.resonance[0] * 0.62 + self.entropy;',
'        harmonic > threshold && self.sector != 0x00',
'    }',
'}',
],
},
{
path: 'datadyne/crt_optics.glsl',
lang: 'glsl',
object: 'spectrum',
lines: [
'// dataDyne DISPLAY SUBSYSTEM // CRT PHOSPHOR',
'uniform float u_time;',
'uniform float u_warp;',
'uniform vec2 u_resolution;',
'uniform vec3 u_accent;',
'',
'float hashStatic(vec2 uv, float frame) {',
'    vec2 p = fract(uv * vec2(123.34, 456.21) + frame);',
'    p += dot(p, p + 45.32);',
'    return fract(p.x * p.y);',
'}',
'',
'vec3 hyperspaceRing(vec2 uv, float speed) {',
'    float radius = length(uv);',
'    float angle = atan(uv.y, uv.x);',
'    float tunnel = fract(0.45 / max(radius, 0.02) - u_time * speed);',
'    float grid = smoothstep(0.92, 1.0, abs(sin(angle * 6.0)));',
'    return u_accent * (tunnel * 0.7 + grid * 0.45);',
'}',
],
},
{
path: 'datadyne/hub_shell.js',
lang: 'js',
object: 'particles',
lines: [
'// SKEDAR HUB_ // WORKSPACE KERNEL & MODULE LAUNCHER',
'export const MOUNT_POINTS = ["/home", "/home/projects", "/home/archive"];',
'',
'export function mountDesktopSession(profile) {',
'    const viewport = { scrollX: false, scrollY: false, locked: true };',
'    const consoleWindow = {',
'        id: "terminal",',
'        cwd: "/home",',
'        commands: ["/help", "ls", "cd", "run", "open", "search", "status"],',
'    };',
'',
'    return {',
'        operator: profile.handle,',
'        viewport,',
'        consoleWindow,',
'        ready: true,',
'    };',
'}',
],
},
];
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smoothstep = (x) => {
const t = clamp(x, 0, 1);
return t * t * (3 - 2 * t);
};
function tokenizeLineRuns(line) {
if (!line) return [];
const trimmed = line.trimStart();
if (trimmed.startsWith('//')) {
return [{ start: 0, text: line, kind: 'comment' }];
}
const runs = [];
const tokenRe = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b0x[0-9a-fA-F_]+\b|\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)(?=\s*\()|([A-Za-z_][A-Za-z0-9_.]*)|(\s+)|([^\sA-Za-z0-9_]+)/g;
let match;
while ((match = tokenRe.exec(line))) {
const [token, str, num, fn, word, ws] = match;
if (!str && line.startsWith('//', match.index)) {
runs.push({ start: match.index, text: line.slice(match.index), kind: 'comment' });
break;
}
if (ws) continue;
let kind = 'punct';
if (str) kind = 'string';
else if (num) kind = 'number';
else if (fn) kind = KEYWORDS.has(fn) ? 'keyword' : 'function';
else if (word) {
if (KEYWORDS.has(word)) kind = 'keyword';
else if (/^[A-Z]/.test(word)) kind = 'type';
else if (word.includes('.')) kind = 'member';
else kind = 'ident';
}
const prev = runs[runs.length - 1];
if (prev && prev.kind === kind && prev.start + prev.text.length === match.index) {
prev.text += token;
} else {
runs.push({ start: match.index, text: token, kind });
}
}
return runs;
}
function buildBufferRows() {
const rows = [];
for (const file of CODE_FILES) {
const header = `// ── ${file.path} ──`;
rows.push({
text: header,
num: null,
file,
runs: [{ start: 0, text: header, kind: 'comment' }],
});
file.lines.forEach((text, index) => {
rows.push({
text,
num: index + 1,
file,
runs: tokenizeLineRuns(text),
});
});
rows.push({ text: '', num: null, file, runs: [] });
}
return rows;
}
function createSpring(value, response = 0.34, damping = 0.92) {
return { value, target: value, velocity: 0, response, damping };
}
function stepSpring(spring, dt) {
const stiffness = ((2 * Math.PI) / spring.response) ** 2;
const friction = (4 * Math.PI * spring.damping) / spring.response;
const h = Math.min(Math.max(dt, 0.001), 0.05);
spring.velocity += (-stiffness * (spring.value - spring.target) - friction * spring.velocity) * h;
spring.value += spring.velocity * h;
if (Math.abs(spring.value - spring.target) < 0.002 && Math.abs(spring.velocity) < 0.01) {
spring.value = spring.target;
spring.velocity = 0;
return true;
}
return false;
}
export class DataDyneIntro {
constructor({ initialTheme, onThemeChange, onEnter, returnWarp = false }) {
this.stage = document.getElementById('intro-stage');
this.wallCanvas = document.getElementById('intro-wall');
this.fxCanvas = document.getElementById('intro-fx');
this.noiseCanvas = document.getElementById('intro-noise');
this.statusBar = document.getElementById('intro-status');
this.cmdLine = document.getElementById('intro-cmdline');
this.noteEl = document.getElementById('intro-note');
this.themeBtn = document.getElementById('intro-theme-btn');
this.enterBtn = document.getElementById('intro-enter-btn');
this.pickerEl = document.getElementById('intro-theme-picker');
this.pickerListEl = document.getElementById('intro-picker-list');
this.pickerCloseBtn = document.getElementById('intro-picker-close');
this.hackHudEl = document.getElementById('intro-hack-hud');
this.hackHudCloseBtn = document.getElementById('hack-hud-close');
this.hackHudTimer = 0;
this.hackHudInterval = 0;
this.nextAutoHackAt = 0;
this.lastAutoHackDigit = 0;
this.paused = false;
this.theme = initialTheme ?? THEMES[0];
this.onThemeChange = typeof onThemeChange === 'function' ? onThemeChange : () => {};
this.onEnter = typeof onEnter === 'function' ? onEnter : () => {};
this.returnWarpRequested = Boolean(returnWarp);
this.rows = buildBufferRows();
this.scrollSpring = createSpring(0, 0.28, 1);
this.lastRenderedScroll = -999;
this.lastCursorBlink = -1;
this.wallDirty = true;
this.pointer = { x: -1, y: -1, inside: false, lastAt: 0 };
this.hoverRow = -1;
this.activeObject = null;
this.compileStream = null;
this.compileIndex = 0;
this.clickCycle = 0;
this.morphs = new Map();
this.hackerLines = [];
this.hackerSourceIdx = 0;
this.hackerCharIdx = 0;
this.hackerIdleTimer = 0;
this.paceIndex = 0;
this.nextPaceShiftAt = 0;
this.entity = {
xSpring: createSpring(0, 0.65, 0.78),
ySpring: createSpring(0, 0.65, 0.78),
pulseSpring: createSpring(1, 0.28, 0.62),
phase: Math.random() * Math.PI * 2,
glitchUntil: 0,
focusPoint: null,
focusUntil: 0,
};
this.ghost = {
rowIndex: 4,
col: 4,
mode: 'DATADYNE',
nextActionAt: 0,
typing: null,
snippetIdx: 0,
};
this.boot = {
done: false,
revealRow: -1,
startedAt: 0,
command: 'datadyne-os --mount skedar-hub --daemon Gh0st-1n-Th3-5h311',
};
this.signalFault = {
until: 0,
nextAt: 0,
slices: [],
intensity: 0,
};
this.pickerOpen = false;
this.pickerIndex = Math.max(0, THEMES.findIndex((item) => item.id === this.theme.id));
this.staticBurstUntil = 0;
this.noisePatterns = [];
this.lastNoiseDraw = 0;
this.lastStatusKey = '';
this.lastObjectTick = 0;
this.entering = false;
this.warp = null;
this.rafId = 0;
this.lastFrameAt = 0;
this.destroyed = false;
this.boundHandlers = {};
if (this.stage && this.wallCanvas && this.fxCanvas && this.noiseCanvas) {
this.init();
}
}
prefersReducedMotion() {
return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}
init() {
this.setMode('DATADYNE');
this.cacheThemeRgb();
this.renderThemePicker();
this.updateThemeBadge();
this.resize();
this.buildNoisePatterns();
this.bindEvents();
this.lastFrameAt = performance.now();
this.signalFault.nextAt = this.lastFrameAt + 2600;
this.nextAutoHackAt = this.lastFrameAt + 5200;
if (this.returnWarpRequested && !this.prefersReducedMotion()) {
this.startDarkReturnWarp(this.lastFrameAt);
} else {
this.startBootSequence();
}
this.loop(this.lastFrameAt);
}
cacheThemeRgb() {
this.rgb = {
bg: hexToRgbString(this.theme.bg),
accent: hexToRgbString(this.theme.accent),
secondary: hexToRgbString(this.theme.accentSecondary),
green: hexToRgbString(this.theme.accentGreen),
};
}
buildNoisePatterns() {
if (!this.noiseCtx) return;
const size = 128;
this.noisePatterns = [];
for (let t = 0; t < 3; t += 1) {
const tile = document.createElement('canvas');
tile.width = size;
tile.height = size;
const ctx = tile.getContext('2d');
if (!ctx) continue;
const image = ctx.createImageData(size, size);
const data = image.data;
for (let i = 0; i < data.length; i += 4) {
const v = Math.random();
if (v > 0.72) {
const lum = Math.floor(130 + Math.random() * 125);
data[i] = lum;
data[i + 1] = lum;
data[i + 2] = lum;
data[i + 3] = Math.floor(24 + Math.random() * 68);
} else {
data[i + 3] = 0;
}
}
ctx.putImageData(image, 0, 0);
const pattern = this.noiseCtx.createPattern(tile, 'repeat');
if (pattern) this.noisePatterns.push(pattern);
}
}
resize() {
if (!this.stage) return;
const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
const width = this.stage.clientWidth || window.innerWidth;
const height = this.stage.clientHeight || window.innerHeight;
this.width = width;
this.height = height;
this.dpr = dpr;
this.wallCanvas.width = Math.round(width * dpr);
this.wallCanvas.height = Math.round(height * dpr);
this.wallCtx = this.wallCanvas.getContext('2d', { alpha: false });
this.wallCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
this.fxCanvas.width = Math.round(width);
this.fxCanvas.height = Math.round(height);
this.fxCtx = this.fxCanvas.getContext('2d');
this.fxCtx?.setTransform(1, 0, 0, 1, 0, 0);
this.noiseScale = 0.5;
this.noiseW = Math.max(160, Math.round(width * this.noiseScale));
this.noiseH = Math.max(120, Math.round(height * this.noiseScale));
this.noiseCanvas.width = this.noiseW;
this.noiseCanvas.height = this.noiseH;
this.noiseCtx = this.noiseCanvas.getContext('2d');
this.noiseCtx?.setTransform(1, 0, 0, 1, 0, 0);
this.cols = Math.max(24, Math.floor(width / CELL_W));
this.rowsCount = Math.max(18, Math.floor(height / CELL_H));
const colCols = Math.min(this.cols - 4, 108);
this.spanLeft = Math.max(2, Math.floor((this.cols - colCols) / 2));
this.spanRight = this.spanLeft + colCols;
this.codeLeft = this.spanLeft + GUTTER;
this.codeRight = this.spanRight - 1;
const topChromeBottom = this.stage.querySelector('.intro-frame-top')?.getBoundingClientRect().bottom || 72;
const minTopRows = Math.ceil((topChromeBottom + (width <= 680 ? 46 : 26)) / CELL_H);
this.bandTop = Math.max(minTopRows, Math.round(this.rowsCount * (width <= 680 ? 0.16 : 0.11)));
const bottomChromeY = height - 68;
const statusRows = 3;
const bandBottomPx = bottomChromeY - statusRows * CELL_H - 10;
this.bandBottom = clamp(Math.floor(bandBottomPx / CELL_H), this.bandTop + 10, this.rowsCount - 6);
this.positionStatusChrome();
const initX = width * 0.68;
const initY = (this.bandTop + (this.bandBottom - this.bandTop) * 0.44) * CELL_H;
if (this.entity.xSpring.value === 0) {
this.entity.xSpring.value = this.entity.xSpring.target = initX;
this.entity.ySpring.value = this.entity.ySpring.target = initY;
}
this.wallDirty = true;
}
positionStatusChrome() {
const leftPx = Math.round(this.spanLeft * CELL_W);
const widthPx = Math.round((this.spanRight - this.spanLeft) * CELL_W);
const topPx = (this.bandBottom + 1) * CELL_H;
if (this.statusBar) {
Object.assign(this.statusBar.style, {
left: `${leftPx}px`,
top: `${topPx}px`,
width: `${widthPx}px`,
});
this.statusBar.classList.toggle('is-on', this.boot.done && !this.warp);
}
if (this.cmdLine) {
Object.assign(this.cmdLine.style, {
left: `${leftPx}px`,
top: `${topPx + 20}px`,
width: `${widthPx}px`,
});
this.cmdLine.classList.toggle('is-on', this.boot.done && !this.warp);
}
}
startBootSequence() {
if (this.prefersReducedMotion()) {
this.boot.done = true;
this.boot.revealRow = this.bandBottom;
this.positionStatusChrome();
this.setCmdText(':dataDyne.bus // carrier locked');
this.wallDirty = true;
return;
}
this.boot.done = false;
this.boot.revealRow = this.bandTop - 1;
this.boot.startedAt = performance.now();
this.ghost.nextActionAt = this.boot.startedAt + 1900;
this.setCmdText('');
this.wallDirty = true;
}
startDarkReturnWarp(now) {
this.stage?.classList.add('is-leaving', 'is-warping');
this.boot.done = true;
this.boot.revealRow = this.bandBottom;
this.initWarpField(now, {
mode: 'return',
durationMs: RETURN_WARP_DURATION_MS,
palette: DARK_RETURN_WARP_COLORS,
bgHex: '#04060a',
accentHex: '#4b7399',
secondaryHex: '#4a3566',
});
}
bindEvents() {
this.boundHandlers.resize = () => {
this.resize();
this.buildNoisePatterns();
};
window.addEventListener('resize', this.boundHandlers.resize);
this.boundHandlers.pointerMove = (event) => {
if (this.entering || this.warp?.mode === 'return') return;
this.pointer.x = event.clientX;
this.pointer.y = event.clientY;
this.pointer.inside = true;
this.pointer.lastAt = performance.now();
this.updateHoverFromPoint(event.clientX, event.clientY);
};
this.stage.addEventListener('pointermove', this.boundHandlers.pointerMove, { passive: true });
this.boundHandlers.pointerLeave = () => {
this.pointer.inside = false;
if (this.hoverRow !== -1) {
this.hoverRow = -1;
this.wallDirty = true;
this.updateNote();
}
};
this.stage.addEventListener('pointerleave', this.boundHandlers.pointerLeave);
this.boundHandlers.wheel = (event) => {
if (this.entering || this.pickerOpen || this.warp?.mode === 'return') return;
event.preventDefault();
if (!this.boot.done) {
this.boot.done = true;
this.boot.revealRow = this.bandBottom;
this.positionStatusChrome();
}
this.scrollSpring.target += event.deltaY / 28;
this.wallDirty = true;
};
this.stage.addEventListener('wheel', this.boundHandlers.wheel, { passive: false });
this.boundHandlers.click = (event) => {
if (this.entering || this.warp?.mode === 'return') return;
if (this.pickerOpen && !this.pickerEl?.contains(event.target) && event.target !== this.themeBtn) {
this.closePicker();
return;
}
if (event.target === this.wallCanvas) {
this.handleWallClick(event.clientX, event.clientY);
}
};
this.stage.addEventListener('click', this.boundHandlers.click);
this.boundHandlers.dblClick = (event) => {
if (this.entering || this.warp?.mode === 'return') return;
if (this.pickerEl?.contains(event.target) || this.themeBtn?.contains(event.target)) return;
event.preventDefault();
this.triggerEnter();
};
this.stage.addEventListener('dblclick', this.boundHandlers.dblClick);
this.boundHandlers.themeClick = (event) => {
event.stopPropagation();
if (this.pickerOpen) this.closePicker();
else this.openPicker();
};
this.themeBtn?.addEventListener('click', this.boundHandlers.themeClick);
this.boundHandlers.pickerClose = () => this.closePicker();
this.pickerCloseBtn?.addEventListener('click', this.boundHandlers.pickerClose);
this.boundHandlers.hackHudClose = () => this.hideHackHud();
this.hackHudCloseBtn?.addEventListener('click', this.boundHandlers.hackHudClose);
this.boundHandlers.enterClick = (event) => {
event.preventDefault();
event.stopPropagation();
this.triggerEnter();
};
this.enterBtn?.addEventListener('click', this.boundHandlers.enterClick);
this.boundHandlers.keydown = (event) => this.handleKeydown(event);
document.addEventListener('keydown', this.boundHandlers.keydown);
this.boundHandlers.visibility = () => {
if (document.hidden) {
this.paused = true;
if (this.rafId) {
window.cancelAnimationFrame(this.rafId);
this.rafId = 0;
}
window.clearInterval(this.hackHudInterval);
this.hackHudInterval = 0;
} else if (!this.destroyed && this.paused) {
this.paused = false;
this.lastFrameAt = performance.now();
this.rafId = window.requestAnimationFrame((ts) => this.loop(ts));
}
};
document.addEventListener('visibilitychange', this.boundHandlers.visibility);
}
handleWallClick(x, y) {
const now = performance.now();
if (!this.boot.done) {
this.boot.done = true;
this.boot.revealRow = this.bandBottom;
this.positionStatusChrome();
}
this.entity.focusPoint = { x, y };
this.entity.focusUntil = now + 2600;
this.entity.pulseSpring.velocity += 7.2;
this.triggerSignalFault(190, 0.7);
const action = this.clickCycle % 3;
this.clickCycle += 1;
if (action === 0) {
this.compileStream = null;
this.spawnObjectAtPoint(x, y);
} else if (action === 1) {
this.activeObject = null;
this.startCompileBurst(now, y);
} else {
this.activeObject = null;
this.compileStream = null;
const row = clamp(Math.floor(y / CELL_H), this.bandTop + 1, this.bandBottom - 1);
this.startGhostTyping(now, row);
}
this.wallDirty = true;
}
handleKeydown(event) {
if (this.destroyed || this.entering || this.warp?.mode === 'return') return;
if (this.pickerOpen) {
if (event.key === 'Escape') {
event.preventDefault();
this.closePicker();
return;
}
if (event.key === 'ArrowDown' || event.key === 'Tab') {
event.preventDefault();
this.selectThemeByIndex((this.pickerIndex + (event.shiftKey ? -1 : 1) + THEMES.length) % THEMES.length);
return;
}
if (event.key === 'ArrowUp') {
event.preventDefault();
this.selectThemeByIndex((this.pickerIndex - 1 + THEMES.length) % THEMES.length);
return;
}
if (event.key === 'Enter') {
event.preventDefault();
this.closePicker();
this.setCmdText(`:colorscheme ${this.theme.name}`);
return;
}
return;
}
if (event.key === 'Enter') {
event.preventDefault();
this.triggerEnter();
return;
}
if (event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
const digitMatch = /^Digit([0-9])$/.exec(event.code);
if (digitMatch) {
event.preventDefault();
const digit = Number(digitMatch[1]);
if (digit === 0) this.hideHackHud();
else this.triggerHackCommand(digit);
return;
}
}
if (event.key === 'Escape') {
if (this.hackHudEl && !this.hackHudEl.hidden) {
event.preventDefault();
this.hideHackHud();
return;
}
if (this.hackerLines.length > 0) {
event.preventDefault();
this.clearHackerTyper();
return;
}
}
if (event.key === ':' && !event.ctrlKey && !event.metaKey && !event.altKey && this.hackerLines.length === 0) {
event.preventDefault();
this.openPicker();
return;
}
if (event.key === 'ArrowDown' || event.key === 'PageDown') {
event.preventDefault();
this.scrollSpring.target += event.key === 'PageDown' ? 8 : 2;
this.wallDirty = true;
return;
}
if (event.key === 'ArrowUp' || event.key === 'PageUp') {
event.preventDefault();
this.scrollSpring.target -= event.key === 'PageUp' ? 8 : 2;
this.wallDirty = true;
return;
}
if (!event.ctrlKey && !event.metaKey && !event.altKey && (event.key.length === 1 || event.key === 'Backspace')) {
event.preventDefault();
this.handleHackerTyperKey(event.key);
}
}
triggerHackCommand(digit, { auto = false } = {}) {
const spec = HACK_COMMANDS[digit];
if (!spec || !this.hackHudEl) return;
if (!this.boot.done) {
this.boot.done = true;
this.boot.revealRow = this.bandBottom;
this.positionStatusChrome();
}
window.clearTimeout(this.hackHudTimer);
window.clearInterval(this.hackHudInterval);
this.hackHudEl.dataset.tone = spec.tone;
const codeEl = document.getElementById('hack-hud-code');
const titleEl = document.getElementById('hack-hud-title');
const bodyEl = document.getElementById('hack-hud-body');
const barEl = document.getElementById('hack-hud-bar');
const subEl = document.getElementById('hack-hud-sub');
if (codeEl) codeEl.textContent = auto ? `${spec.code} // AUTO` : spec.code;
if (titleEl) titleEl.textContent = spec.title;
if (subEl) subEl.textContent = spec.sub;
let tick = 0;
const renderTick = () => {
const frame = spec.buildFrames(tick);
if (bodyEl) bodyEl.textContent = frame.body;
if (barEl) barEl.style.width = `${frame.progress}%`;
tick += 1;
};
renderTick();
this.hackHudEl.hidden = false;
this.entity.pulseSpring.velocity += 8.5;
this.triggerSignalFault(spec.tone === 'danger' ? 300 : 180, spec.tone === 'danger' ? 0.92 : 0.68);
this.setCmdText(`:${spec.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')} [OK]`);
this.scrollSpring.target += spec.tone === 'danger' ? 5 : 2;
this.wallDirty = true;
if (!this.prefersReducedMotion()) {
this.hackHudInterval = window.setInterval(renderTick, 210);
}
this.hackHudTimer = window.setTimeout(() => this.hideHackHud(), auto ? 3400 : 4400);
}
hideHackHud() {
window.clearTimeout(this.hackHudTimer);
window.clearInterval(this.hackHudInterval);
this.hackHudTimer = 0;
this.hackHudInterval = 0;
if (this.hackHudEl) this.hackHudEl.hidden = true;
}
handleHackerTyperKey(key) {
if (!this.boot.done) {
this.boot.done = true;
this.boot.revealRow = this.bandBottom;
this.positionStatusChrome();
}
const now = performance.now();
this.ghost.typing = null;
this.entity.glitchUntil = Math.max(this.entity.glitchUntil, now + 140);
this.entity.pulseSpring.velocity += 4.2;
this.setMode('HACK');
this.updateTempoBadge('MANUAL');
if (key === 'Backspace') {
if (this.hackerLines.length > 0) {
const last = this.hackerLines[this.hackerLines.length - 1];
if (last.length > 5) {
this.hackerLines[this.hackerLines.length - 1] = last.slice(0, -5);
} else {
this.hackerLines.pop();
}
}
} else {
const chunkSize = 4 + Math.floor(Math.random() * 5);
let remaining = chunkSize;
while (remaining > 0) {
const srcLine = HACKER_TYPER_SOURCE[this.hackerSourceIdx % HACKER_TYPER_SOURCE.length];
if (this.hackerLines.length === 0 || this.hackerCharIdx === 0) {
this.hackerLines.push('');
}
const take = Math.min(remaining, srcLine.length - this.hackerCharIdx);
const piece = srcLine.slice(this.hackerCharIdx, this.hackerCharIdx + take);
this.hackerLines[this.hackerLines.length - 1] += piece;
this.hackerCharIdx += take;
remaining -= take;
if (this.hackerCharIdx >= srcLine.length) {
this.hackerSourceIdx += 1;
this.hackerCharIdx = 0;
if (this.hackerLines.length > 10) this.hackerLines.shift();
this.scrollSpring.target += 0.65;
if (this.hackerSourceIdx % 5 === 0) {
this.startCompileBurst(now);
}
break;
}
}
}
this.wallDirty = true;
this.setCmdText(':hack_stream // streaming dataDyne kernel');
window.clearTimeout(this.hackerIdleTimer);
this.hackerIdleTimer = window.setTimeout(() => this.clearHackerTyper(), 4500);
}
clearHackerTyper() {
this.hackerLines = [];
this.hackerCharIdx = 0;
this.setMode('DATADYNE');
this.updateTempoBadge(PACE_PROFILES[this.paceIndex].name);
this.setCmdText(':dataDyne.bus // carrier locked');
this.wallDirty = true;
}
updateTempoBadge(label) {
const el = this.statusBar?.querySelector('.tempo-badge');
if (el) el.textContent = `PACE:${label}`;
}
startCompileBurst(now, anchorY = null) {
const lines = COMPILE_SEQUENCES[this.compileIndex % COMPILE_SEQUENCES.length];
this.compileIndex += 1;
const w = Math.min(56, this.codeRight - this.codeLeft - 2);
const h = lines.length + 2;
const baseRow = anchorY !== null
? Math.floor(anchorY / CELL_H) - Math.floor(h / 2)
: this.bandTop + 2 + Math.floor(Math.random() * Math.max(1, this.bandBottom - this.bandTop - h - 2));
const r0 = clamp(baseRow, this.bandTop + 1, Math.max(this.bandTop + 1, this.bandBottom - h));
const c0 = clamp(this.codeLeft + 2, this.codeLeft, Math.max(this.codeLeft, this.codeRight - w));
this.compileStream = {
lines,
r0,
c0,
w,
h,
startedAt: now,
lineInterval: 115,
lastShown: 0,
until: now + lines.length * 115 + 2300,
};
this.setCmdText(':make --target datadyne-os -j8');
this.wallDirty = true;
}
startGhostTyping(now, preferredRow = null) {
const snippet = GHOST_TYPING_SNIPPETS[this.ghost.snippetIdx % GHOST_TYPING_SNIPPETS.length];
this.ghost.snippetIdx += 1;
const row = preferredRow !== null
? clamp(preferredRow, this.bandTop + 1, this.bandBottom - 1)
: this.bandTop + 2 + Math.floor(Math.random() * Math.max(2, this.bandBottom - this.bandTop - 4));
const maxLen = Math.max(12, this.codeRight - this.codeLeft - 4);
const clipped = snippet.slice(0, maxLen);
this.ghost.rowIndex = row;
this.ghost.col = this.codeLeft + 2;
this.ghost.typing = {
row,
colStart: this.codeLeft + 2,
text: clipped,
typed: 0,
nextCharAt: now + 60,
holdUntil: 0,
};
this.setCmdText(':Gh0st-1n-Th3-5h311 // injecting frame');
this.wallDirty = true;
}
triggerSignalFault(durationMs = 220, intensity = 0.8) {
if (this.prefersReducedMotion()) return;
const now = performance.now();
const sliceCount = 3 + Math.floor(Math.random() * 4);
const slices = [];
for (let i = 0; i < sliceCount; i += 1) {
slices.push({
y: Math.floor(Math.random() * Math.max(1, this.noiseH - 18)),
h: 2 + Math.floor(Math.random() * 12),
tint: i % 2 === 0 ? 'accent' : 'secondary',
});
}
this.signalFault.until = Math.max(this.signalFault.until, now + durationMs);
this.signalFault.slices = slices;
this.signalFault.intensity = intensity;
this.entity.glitchUntil = Math.max(this.entity.glitchUntil, now + durationMs);
this.pulseStatic(durationMs + 80);
}
updateHoverFromPoint(x, y) {
const row = Math.floor(y / CELL_H);
const col = Math.floor(x / CELL_W);
const insideBand = row >= this.bandTop && row <= this.bandBottom && col >= this.spanLeft && col < this.spanRight;
const nextRow = insideBand ? row : -1;
if (nextRow !== this.hoverRow) {
this.hoverRow = nextRow;
this.wallDirty = true;
this.updateNote();
}
}
getBufferRow(screenRow) {
const len = this.rows.length;
const start = ((Math.round(this.scrollSpring.value) % len) + len) % len;
const idx = (start + (screenRow - this.bandTop)) % len;
return this.rows[(idx + len) % len];
}
updateNote() {
if (!this.noteEl) return;
if (this.hoverRow >= this.bandTop && this.hoverRow <= this.bandBottom) {
const row = this.getBufferRow(this.hoverRow);
if (row?.file) {
const lineTag = row.num !== null ? `:${row.num}` : '';
this.noteEl.textContent = `// ${row.file.path}${lineTag} · clique p/ sinal`;
return;
}
}
this.noteEl.textContent = DEFAULT_NOTE;
}
spawnObjectAtPoint(x, y) {
const row = Math.floor(y / CELL_H);
if (row < this.bandTop + 1 || row > this.bandBottom - 1) {
this.activeObject = null;
return;
}
const bufferRow = this.getBufferRow(row);
const kind = bufferRow?.file?.object ?? 'lattice';
const w = Math.min(36, this.codeRight - this.codeLeft - 2);
const h = 7;
const r0 = clamp(row - 3, this.bandTop + 1, Math.max(this.bandTop + 1, this.bandBottom - h));
const c0 = clamp(Math.floor(x / CELL_W) - Math.floor(w / 2), this.codeLeft, Math.max(this.codeLeft, this.codeRight - w));
this.activeObject = {
kind,
r0,
c0,
w,
h,
startedAt: performance.now(),
until: performance.now() + 6200,
};
this.setCmdText(`:!inspect ${bufferRow?.file?.path ?? 'signal'} [OK]`);
this.wallDirty = true;
}
renderThemePicker() {
if (!this.pickerListEl) return;
if (this.pickerListEl.childElementCount > 0) {
this.updateThemePickerUI();
return;
}
THEMES.forEach((theme, index) => {
const li = document.createElement('li');
const button = document.createElement('button');
button.type = 'button';
button.className = 'intro-picker-item';
button.dataset.themeId = theme.id;
const caret = document.createElement('span');
caret.className = 'intro-picker-caret';
const meta = document.createElement('span');
meta.className = 'intro-picker-meta';
const name = document.createElement('span');
name.className = 'intro-picker-name';
name.textContent = theme.label;
const tagline = document.createElement('span');
tagline.className = 'intro-picker-tagline';
tagline.textContent = theme.tagline;
meta.append(name, tagline);
const swatches = document.createElement('span');
swatches.className = 'intro-picker-swatches';
[theme.accent, theme.accentSecondary, theme.accentGreen, theme.accentYellow].forEach((hex) => {
const chip = document.createElement('span');
chip.style.backgroundColor = hex;
swatches.appendChild(chip);
});
button.append(caret, meta, swatches);
button.addEventListener('mouseenter', () => {
if (this.pickerOpen) this.selectThemeByIndex(index, { silent: true });
});
button.addEventListener('click', (event) => {
event.preventDefault();
event.stopPropagation();
this.selectThemeByIndex(index);
this.closePicker();
this.setCmdText(`:colorscheme ${theme.name}`);
});
li.appendChild(button);
this.pickerListEl.appendChild(li);
});
this.updateThemePickerUI();
}
updateThemePickerUI() {
if (!this.pickerListEl) return;
const buttons = this.pickerListEl.querySelectorAll('.intro-picker-item');
buttons.forEach((btn) => {
const selected = btn.dataset.themeId === this.theme.id;
btn.classList.toggle('is-selected', selected);
if (selected) btn.setAttribute('aria-current', 'true');
else btn.removeAttribute('aria-current');
const caret = btn.querySelector('.intro-picker-caret');
if (caret) caret.textContent = selected ? '›' : '';
});
}
selectThemeByIndex(index, { silent = false } = {}) {
this.pickerIndex = index;
const nextTheme = THEMES[index];
if (!nextTheme) return;
const changed = nextTheme.id !== this.theme.id;
this.theme = applyTheme(nextTheme, { persist: true });
this.cacheThemeRgb();
this.onThemeChange(this.theme);
this.updateThemeBadge();
this.updateThemePickerUI();
if (changed && !silent) {
this.triggerSignalFault(180, 0.72);
}
this.wallDirty = true;
}
updateThemeBadge() {
const badge = this.statusBar?.querySelector('.theme-badge');
if (badge) badge.textContent = this.theme.name;
const swatchRow = this.themeBtn?.querySelector('.intro-theme-swatch-row');
if (swatchRow) {
const dots = swatchRow.querySelectorAll('.intro-theme-swatch-dot');
const colors = [this.theme.accent, this.theme.accentSecondary, this.theme.accentGreen];
dots.forEach((dot, i) => {
if (dot instanceof HTMLElement && colors[i]) {
dot.style.backgroundColor = colors[i];
}
});
}
}
openPicker() {
if (!this.pickerEl || this.entering) return;
this.pickerOpen = true;
this.pickerIndex = Math.max(0, THEMES.findIndex((item) => item.id === this.theme.id));
this.renderThemePicker();
this.pickerEl.hidden = false;
this.themeBtn?.setAttribute('aria-expanded', 'true');
this.setCmdText(':theme');
}
closePicker() {
if (!this.pickerEl) return;
this.pickerOpen = false;
this.pickerEl.hidden = true;
this.themeBtn?.setAttribute('aria-expanded', 'false');
}
setMode(mode) {
this.ghost.mode = mode;
const modeEl = this.statusBar?.querySelector('.mode');
if (modeEl) modeEl.textContent = mode;
this.statusBar?.classList.toggle('is-insert', mode === 'INSERT');
}
setCmdText(text) {
const cmdEl = this.cmdLine?.querySelector('.cmd');
if (cmdEl) cmdEl.textContent = text;
}
pulseStatic(durationMs = 220) {
this.staticBurstUntil = Math.max(this.staticBurstUntil, performance.now() + durationMs);
}
randomGlyph() {
return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}
triggerEnter() {
if (this.entering || this.destroyed) return;
this.entering = true;
this.closePicker();
this.stage?.classList.add('is-leaving');
if (this.prefersReducedMotion()) {
this.finishEnter();
return;
}
const now = performance.now();
this.stage?.classList.add('is-warping');
this.activeObject = null;
this.compileStream = null;
this.ghost.typing = null;
this.hackerLines = [];
this.hideHackHud();
this.wallDirty = true;
this.initWarpField(now, {
mode: 'enter',
durationMs: WARP_DURATION_MS,
palette: this.theme.warpColors ?? [this.theme.accent, this.theme.accentSecondary, '#ffffff'],
bgHex: this.theme.bg,
accentHex: this.theme.accent,
secondaryHex: this.theme.accentSecondary,
});
}
initWarpField(now, { mode, durationMs, palette, bgHex, accentHex, secondaryHex }) {
const starCount = this.width < 680 ? 380 : 720;
const stars = [];
for (let i = 0; i < starCount; i += 1) {
const angle = Math.random() * Math.PI * 2;
const spread = 0.06 + Math.random() ** 1.45 * 1.35;
stars.push({
angle,
radius: spread,
z: Math.random(),
speed: 0.55 + Math.random() * 1.35,
spin: (0.25 + Math.random() * 0.65) * (Math.random() < 0.5 ? -1 : 1),
color: palette[i % palette.length],
thickness: 0.8 + Math.random() * 1.6,
});
}
const rings = Array.from({ length: 12 }, (_, idx) => ({
z: idx / 12,
sides: idx % 2 === 0 ? 6 : 8,
rot: idx * 0.24,
color: palette[idx % Math.min(3, palette.length)],
}));
this.warp = {
mode,
durationMs,
bgHex,
bgRgb: hexToRgbString(bgHex),
accentHex,
accentRgb: hexToRgbString(accentHex),
secondaryHex,
secondaryRgb: hexToRgbString(secondaryHex),
startedAt: now,
stars,
rings,
maxRadius: Math.hypot(this.width, this.height) * 0.72,
};
}
finishEnter() {
this.stage?.classList.add('hidden');
const callback = this.onEnter;
this.destroy();
callback();
}
finishDarkReturnWarp() {
this.warp = null;
this.stage?.classList.remove('is-leaving', 'is-warping');
this.positionStatusChrome();
this.setCmdText(':dataDyne.bus // reconexão concluída');
this.triggerSignalFault(220, 0.7);
this.ghost.nextActionAt = performance.now() + 900;
this.wallDirty = true;
}
pruneExpiredMorphs(now) {
if (this.morphs.size === 0) return;
let changed = false;
for (const [key, entry] of this.morphs) {
if (now >= entry.until) {
this.morphs.delete(key);
changed = true;
}
}
if (this.morphs.size > 120) {
const overflow = this.morphs.size - 120;
let removed = 0;
for (const key of this.morphs.keys()) {
this.morphs.delete(key);
removed += 1;
if (removed >= overflow) break;
}
changed = true;
}
if (changed || this.morphs.size > 0) {
this.wallDirty = true;
}
}
updateGhost(now) {
if (!this.boot.done || this.entering || this.warp || this.pickerOpen || this.hackerLines.length > 0 || this.prefersReducedMotion()) {
return;
}
if (now >= this.nextPaceShiftAt) {
this.paceIndex = (this.paceIndex + 1) % PACE_PROFILES.length;
this.nextPaceShiftAt = now + 4500 + Math.random() * 3500;
this.updateTempoBadge(PACE_PROFILES[this.paceIndex].name);
}
const pace = PACE_PROFILES[this.paceIndex];
if (now >= this.nextAutoHackAt && (!this.hackHudEl || this.hackHudEl.hidden)) {
let digit = 1 + Math.floor(Math.random() * 9);
if (digit === this.lastAutoHackDigit) digit = (digit % 9) + 1;
this.lastAutoHackDigit = digit;
this.triggerHackCommand(digit, { auto: true });
this.nextAutoHackAt = now + 6200 + Math.random() * 4800;
}
if (now >= this.signalFault.nextAt) {
this.triggerSignalFault(170 + Math.random() * 190, 0.55 + Math.random() * 0.4);
this.signalFault.nextAt = now + 2800 + Math.random() * 4400;
}
if (this.ghost.typing) {
const gt = this.ghost.typing;
if (gt.typed < gt.text.length) {
if (now >= gt.nextCharAt) {
gt.typed += 1;
this.ghost.col = gt.colStart + gt.typed;
gt.nextCharAt = now + pace.charMin + Math.random() * (pace.charMax - pace.charMin);
this.wallDirty = true;
}
} else if (!gt.holdUntil) {
gt.holdUntil = now + (pace.name === 'SLOW' ? 1800 : 900);
} else if (now >= gt.holdUntil) {
for (let i = 0; i < gt.text.length; i += 2) {
this.morphs.set(`${gt.row}:${gt.colStart + i}`, {
until: now + 220 + Math.random() * 220,
ch: this.randomGlyph(),
});
}
this.ghost.typing = null;
this.ghost.nextActionAt = now + pace.actionDelay;
this.setCmdText(':dataDyne.bus // carrier locked');
this.wallDirty = true;
}
return;
}
if (now < this.ghost.nextActionAt) return;
const roll = Math.random();
if (roll < pace.compileChance && !this.compileStream) {
this.activeObject = null;
this.startCompileBurst(now);
this.ghost.nextActionAt = now + 2800 + pace.actionDelay;
} else if (roll < 0.82) {
this.startGhostTyping(now);
} else {
this.scrollSpring.target += pace.name === 'TURBO' ? 7 : 3;
this.setCmdText(':stream // sincronizando buffer...');
this.ghost.nextActionAt = now + pace.actionDelay + 500;
this.wallDirty = true;
}
}
updateEntity(now, dt) {
if (this.prefersReducedMotion()) return;
const leftBound = this.spanLeft * CELL_W + 120;
const rightBound = this.spanRight * CELL_W - 120;
const topBound = (this.bandTop + 4) * CELL_H;
const bottomBound = (this.bandBottom - 4) * CELL_H;
const centerX = (leftBound + rightBound) / 2;
const centerY = (topBound + bottomBound) / 2;
const ampX = Math.max(40, (rightBound - leftBound) * 0.38);
const ampY = Math.max(30, (bottomBound - topBound) * 0.35);
const t = now * 0.00048 + this.entity.phase;
let targetX = centerX + Math.sin(t * 1.2) * ampX;
let targetY = centerY + Math.cos(t * 1.65) * ampY;
if (this.entering) {
targetX = this.width / 2;
targetY = this.height / 2;
} else if (this.entity.focusPoint && now < this.entity.focusUntil) {
targetX = clamp(this.entity.focusPoint.x + Math.cos(now * 0.003) * 44, leftBound, rightBound);
targetY = clamp(this.entity.focusPoint.y + Math.sin(now * 0.003) * 28, topBound, bottomBound);
} else if (this.pointer.inside) {
const orbitX = this.pointer.x + (this.pointer.x > this.width * 0.5 ? -135 : 135);
const orbitY = this.pointer.y + Math.sin(now * 0.0022) * 32;
targetX = clamp(orbitX, leftBound, rightBound);
targetY = clamp(orbitY, topBound, bottomBound);
}
this.entity.xSpring.target = targetX;
this.entity.ySpring.target = targetY;
this.entity.pulseSpring.target = 1;
stepSpring(this.entity.xSpring, dt);
stepSpring(this.entity.ySpring, dt);
stepSpring(this.entity.pulseSpring, dt);
}
updateStatusBar() {
if (!this.statusBar || !this.boot.done) return;
const focusRow = this.hoverRow >= this.bandTop ? this.hoverRow : clamp(this.ghost.rowIndex, this.bandTop, this.bandBottom);
const row = this.getBufferRow(focusRow);
const lineNum = row?.num ?? 1;
const colNum = Math.max(1, this.ghost.col - this.codeLeft + 1);
const pct = Math.round((((Math.round(this.scrollSpring.value) % this.rows.length) + this.rows.length) % this.rows.length) / this.rows.length * 100);
const key = `${row?.file?.path ?? ''}|${lineNum}:${colNum}|${pct}`;
if (key === this.lastStatusKey) return;
this.lastStatusKey = key;
const pathEl = this.statusBar.querySelector('.path');
const posEl = this.statusBar.querySelector('.pos');
if (pathEl && row?.file) pathEl.textContent = `~/${row.file.path}`;
if (posEl) posEl.textContent = `${lineNum}:${colNum}  ${pct}%`;
}
drawWall(now) {
const ctx = this.wallCtx;
if (!ctx) return;
const roundedScroll = Math.round(this.scrollSpring.value);
const cursorBlink = Math.floor(now / 520) % 2;
if (this.compileStream) {
if (now > this.compileStream.until) {
this.compileStream = null;
this.wallDirty = true;
} else {
const shown = clamp(Math.floor((now - this.compileStream.startedAt) / this.compileStream.lineInterval) + 1, 1, this.compileStream.lines.length);
if (shown !== this.compileStream.lastShown) {
this.compileStream.lastShown = shown;
this.wallDirty = true;
}
}
}
if (this.activeObject) {
if (now > this.activeObject.until) {
this.activeObject = null;
this.wallDirty = true;
} else if (now - this.lastObjectTick > 75) {
this.lastObjectTick = now;
this.wallDirty = true;
}
}
if (!this.boot.done || this.warp || roundedScroll !== this.lastRenderedScroll || cursorBlink !== this.lastCursorBlink) {
this.wallDirty = true;
}
if (!this.wallDirty) return;
this.wallDirty = false;
this.lastRenderedScroll = roundedScroll;
this.lastCursorBlink = cursorBlink;
ctx.fillStyle = this.theme.bg;
ctx.fillRect(0, 0, this.width, this.height);
if (this.warp?.mode === 'return') return;
ctx.font = `400 ${FONT_PX}px "JetBrains Mono", monospace`;
ctx.textBaseline = 'top';
if (!this.boot.done) {
const elapsed = now - this.boot.startedAt;
const typedLen = Math.min(this.boot.command.length, Math.floor(elapsed / 18));
const promptX = this.spanLeft * CELL_W + 6;
const promptY = this.bandTop * CELL_H;
ctx.fillStyle = this.theme.accentGreen;
ctx.fillText('datadyne@hub:~$ ', promptX, promptY);
ctx.fillStyle = this.theme.accent;
ctx.fillText(this.boot.command.slice(0, typedLen), promptX + 16 * CELL_W, promptY);
if (typedLen < this.boot.command.length) {
ctx.fillStyle = this.theme.accentSecondary;
ctx.fillRect(promptX + (16 + typedLen) * CELL_W, promptY, CELL_W, CELL_H - 1);
return;
}
const revealProgress = (elapsed - this.boot.command.length * 18 - 120) / 500;
if (revealProgress < 0) return;
this.boot.revealRow = Math.floor(this.bandTop + revealProgress * (this.bandBottom - this.bandTop + 1));
if (revealProgress >= 1) {
this.boot.done = true;
this.boot.revealRow = this.bandBottom;
this.positionStatusChrome();
this.setCmdText(':dataDyne.bus // carrier locked');
this.triggerSignalFault(200, 0.7);
}
}
const warpProgress = this.warp ? clamp((now - this.warp.startedAt) / this.warp.durationMs, 0, 1) : 0;
const wallFadeOut = this.warp ? 1 - smoothstep(warpProgress / 0.34) : 1;
if (wallFadeOut <= 0.01) return;
const maxVisibleRow = this.boot.done ? this.bandBottom : Math.min(this.bandBottom, this.boot.revealRow);
const maxChars = Math.max(0, this.codeRight - this.codeLeft);
for (let r = this.bandTop; r <= maxVisibleRow; r += 1) {
const y = r * CELL_H;
const edgeDist = Math.min(r - this.bandTop + 1, this.bandBottom - r + 1);
const bandAlpha = smoothstep(edgeDist / 2.2) * wallFadeOut;
if (bandAlpha <= 0.01) continue;
const isHovered = r === this.hoverRow && !this.entering;
const isGhostTypingRow = this.ghost.typing?.row === r;
if (isHovered || isGhostTypingRow) {
ctx.globalAlpha = 1;
ctx.fillStyle = isGhostTypingRow ? `rgba(${this.rgb.secondary}, 0.09)` : `rgba(${this.rgb.accent}, 0.09)`;
ctx.fillRect(this.spanLeft * CELL_W, y, (this.spanRight - this.spanLeft) * CELL_W, CELL_H);
ctx.fillStyle = isGhostTypingRow ? this.theme.accentSecondary : this.theme.accent;
ctx.fillRect(this.spanLeft * CELL_W, y, 2, CELL_H);
}
const bufferRow = this.getBufferRow(r);
if (!bufferRow) continue;
if (bufferRow.num !== null) {
const gutterText = String(bufferRow.num).padStart(GUTTER - 1, ' ');
ctx.globalAlpha = (isHovered ? 0.85 : 0.34) * bandAlpha;
ctx.fillStyle = isHovered ? this.theme.accent : this.theme.textTertiary;
ctx.fillText(gutterText, this.spanLeft * CELL_W, y);
}
if (isGhostTypingRow) {
const gt = this.ghost.typing;
ctx.globalAlpha = 0.96 * bandAlpha;
ctx.fillStyle = this.theme.accentGreen;
ctx.fillText(gt.text.slice(0, gt.typed), gt.colStart * CELL_W, y);
continue;
}
const baseAlpha = (isHovered ? 0.96 : 0.74) * bandAlpha;
ctx.globalAlpha = baseAlpha;
for (const run of bufferRow.runs) {
if (run.start >= maxChars) break;
const slice = run.start + run.text.length > maxChars
? run.text.slice(0, maxChars - run.start)
: run.text;
ctx.fillStyle = this.theme.syntax[run.kind] ?? this.theme.ink;
ctx.fillText(slice, (this.codeLeft + run.start) * CELL_W, y);
}
}
if (this.hackerLines.length > 0 && !this.entering) {
const boxH = (this.hackerLines.length + 2) * CELL_H;
const boxW = Math.min(72, maxChars) * CELL_W;
const x0 = (this.codeLeft + 1) * CELL_W;
const y0 = Math.max((this.bandTop + 2) * CELL_H, (this.bandBottom - this.hackerLines.length - 3) * CELL_H);
ctx.save();
ctx.globalAlpha = 0.94 * wallFadeOut;
ctx.fillStyle = this.theme.bgElevated;
ctx.fillRect(x0 - 8, y0 - 4, boxW + 16, boxH + 8);
ctx.strokeStyle = this.theme.accentGreen;
ctx.lineWidth = 1;
ctx.strokeRect(x0 - 8, y0 - 4, boxW + 16, boxH + 8);
ctx.fillStyle = this.theme.accentGreen;
ctx.fillText(' dataDyne // LIVE INJECTION STREAM ', x0, y0);
this.hackerLines.forEach((hLine, idx) => {
const clipped = hLine.slice(0, Math.min(70, maxChars));
ctx.fillStyle = idx === this.hackerLines.length - 1 ? this.theme.accent : this.theme.ink;
ctx.fillText(clipped, x0, y0 + (idx + 1) * CELL_H);
});
const lastLen = this.hackerLines[this.hackerLines.length - 1]?.length ?? 0;
ctx.fillStyle = this.theme.accentSecondary;
ctx.fillRect(x0 + Math.min(70, lastLen) * CELL_W, y0 + this.hackerLines.length * CELL_H, CELL_W, CELL_H - 1);
ctx.restore();
}
if (this.morphs.size > 0) {
ctx.globalAlpha = 0.95 * wallFadeOut;
for (const [key, entry] of this.morphs) {
const sep = key.indexOf(':');
const r = Number(key.slice(0, sep));
const c = Number(key.slice(sep + 1));
if (r < this.bandTop || r > maxVisibleRow) continue;
ctx.fillStyle = this.theme.bg;
ctx.fillRect(c * CELL_W, r * CELL_H, CELL_W, CELL_H);
ctx.fillStyle = Math.random() < 0.5 ? this.theme.accentSecondary : this.theme.accent;
ctx.fillText(Math.random() < 0.35 ? this.randomGlyph() : entry.ch, c * CELL_W, r * CELL_H);
}
}
if (!this.entering && this.boot.done && this.hackerLines.length === 0) {
const showCursor = cursorBlink === 0 || Boolean(this.ghost.typing);
const activeRow = this.ghost.rowIndex;
const activeCol = this.ghost.col;
if (activeRow >= this.bandTop && activeRow <= this.bandBottom && showCursor) {
ctx.globalAlpha = 0.9;
ctx.fillStyle = this.ghost.typing ? this.theme.accentSecondary : this.theme.accent;
ctx.fillRect(activeCol * CELL_W, activeRow * CELL_H, CELL_W, CELL_H - 1);
}
}
if (this.compileStream && !this.entering) {
this.drawCompileStream(ctx, this.compileStream);
}
if (this.activeObject && !this.entering) {
this.drawAsciiObject(ctx, now, this.activeObject);
}
ctx.globalAlpha = 1;
}
drawCompileStream(ctx, stream) {
const { r0, c0, w, h, lines, lastShown } = stream;
const x0 = c0 * CELL_W;
const y0 = r0 * CELL_H;
const boxW = w * CELL_W;
const boxH = h * CELL_H;
ctx.save();
ctx.globalAlpha = 0.94;
ctx.fillStyle = this.theme.bgElevated;
ctx.fillRect(x0 - 6, y0 - 3, boxW + 12, boxH + 6);
ctx.strokeStyle = this.theme.accent;
ctx.lineWidth = 1;
ctx.strokeRect(x0 - 6, y0 - 3, boxW + 12, boxH + 6);
ctx.font = `500 ${FONT_PX}px "JetBrains Mono", monospace`;
ctx.textBaseline = 'top';
ctx.fillStyle = this.theme.accent;
ctx.fillText(' dataDyne // BUILD STREAM ', x0, y0);
ctx.font = `400 ${FONT_PX}px "JetBrains Mono", monospace`;
const count = Math.max(1, lastShown);
for (let i = 0; i < count; i += 1) {
const text = lines[i].slice(0, w - 1);
const isOk = text.startsWith('[OK]');
const isSec = text.startsWith('[SEC]') || text.startsWith('[LD]');
ctx.fillStyle = isOk
? this.theme.accentGreen
: isSec
? this.theme.accentSecondary
: this.theme.ink;
ctx.fillText(text, x0, y0 + (i + 1) * CELL_H);
}
ctx.restore();
}
drawAsciiObject(ctx, now, obj) {
const { r0, c0, w, h, kind, startedAt } = obj;
const t = (now - startedAt) / 1000;
const x0 = c0 * CELL_W;
const y0 = r0 * CELL_H;
const boxW = w * CELL_W;
const boxH = h * CELL_H;
ctx.save();
ctx.globalAlpha = 0.94;
ctx.fillStyle = this.theme.bgElevated;
ctx.fillRect(x0 - 4, y0 - 2, boxW + 8, boxH + 4);
ctx.strokeStyle = this.theme.accentSecondary;
ctx.lineWidth = 1;
ctx.strokeRect(x0 - 4, y0 - 2, boxW + 8, boxH + 4);
ctx.font = `400 ${FONT_PX}px "JetBrains Mono", monospace`;
ctx.textBaseline = 'top';
ctx.fillStyle = this.theme.accentSecondary;
ctx.fillText(` ${kind.toUpperCase()} // LIVE `, x0 + CELL_W, y0);
for (let row = 1; row < h - 1; row += 1) {
let line = '';
for (let col = 0; col < w; col += 1) {
if (kind === 'spectrum') {
const wave = Math.sin(col * 0.34 + t * 5.2) * 1.4 + Math.cos(col * 0.16 - t * 3.1);
const center = (h - 2) / 2 + wave * 0.7;
const d = Math.abs(row - center);
line += d < 0.55 ? '█' : d < 1.1 ? '▓' : d < 1.6 ? '▒' : '·';
} else if (kind === 'ratchet') {
const shift = Math.floor(t * 7);
const block = (col + shift) % 9;
if (row === 3) {
const hex = ((col + shift * 7) * 2654435761 >>> 24).toString(16).padStart(2, '0');
line += block === 0 ? '┤' : block === 5 ? '├' : block > 5 ? '─' : hex[block % 2];
} else {
line += block < 6 ? '─' : ' ';
}
} else if (kind === 'particles') {
const px = (col - Math.floor(t * 14) + row * 7) % 11;
line += px === 0 ? '◆' : px === 1 ? '•' : px === 2 ? '·' : ' ';
} else {
const nx = (col / w - 0.5) * 2;
const ny = ((row - 1) / (h - 2) - 0.5) * 2;
const rot = Math.sin(nx * 4.5 + t * 2.8) * Math.cos(ny * 4.5 - t * 2.2);
line += rot > 0.45 ? '◈' : rot > 0.15 ? '░' : rot < -0.45 ? '╱' : ' ';
}
}
ctx.fillStyle = row % 2 === 0 ? this.theme.accent : this.theme.accentGreen;
ctx.fillText(line, x0, y0 + row * CELL_H);
}
ctx.restore();
}
drawAsciiEntity(ctx, now) {
if (!this.boot.done || this.warp?.mode === 'return') return;
const warpFade = this.warp
? 1 - smoothstep(((now - this.warp.startedAt) / this.warp.durationMs - 0.08) / 0.28)
: 1;
if (warpFade <= 0.02) return;
const ex = this.entity.xSpring.value;
const ey = this.entity.ySpring.value;
const scale = clamp(this.entity.pulseSpring.value, 0.94, 1.16);
const glitching = now < this.entity.glitchUntil;
const frameIndex = Math.floor(now / 240) % ENTITY_FRAMES.length;
const lines = glitching ? ENTITY_GLITCH_FRAME : ENTITY_FRAMES[frameIndex];
const lineH = 13;
const charW = 7.4;
const boxW = lines[0].length * charW;
const boxH = lines.length * lineH;
ctx.save();
ctx.translate(ex, ey);
ctx.scale(scale, scale);
ctx.fillStyle = `rgba(${this.rgb.bg}, ${(0.74 * warpFade).toFixed(2)})`;
ctx.beginPath();
ctx.ellipse(0, 4, boxW * 0.56, boxH * 0.62, 0, 0, Math.PI * 2);
ctx.fill();
ctx.font = '500 12px "JetBrains Mono", monospace';
ctx.textBaseline = 'top';
ctx.textAlign = 'left';
const x0 = -boxW / 2;
const y0 = -boxH / 2;
const split = glitching ? 2.6 : 1.1;
ctx.fillStyle = `rgba(${this.rgb.secondary}, ${(0.56 * warpFade).toFixed(2)})`;
for (let idx = 0; idx < lines.length; idx += 1) {
const jitterX = glitching ? (Math.random() - 0.5) * 5 : 0;
ctx.fillText(lines[idx], x0 - split + jitterX, y0 + idx * lineH);
}
for (let idx = 0; idx < lines.length; idx += 1) {
ctx.fillStyle = idx === 3
? `rgba(${this.rgb.green}, ${(0.96 * warpFade).toFixed(2)})`
: `rgba(${this.rgb.accent}, ${(0.92 * warpFade).toFixed(2)})`;
const jitterX = glitching ? (Math.random() - 0.5) * 3 : 0;
ctx.fillText(lines[idx], x0 + split * 0.6 + jitterX, y0 + idx * lineH);
}
const tag = glitching ? ':: Gh0st-1n-Th3-5h311 [DRIFT] ::' : ':: Gh0st-1n-Th3-5h311 ::';
ctx.font = '500 10px "JetBrains Mono", monospace';
ctx.textAlign = 'center';
ctx.fillStyle = `rgba(${glitching ? this.rgb.secondary : this.rgb.accent}, ${(0.84 * warpFade).toFixed(2)})`;
ctx.fillText(tag, 0, y0 + boxH + 5);
ctx.restore();
}
drawFx(now, dt) {
const ctx = this.fxCtx;
if (!ctx) return;
ctx.clearRect(0, 0, this.width, this.height);
this.updateEntity(now, dt);
this.drawAsciiEntity(ctx, now);
if (this.warp) {
this.drawWarpTunnel(ctx, now, dt);
}
}
drawWarpTunnel(ctx, now, dt) {
const w = this.warp;
const t = clamp((now - w.startedAt) / w.durationMs, 0, 1);
if (t >= 1) {
if (w.mode === 'return') this.finishDarkReturnWarp();
else this.finishEnter();
return;
}
const isReturn = w.mode === 'return';
const accel = isReturn
? 0.5 + 3.6 * ((1 - t) ** 1.6 + 0.35)
: 0.6 + 5.8 * (t ** 2.3);
const fadeEnvelope = isReturn
? smoothstep(t / 0.14) * (1 - smoothstep((t - 0.72) / 0.28))
: smoothstep(t / 0.18);
const shake = isReturn ? 1.8 * (1 - t) : 4 * (t ** 2);
const cx = this.width / 2 + (Math.random() - 0.5) * shake;
const cy = this.height / 2 + (Math.random() - 0.5) * shake;
ctx.save();
const bgAlpha = isReturn
? clamp(1 - smoothstep((t - 0.68) / 0.32), 0, 1)
: clamp(0.18 + t * 0.92, 0, 1);
ctx.fillStyle = `rgba(${w.bgRgb}, ${bgAlpha.toFixed(3)})`;
ctx.fillRect(0, 0, this.width, this.height);
const holeRadius = 16 + w.maxRadius * (0.14 * smoothstep(t / 0.55) + 1.15 * smoothstep((t - 0.72) / 0.28) ** 2);
const halo = ctx.createRadialGradient(cx, cy, holeRadius * 0.2, cx, cy, Math.max(holeRadius * 2.4, w.maxRadius * 0.85));
halo.addColorStop(0, `rgba(${w.accentRgb}, ${((isReturn ? 0.28 : 0.42) * fadeEnvelope).toFixed(3)})`);
halo.addColorStop(0.42, `rgba(${w.secondaryRgb}, ${((isReturn ? 0.18 : 0.22) * fadeEnvelope).toFixed(3)})`);
halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
ctx.fillStyle = halo;
ctx.fillRect(0, 0, this.width, this.height);
for (const ring of w.rings) {
ring.z -= dt * (0.55 + accel * 0.42);
if (ring.z <= 0.02) ring.z += 1;
const depth = 1 / Math.max(0.05, ring.z);
const radius = clamp(depth * 28, 12, w.maxRadius * 1.45);
const alpha = clamp((1 - ring.z) * (isReturn ? 0.78 : 0.75) * fadeEnvelope, 0, 0.88);
ring.rot += dt * (0.45 + t * 1.8) * (ring.sides === 6 ? 1 : -1);
ctx.strokeStyle = ring.color;
ctx.globalAlpha = alpha;
ctx.lineWidth = 1 + (1 - ring.z) * 2.0;
ctx.beginPath();
for (let s = 0; s <= ring.sides; s += 1) {
const a = ring.rot + (s / ring.sides) * Math.PI * 2;
const px = cx + Math.cos(a) * radius;
const py = cy + Math.sin(a) * radius;
if (s === 0) ctx.moveTo(px, py);
else ctx.lineTo(px, py);
}
ctx.stroke();
}
ctx.lineCap = 'round';
for (const star of w.stars) {
star.z -= dt * star.speed * (0.45 + accel * 0.65);
star.angle += star.spin * dt * (0.35 + t * 1.4);
if (star.z <= 0.02) {
star.z = 0.92 + Math.random() * 0.08;
star.angle = Math.random() * Math.PI * 2;
}
const proj = 1 / Math.max(0.03, star.z);
const prevProj = 1 / Math.max(0.03, star.z + dt * star.speed * (1.2 + accel * 1.45));
const r1 = star.radius * proj * 95;
const r0 = star.radius * prevProj * 95;
if (r0 > w.maxRadius * 1.4) continue;
const ca = Math.cos(star.angle);
const sa = Math.sin(star.angle);
ctx.strokeStyle = star.color;
ctx.globalAlpha = clamp((1 - star.z) * (isReturn ? 0.88 : 0.95) * fadeEnvelope, 0, 1);
ctx.lineWidth = star.thickness * (0.7 + (1 - star.z) * 1.7);
ctx.beginPath();
ctx.moveTo(cx + ca * r0, cy + sa * r0);
ctx.lineTo(cx + ca * r1, cy + sa * r1);
ctx.stroke();
}
ctx.globalAlpha = 1;
for (const [lw, color, alpha] of [
[10, `rgb(${w.secondaryRgb})`, isReturn ? 0.14 : 0.16],
[4, `rgb(${w.accentRgb})`, isReturn ? 0.28 : 0.34],
[1.6, isReturn ? '#94a3b8' : '#ffffff', isReturn ? 0.58 : 0.85],
]) {
ctx.lineWidth = lw;
ctx.strokeStyle = color;
ctx.globalAlpha = alpha * fadeEnvelope;
ctx.beginPath();
ctx.arc(cx, cy, holeRadius * 0.45, 0, Math.PI * 2);
ctx.stroke();
}
if (!isReturn && t > 0.78) {
const flash = smoothstep((t - 0.78) / 0.22);
ctx.globalAlpha = flash * 0.9;
ctx.fillStyle = w.bgHex;
ctx.fillRect(0, 0, this.width, this.height);
}
ctx.restore();
}
drawNoise(now) {
if (this.prefersReducedMotion() || !this.noiseCtx || this.noisePatterns.length === 0) return;
const faultActive = now < this.signalFault.until;
this.stage?.classList.toggle('is-signal-fault', faultActive && !this.entering && !this.warp);
if (now - this.lastNoiseDraw < 62) return;
this.lastNoiseDraw = now;
const ctx = this.noiseCtx;
ctx.clearRect(0, 0, this.noiseW, this.noiseH);
const pattern = this.noisePatterns[Math.floor(Math.random() * this.noisePatterns.length)];
const burst = now < this.staticBurstUntil || faultActive || Boolean(this.warp);
ctx.save();
ctx.globalAlpha = burst ? 0.75 : 0.44;
ctx.translate(-Math.floor(Math.random() * 128), -Math.floor(Math.random() * 128));
ctx.fillStyle = pattern;
ctx.fillRect(0, 0, this.noiseW + 128, this.noiseH + 128);
ctx.restore();
const accentRgb = this.warp?.accentRgb ?? this.rgb.accent;
const secondaryRgb = this.warp?.secondaryRgb ?? this.rgb.secondary;
if (faultActive && !this.entering && !this.warp) {
for (const slice of this.signalFault.slices) {
ctx.globalAlpha = 0.28;
ctx.fillStyle = slice.tint === 'accent' ? `rgb(${accentRgb})` : `rgb(${secondaryRgb})`;
ctx.fillRect(0, slice.y, this.noiseW, slice.h);
}
}
const tearChance = burst ? 0.78 : 0.22;
if (Math.random() < tearChance) {
const tearCount = burst ? 3 : 1;
for (let i = 0; i < tearCount; i += 1) {
const ty = Math.floor(Math.random() * this.noiseH);
const th = 1 + Math.floor(Math.random() * (burst ? 3 : 2));
ctx.globalAlpha = burst ? 0.34 : 0.16;
ctx.fillStyle = i % 2 === 0 ? `rgb(${accentRgb})` : `rgb(${secondaryRgb})`;
ctx.fillRect(0, ty, this.noiseW, th);
}
}
ctx.globalAlpha = 1;
}
loop(now) {
if (this.destroyed) return;
const dt = clamp((now - this.lastFrameAt) / 1000, 0.001, 0.05);
this.lastFrameAt = now;
const scrollSettled = stepSpring(this.scrollSpring, dt);
if (!scrollSettled) this.wallDirty = true;
this.pruneExpiredMorphs(now);
this.updateGhost(now);
this.updateStatusBar();
this.drawWall(now);
this.drawFx(now, dt);
this.drawNoise(now);
if (!this.destroyed) {
this.rafId = window.requestAnimationFrame((ts) => this.loop(ts));
}
}
destroy() {
if (this.destroyed) return;
this.destroyed = true;
if (this.rafId) window.cancelAnimationFrame(this.rafId);
window.clearTimeout(this.hackerIdleTimer);
window.clearTimeout(this.hackHudTimer);
window.clearInterval(this.hackHudInterval);
this.stage?.classList.remove('is-signal-fault');
this.morphs.clear();
this.hackerLines = [];
this.noisePatterns = [];
window.removeEventListener('resize', this.boundHandlers.resize);
document.removeEventListener('keydown', this.boundHandlers.keydown);
document.removeEventListener('visibilitychange', this.boundHandlers.visibility);
this.stage?.removeEventListener('pointermove', this.boundHandlers.pointerMove);
this.stage?.removeEventListener('pointerleave', this.boundHandlers.pointerLeave);
this.stage?.removeEventListener('wheel', this.boundHandlers.wheel);
this.stage?.removeEventListener('click', this.boundHandlers.click);
this.stage?.removeEventListener('dblclick', this.boundHandlers.dblClick);
this.themeBtn?.removeEventListener('click', this.boundHandlers.themeClick);
this.pickerCloseBtn?.removeEventListener('click', this.boundHandlers.pickerClose);
this.hackHudCloseBtn?.removeEventListener('click', this.boundHandlers.hackHudClose);
this.enterBtn?.removeEventListener('click', this.boundHandlers.enterClick);
}
}
