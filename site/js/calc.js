const TOKEN_RE = /\s*([0-9]+(?:\.[0-9]+)?|\.[0-9]+|[+\-*/()%])\s*/y;
export function evaluateCalcExpression(raw) {
if (typeof raw !== 'string') throw new Error('Expressão inválida');
const normalized = raw
.replace(/×/g, '*')
.replace(/÷/g, '/')
.replace(/,/g, '.')
.trim();
if (!normalized || normalized.length > 120) {
throw new Error('Expressão vazia ou muito longa');
}
const tokens = [];
let pos = 0;
while (pos < normalized.length) {
TOKEN_RE.lastIndex = pos;
const match = TOKEN_RE.exec(normalized);
if (!match) throw new Error('Caractere inválido');
tokens.push(match[1]);
pos = TOKEN_RE.lastIndex;
}
let idx = 0;
let depth = 0;
const MAX_DEPTH = 16;
const peek = () => tokens[idx];
const consume = () => tokens[idx++];
function parseExpr() {
let left = parseTerm();
while (peek() === '+' || peek() === '-') {
const op = consume();
const right = parseTerm();
left = op === '+' ? left + right : left - right;
}
return left;
}
function parseTerm() {
let left = parseFactor();
while (peek() === '*' || peek() === '/' || peek() === '%') {
const op = consume();
const right = parseFactor();
if (op === '*') left *= right;
else if (op === '/') {
if (right === 0) throw new Error('Divisão por zero');
left /= right;
} else {
if (right === 0) throw new Error('Divisão por zero');
left %= right;
}
}
return left;
}
function parseFactor() {
if (depth >= MAX_DEPTH) throw new Error('Expressão muito aninhada');
if (peek() === '+') {
consume();
depth += 1;
const v = parseFactor();
depth -= 1;
return v;
}
if (peek() === '-') {
consume();
depth += 1;
const v = -parseFactor();
depth -= 1;
return v;
}
if (peek() === '(') {
consume();
depth += 1;
const val = parseExpr();
depth -= 1;
if (consume() !== ')') throw new Error('Parêntese não fechado');
return val;
}
const tok = consume();
if (tok === undefined || Number.isNaN(Number(tok))) {
throw new Error('Número esperado');
}
let num = Number(tok);
if (peek() === '%' && (tokens[idx + 1] === undefined || !/^[0-9.(]/.test(tokens[idx + 1]))) {
consume();
num /= 100;
}
return num;
}
const result = parseExpr();
if (idx !== tokens.length || !Number.isFinite(result)) {
throw new Error('Expressão inválida');
}
return Math.round(result * 1e10) / 1e10;
}
export function formatCalcNumber(num) {
if (!Number.isFinite(num)) return 'ERR';
if (Math.abs(num) >= 1e12 || (Math.abs(num) > 0 && Math.abs(num) < 1e-7)) {
return num.toExponential(4);
}
return String(num);
}
export class CalculatorApp {
constructor({ windowEl, isFocused }) {
this.windowEl = windowEl;
this.isFocused = typeof isFocused === 'function' ? isFocused : () => false;
this.exprEl = document.getElementById('calc-expr');
this.resultEl = document.getElementById('calc-result');
this.historyEl = document.getElementById('calc-history');
this.expression = '';
this.lastResult = '0';
this.justEvaluated = false;
this.history = [];
this.boundKeydown = (e) => this.handleKeydown(e);
if (this.windowEl && this.exprEl && this.resultEl) {
this.init();
}
}
init() {
this.windowEl.querySelectorAll('[data-calc-key]').forEach((btn) => {
btn.addEventListener('click', () => {
const key = btn.getAttribute('data-calc-key');
if (key) this.press(key);
});
});
document.addEventListener('keydown', this.boundKeydown);
this.render();
}
handleKeydown(event) {
if (!this.isFocused()) return;
const target = event.target;
if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) {
return;
}
const key = event.key;
if (/^[0-9.()+\-*/%]$/.test(key)) {
event.preventDefault();
this.press(key === '*' ? '×' : key === '/' ? '÷' : key);
} else if (key === 'Enter' || key === '=') {
event.preventDefault();
this.press('=');
} else if (key === 'Backspace') {
event.preventDefault();
this.press('DEL');
} else if (key === 'Escape' || key.toLowerCase() === 'c') {
event.preventDefault();
this.press('AC');
}
}
press(key) {
if (key === 'AC') {
this.expression = '';
this.lastResult = '0';
this.justEvaluated = false;
this.render();
return;
}
if (key === 'DEL') {
if (this.justEvaluated) {
this.expression = '';
this.justEvaluated = false;
} else {
this.expression = this.expression.slice(0, -1);
}
this.updateLivePreview();
this.render();
return;
}
if (key === 'SIGN') {
if (!this.expression && this.lastResult !== '0' && this.lastResult !== 'ERR') {
this.expression = this.lastResult.startsWith('-') ? this.lastResult.slice(1) : `-${this.lastResult}`;
} else if (this.expression.startsWith('-')) {
this.expression = this.expression.slice(1);
} else if (this.expression) {
this.expression = `-(${this.expression})`;
}
this.justEvaluated = false;
this.updateLivePreview();
this.render();
return;
}
if (key === '=') {
if (!this.expression) return;
try {
const value = evaluateCalcExpression(this.expression);
const formatted = formatCalcNumber(value);
this.pushHistory(this.expression, formatted);
this.lastResult = formatted;
this.expression = formatted;
this.justEvaluated = true;
} catch {
this.lastResult = 'ERR';
this.justEvaluated = true;
}
this.render();
return;
}
const isOperator = ['+', '-', '×', '÷', '%'].includes(key);
if (this.justEvaluated) {
if (isOperator && this.lastResult !== 'ERR') {
this.expression = `${this.lastResult}${key}`;
} else {
this.expression = key;
}
this.justEvaluated = false;
} else {
if (this.expression.length >= 64) return;
this.expression += key;
}
this.updateLivePreview();
this.render();
}
updateLivePreview() {
if (!this.expression) {
this.lastResult = '0';
return;
}
try {
const val = evaluateCalcExpression(this.expression);
this.lastResult = formatCalcNumber(val);
} catch {
}
}
pushHistory(expr, result) {
this.history.unshift({ expr, result });
if (this.history.length > 24) this.history.pop();
if (!this.historyEl) return;
this.historyEl.replaceChildren();
for (const item of this.history) {
const row = document.createElement('button');
row.type = 'button';
row.className = 'calc-hist-item';
row.textContent = `${item.expr} = ${item.result}`;
row.addEventListener('click', () => {
this.expression = item.result;
this.lastResult = item.result;
this.justEvaluated = false;
this.render();
});
this.historyEl.appendChild(row);
}
this.historyEl.scrollTop = 0;
}
render() {
if (this.exprEl) {
this.exprEl.textContent = this.expression || '0';
this.exprEl.scrollLeft = this.exprEl.scrollWidth;
}
if (this.resultEl) {
this.resultEl.textContent = this.lastResult;
this.resultEl.scrollLeft = this.resultEl.scrollWidth;
}
}
destroy() {
document.removeEventListener('keydown', this.boundKeydown);
}
}
