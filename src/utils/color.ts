/**
 * Normalizes a 3- or 6-digit hex color string (with or without leading '#')
 * to uppercase '#RRGGBB'. Returns null when invalid.
 */
export function normalizeHexColor(input: string): string | null {
  const trimmed = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(trimmed)) {
    const [r, g, b] = trimmed.split('');
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(trimmed)) {
    return `#${trimmed}`.toUpperCase();
  }
  return null;
}

/**
 * Converts a hex color into an [r, g, b] tuple, falling back to OLED Emerald.
 */
export function hexToRgb(hex: string): [number, number, number] {
  const normalized = normalizeHexColor(hex);
  if (!normalized) return [16, 185, 129];
  const r = Number.parseInt(normalized.slice(1, 3), 16);
  const g = Number.parseInt(normalized.slice(3, 5), 16);
  const b = Number.parseInt(normalized.slice(5, 7), 16);
  return [r, g, b];
}

/**
 * Picks high-contrast foreground text ('#000000' or '#FFFFFF') for a given background hex.
 */
export function getContrastTextColor(hex: string): '#000000' | '#FFFFFF' {
  const [r, g, b] = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? '#000000' : '#FFFFFF';
}
