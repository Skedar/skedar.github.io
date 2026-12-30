import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateCalcExpression, formatCalcNumber } from '../site/js/calc.js';
import { buildMailtoHref, detectSpamContent, generateAntiBotChallenge, RECIPIENT_EMAIL } from '../site/js/mail.js';

test('evaluateCalcExpression handles operator precedence, parentheses, unary signs, percentages, and unicode ops', () => {
    assert.equal(evaluateCalcExpression('2+3*4'), 14);
    assert.equal(evaluateCalcExpression('(2+3)*4'), 20);
    assert.equal(evaluateCalcExpression('12×8+4'), 100);
    assert.equal(evaluateCalcExpression('10÷4'), 2.5);
    assert.equal(evaluateCalcExpression('-5+8'), 3);
    assert.equal(evaluateCalcExpression('50%'), 0.5);
    assert.equal(evaluateCalcExpression('50%*200'), 100);
    assert.equal(evaluateCalcExpression('10%3'), 1);
    assert.equal(evaluateCalcExpression('0.1+0.2'), 0.3);
});

test('evaluateCalcExpression rejects invalid syntax and division by zero', () => {
    assert.throws(() => evaluateCalcExpression('10/0'), /Divisão por zero/);
    assert.throws(() => evaluateCalcExpression('10%0'), /Divisão por zero/);
    assert.throws(() => evaluateCalcExpression('alert(1)'), /Caractere inválido/);
    assert.throws(() => evaluateCalcExpression('(1+2'), /Parêntese/);
    assert.throws(() => evaluateCalcExpression('('.repeat(20) + '1' + ')'.repeat(20)), /aninhada/);
    assert.throws(() => evaluateCalcExpression(''), /vazia/);
});

test('formatCalcNumber formats normal and extreme values safely', () => {
    assert.equal(formatCalcNumber(42), '42');
    assert.equal(formatCalcNumber(1e14), '1.0000e+14');
    assert.equal(formatCalcNumber(Number.NaN), 'ERR');
});

test('buildMailtoHref targets contato@skedar.com.br with encoded subject and body', () => {
    assert.equal(RECIPIENT_EMAIL, 'contato@skedar.com.br');
    const href = buildMailtoHref({
        subject: 'Projeto / Freelance',
        title: 'Novo App Web',
        from: 'dev@example.com',
        message: 'Olá Skedar!\nVamos conversar.',
    });
    assert.ok(href.startsWith('mailto:contato@skedar.com.br?subject='));
    assert.match(href, /Novo%20App%20Web/);
    assert.match(href, /dev%40example\.com/);
    assert.match(href, /Vamos%20conversar\./);
});

test('generateAntiBotChallenge generates verifiable arithmetic challenges', () => {
    const add = generateAntiBotChallenge(() => 0.1);
    assert.match(add.question, /Resolva:\s+\d+\s+\+\s+\d+\s+=\s+\?/);
    assert.equal(typeof add.answer, 'number');

    const sub = generateAntiBotChallenge(() => 0.6);
    assert.match(sub.question, /Resolva:\s+\d+\s+−\s+\d+\s+=\s+\?/);
    assert.ok(sub.answer >= 1);

    const mul = generateAntiBotChallenge(() => 0.9);
    assert.match(mul.question, /Resolva:\s+\d+\s+×\s+\d+\s+=\s+\?/);
    assert.ok(mul.answer >= 4);
});

test('detectSpamContent blocks link-spam and repetitive floods while allowing normal messages', () => {
    assert.equal(detectSpamContent({ title: 'Novo Projeto', message: 'Olá! Veja https://skedar.com.br' }), null);
    assert.match(
        detectSpamContent({ title: 'Promo', message: 'https://a.com https://b.com https://c.com' }) || '',
        /anti-spam/i,
    );
    assert.match(
        detectSpamContent({ title: 'Oi', message: 'aaaaaaaaaaaaaaaaaaaa' }) || '',
        /anti-spam/i,
    );
});
