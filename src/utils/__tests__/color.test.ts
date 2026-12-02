import { describe, expect, it } from 'vitest';
import { getContrastTextColor, hexToRgb, normalizeHexColor } from '@/utils/color';

describe('color utilities', () => {
  it('normalizes 3-digit and 6-digit hex strings', () => {
    expect(normalizeHexColor('#f0a')).toBe('#FF00AA');
    expect(normalizeHexColor('38bdf8')).toBe('#38BDF8');
    expect(normalizeHexColor('#invalid')).toBeNull();
  });

  it('converts hex to RGB with fallback', () => {
    expect(hexToRgb('#FF6600')).toEqual([255, 102, 0]);
    expect(hexToRgb('bad')).toEqual([187, 170, 221]);
    expect(hexToRgb('xyz')).toEqual([16, 185, 129]);
  });

  it('picks readable contrast text color for bright and dark accents', () => {
    expect(getContrastTextColor('#E5E5E5')).toBe('#000000');
    expect(getContrastTextColor('#1E293B')).toBe('#FFFFFF');
  });
});
