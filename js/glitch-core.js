const GLITCH_CHARS = '!@#$%^&*<>[]{}|~`\\?/';
export function createGlitchFrame(source, intensity = 0.65, randomFn = Math.random) {
if (typeof source !== 'string' || source.length === 0) return '';
if (intensity <= 0) return source;
let result = '';
for (let i = 0; i < source.length; i++) {
const ch = source[i];
if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
result += ch;
} else if (randomFn() < intensity) {
result += GLITCH_CHARS[Math.floor(randomFn() * GLITCH_CHARS.length)] ?? ch;
} else {
result += ch;
}
}
return result;
}
