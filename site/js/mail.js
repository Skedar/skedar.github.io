export const RECIPIENT_EMAIL = 'contato@skedar.com.br';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;
const COOLDOWN_MS = 60_000;
const MIN_HUMAN_FILL_MS = 3_000;
const LAST_SENT_KEY = 'skedar-mail-last-sent';
export function buildMailtoHref({ subject, title, from, message }) {
const fullSubject = `[Skedar HUB · ${subject}] ${title}`;
const fullBody = `De: ${from}\nAssunto: ${subject}\n\n${message}`;
return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;
}
export function generateAntiBotChallenge(rng = Math.random) {
const pick = rng();
if (pick < 0.45) {
const a = Math.floor(rng() * 11) + 3;
const b = Math.floor(rng() * 9) + 2;
return { question: `Resolva: ${a} + ${b} = ?`, answer: a + b };
}
if (pick < 0.8) {
const a = Math.floor(rng() * 10) + 8;
const b = Math.floor(rng() * 7) + 1;
return { question: `Resolva: ${a} − ${b} = ?`, answer: a - b };
}
const a = Math.floor(rng() * 5) + 2;
const b = Math.floor(rng() * 5) + 2;
return { question: `Resolva: ${a} × ${b} = ?`, answer: a * b };
}
export function detectSpamContent({ title, message }) {
const combined = `${title} ${message}`;
const urlMatches = combined.match(/https?:\/\/|www\./gi) || [];
if (urlMatches.length > 2) {
return 'Muitos links detectados na mensagem (limite anti-spam: até 2 URLs).';
}
if (/(.)\1{14,}/.test(combined)) {
return 'Padrão repetitivo bloqueado pelo filtro anti-spam.';
}
if (/\b(viagra|cialis|casino|crypto\s*airdrop|seo\s*backlinks)\b/i.test(combined)) {
return 'Conteúdo bloqueado pelo filtro anti-spam.';
}
return null;
}
export class MailApp {
constructor() {
this.form = document.getElementById('mail-form');
this.fromInput = document.getElementById('mail-from');
this.subjectSelect = document.getElementById('mail-subject');
this.titleInput = document.getElementById('mail-title');
this.bodyInput = document.getElementById('mail-body');
this.honeypotInput = document.getElementById('mail-honey');
this.websiteTrapInput = document.getElementById('mail-website');
this.captchaQEl = document.getElementById('mail-captcha-q');
this.captchaInput = document.getElementById('mail-captcha-input');
this.captchaRefreshBtn = document.getElementById('mail-captcha-refresh');
this.submitBtn = document.getElementById('mail-submit');
this.statusEl = document.getElementById('mail-status');
this.fallbackLink = document.getElementById('mail-fallback');
this.sending = false;
this.activeController = null;
this.openedAt = Date.now();
this.challenge = generateAntiBotChallenge();
if (this.form) {
this.renderChallenge();
this.form.addEventListener('submit', (e) => this.handleSubmit(e));
this.captchaRefreshBtn?.addEventListener('click', () => this.refreshChallenge());
}
}
onOpen() {
this.openedAt = Date.now();
this.refreshChallenge();
}
refreshChallenge() {
this.challenge = generateAntiBotChallenge();
if (this.captchaInput instanceof HTMLInputElement) {
this.captchaInput.value = '';
}
this.renderChallenge();
}
renderChallenge() {
if (this.captchaQEl) {
this.captchaQEl.textContent = this.challenge.question;
}
}
getRemainingCooldownSeconds() {
try {
const raw = window.localStorage.getItem(LAST_SENT_KEY);
const last = Number(raw);
if (!Number.isFinite(last) || last <= 0) return 0;
const remaining = COOLDOWN_MS - (Date.now() - last);
return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
} catch {
return 0;
}
}
markSentTimestamp() {
try {
window.localStorage.setItem(LAST_SENT_KEY, String(Date.now()));
} catch {
}
}
setStatus(text, tone = 'info') {
if (!this.statusEl) return;
this.statusEl.textContent = text;
this.statusEl.dataset.tone = tone;
this.statusEl.hidden = !text;
}
async handleSubmit(event) {
event.preventDefault();
if (this.sending) return;
const honeyFilled = this.honeypotInput instanceof HTMLInputElement && this.honeypotInput.value.trim() !== '';
const trapFilled = this.websiteTrapInput instanceof HTMLInputElement && this.websiteTrapInput.value.trim() !== '';
if (honeyFilled || trapFilled) {
this.setStatus('Envio bloqueado pela proteção anti-bot.', 'warn');
return;
}
const from = this.fromInput instanceof HTMLInputElement ? this.fromInput.value.trim() : '';
const subject = this.subjectSelect instanceof HTMLSelectElement ? this.subjectSelect.value : 'Contato';
const title = this.titleInput instanceof HTMLInputElement ? this.titleInput.value.trim() : '';
const message = this.bodyInput instanceof HTMLTextAreaElement ? this.bodyInput.value.trim() : '';
if (!from || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) {
this.setStatus('Informe um endereço de e-mail válido para resposta.', 'error');
this.fromInput?.focus();
return;
}
if (!title || !message) {
this.setStatus('Preencha o título e a mensagem antes de enviar.', 'error');
return;
}
const userAnswerRaw = this.captchaInput instanceof HTMLInputElement ? this.captchaInput.value.trim() : '';
const userAnswer = Number.parseInt(userAnswerRaw, 10);
if (!userAnswerRaw || Number.isNaN(userAnswer) || userAnswer !== this.challenge.answer) {
this.setStatus('Verificação anti-bot incorreta. Resolva o novo desafio abaixo.', 'error');
this.refreshChallenge();
this.captchaInput?.focus();
return;
}
if (Date.now() - this.openedAt < MIN_HUMAN_FILL_MS) {
this.setStatus('Envio muito rápido detectado. Aguarde 3 segundos e clique novamente.', 'warn');
return;
}
const cooldownSec = this.getRemainingCooldownSeconds();
if (cooldownSec > 0) {
this.setStatus(`Proteção anti-spam ativa: aguarde ${cooldownSec}s antes de enviar outro e-mail.`, 'warn');
return;
}
const spamReason = detectSpamContent({ title, message });
if (spamReason) {
this.setStatus(spamReason, 'error');
return;
}
if (this.fallbackLink) {
this.fallbackLink.href = buildMailtoHref({ subject, title, from, message });
this.fallbackLink.hidden = true;
}
this.sending = true;
if (this.submitBtn instanceof HTMLButtonElement) {
this.submitBtn.disabled = true;
this.submitBtn.textContent = 'TRANSMITINDO...';
}
this.setStatus(`Estabelecendo link SMTP -> ${RECIPIENT_EMAIL}...`, 'info');
this.activeController?.abort();
const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
this.activeController = controller;
const timeoutId = controller ? window.setTimeout(() => controller.abort(), 12000) : 0;
try {
const response = await fetch(FORMSUBMIT_ENDPOINT, {
method: 'POST',
headers: {
'Content-Type': 'application/json',
Accept: 'application/json',
},
body: JSON.stringify({
email: from,
_replyto: from,
_honey: '',
assunto: subject,
titulo: title,
mensagem: message,
_subject: `[Skedar HUB · ${subject}] ${title}`,
_template: 'table',
_captcha: 'false',
}),
signal: controller?.signal,
});
const payload = await response.json().catch(() => null);
if (!response.ok || (payload && payload.success === 'false')) {
throw new Error(payload?.message || `HTTP ${response.status}`);
}
this.markSentTimestamp();
this.setStatus(`[OK] Mensagem transmitida para ${RECIPIENT_EMAIL}. Obrigado pelo contato!`, 'success');
this.form.reset();
this.openedAt = Date.now();
this.refreshChallenge();
} catch {
this.setStatus(
`Envio direto indisponível nesta rede. Use o botão abaixo para enviar via seu cliente de e-mail para ${RECIPIENT_EMAIL}.`,
'warn',
);
if (this.fallbackLink) this.fallbackLink.hidden = false;
} finally {
if (timeoutId) window.clearTimeout(timeoutId);
this.activeController = null;
this.sending = false;
if (this.submitBtn instanceof HTMLButtonElement) {
this.submitBtn.disabled = false;
this.submitBtn.textContent = '▶ ENVIAR E-MAIL';
}
}
}
destroy() {
this.activeController?.abort();
this.activeController = null;
}
}
