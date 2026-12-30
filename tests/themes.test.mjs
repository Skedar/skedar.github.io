import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_THEME_ID, THEMES, getThemeById, hexToRgbString } from '../js/themes.js';

test('provides multiple dataDyne OS themes with valid hex palettes', () => {
    assert.ok(THEMES.length >= 6);
    assert.equal(getThemeById(DEFAULT_THEME_ID).id, 'datadyne');
    for (const theme of THEMES) {
        assert.match(theme.bg, /^#[0-9a-fA-F]{6}$/);
        assert.match(theme.accent, /^#[0-9a-fA-F]{6}$/);
        assert.match(theme.accentSecondary, /^#[0-9a-fA-F]{6}$/);
        assert.ok(Array.isArray(theme.warpColors) && theme.warpColors.length >= 3);
    }
});

test('converts hex colors to RGB strings and falls back safely', () => {
    assert.equal(hexToRgbString('#00f3ff'), '0, 243, 255');
    assert.equal(hexToRgbString('#ff006e'), '255, 0, 110');
    assert.equal(hexToRgbString('invalid'), '0, 243, 255');
    assert.equal(getThemeById('non-existent').id, DEFAULT_THEME_ID);
});
