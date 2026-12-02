export type ScreensaverMode = 'clock' | 'starfield' | 'aurora' | 'matrix';

export interface ScreensaverConfig {
  mode: ScreensaverMode;
  accentColor: string;
  brightness: number; // 0.25 to 1.0
  clock24h: boolean;
  showSeconds: boolean;
  showDate: boolean;
}

export interface PresetMetadata {
  id: ScreensaverMode;
  name: string;
  description: string;
  badge: string;
}

export interface AccentPreset {
  name: string;
  hex: string;
}
