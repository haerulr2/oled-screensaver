import type {
  AccentPreset,
  PresetMetadata,
  ScreensaverConfig,
} from '@/types/screensaver';

export const SCREENSAVER_PRESETS: PresetMetadata[] = [
  {
    id: 'clock',
    name: 'Pixel-Shift Clock',
    description:
      'Jam digital minimalis dengan pergeseran piksel otomatis anti burn-in di atas #000000.',
    badge: 'Anti Burn-in',
  },
  {
    id: 'starfield',
    name: 'Deep Starfield',
    description:
      'Perjalanan menembus partikel bintang luar angkasa dengan kedalaman 3D yang tenang.',
    badge: 'True Black',
  },
  {
    id: 'aurora',
    name: 'Aurora Flow',
    description:
      'Gelombang cahaya ambient ber-luminansi rendah yang mengalir lembut di layar OLED.',
    badge: 'Low Glow',
  },
  {
    id: 'matrix',
    name: 'Minimal Matrix',
    description:
      'Hujan karakter digital minimalis yang memudar bersih menuju hitam murni.',
    badge: 'Clean Fade',
  },
];

export const ACCENT_COLORS: AccentPreset[] = [
  { name: 'OLED White', hex: '#E5E5E5' },
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Cyan', hex: '#06B6D4' },
  { name: 'Amber', hex: '#F59E0B' },
  { name: 'Violet', hex: '#8B5CF6' },
  { name: 'Rose', hex: '#F43F5E' },
];

export const DEFAULT_CONFIG: ScreensaverConfig = {
  mode: 'clock',
  accentColor: '#10B981',
  brightness: 0.8,
  clock24h: true,
  showSeconds: true,
  showDate: true,
};
