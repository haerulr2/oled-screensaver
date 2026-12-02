'use client';

import { useState } from 'react';
import {
  Clock,
  Maximize2,
  Pipette,
  Play,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Waves,
} from 'lucide-react';
import { ACCENT_COLORS, SCREENSAVER_PRESETS } from '@/constants/presets';
import { ScreensaverStage } from '@/components/ScreensaverStage';
import type { ScreensaverConfig, ScreensaverMode } from '@/types/screensaver';
import { getContrastTextColor, normalizeHexColor } from '@/utils/color';

interface LauncherViewProps {
  config: ScreensaverConfig;
  onUpdateConfig: (patch: Partial<ScreensaverConfig>) => void;
  onPlay: () => void;
}

const PRESET_ICONS: Record<ScreensaverMode, typeof Clock> = {
  clock: Clock,
  starfield: Sparkles,
  aurora: Waves,
  matrix: Terminal,
};

/**
 * Pure-black OLED Launcher UI with live preview, preset selection, customization, and Play CTA.
 */
export function LauncherView({
  config,
  onUpdateConfig,
  onPlay,
}: LauncherViewProps) {
  const [hexDraft, setHexDraft] = useState(config.accentColor.toUpperCase());
  const [prevAccent, setPrevAccent] = useState(config.accentColor);

  if (config.accentColor !== prevAccent) {
    setPrevAccent(config.accentColor);
    setHexDraft(config.accentColor.toUpperCase());
  }

  const isPresetAccent = ACCENT_COLORS.some(
    (swatch) => swatch.hex.toUpperCase() === config.accentColor.toUpperCase()
  );
  const normalizedCurrentHex =
    normalizeHexColor(config.accentColor) ?? '#10B981';

  const handleCustomColorChange = (rawValue: string) => {
    setHexDraft(rawValue.toUpperCase());
    const valid = normalizeHexColor(rawValue);
    if (valid) {
      onUpdateConfig({ accentColor: valid });
    }
  };

  const activePreset =
    SCREENSAVER_PRESETS.find((p) => p.id === config.mode) ??
    SCREENSAVER_PRESETS[0];

  return (
    <main className="min-h-screen w-full bg-black text-neutral-100 flex flex-col">
      <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10 flex flex-col gap-8">
        {/* Header */}
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-neutral-950 px-3 py-1 text-[11px] font-medium tracking-wide text-neutral-400 mb-3">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: config.accentColor }}
              />
              TRUE BLACK #000000 • OLED BURN-IN SAFE
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              OLED Screensaver Studio
            </h1>
            <p className="mt-1 text-sm text-neutral-400">
              Pilih preset visual, sesuaikan kecerahan, lalu klik Play untuk
              masuk ke mode layar penuh bebas gangguan.
            </p>
          </div>

          <button
            type="button"
            onClick={onPlay}
            className="inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold transition-transform active:scale-[0.98] hover:brightness-110 cursor-pointer shrink-0"
            style={{
              backgroundColor: config.accentColor,
              color: getContrastTextColor(config.accentColor),
            }}
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Play Screensaver</span>
          </button>
        </header>

        {/* Live Preview Stage */}
        <section aria-label="Live Preview" className="flex flex-col gap-3">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_0_60px_rgba(255,255,255,0.03)]">
            <ScreensaverStage config={config} />

            {/* Subtle Top-Left Preview Pill */}
            <div className="pointer-events-none absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full border border-white/10 bg-black/70 px-3 py-1 text-[11px] text-neutral-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Preview — {activePreset.name}
            </div>

            {/* Bottom-Right Quick Fullscreen Trigger */}
            <button
              type="button"
              onClick={onPlay}
              aria-label="Play Fullscreen"
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-black/75 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/15 cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Fullscreen</span>
            </button>
          </div>
        </section>

        {/* Preset Selector Grid */}
        <section aria-label="Pilihan Preset" className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Mode Screensaver
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SCREENSAVER_PRESETS.map((preset) => {
              const Icon = PRESET_ICONS[preset.id];
              const isSelected = config.mode === preset.id;

              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onUpdateConfig({ mode: preset.id })}
                  aria-pressed={isSelected}
                  className={`group flex flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-neutral-950/90 border-white/40'
                      : 'bg-black border-white/10 hover:border-white/25 hover:bg-neutral-950/40'
                  }`}
                  style={
                    isSelected
                      ? { borderColor: config.accentColor }
                      : undefined
                  }
                >
                  <div className="flex w-full items-center justify-between gap-2 mb-3">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-black"
                      style={
                        isSelected ? { color: config.accentColor } : undefined
                      }
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-medium text-neutral-400">
                      {preset.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {preset.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                      {preset.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Customization Controls */}
        <section
          aria-label="Kustomisasi OLED"
          className="rounded-2xl border border-white/10 bg-neutral-950/40 p-5 flex flex-col gap-5"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Kustomisasi & Proteksi OLED</span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Accent Color Picker */}
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-medium text-neutral-300">
                Warna Aksen
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {ACCENT_COLORS.map((swatch) => {
                  const selected =
                    config.accentColor.toUpperCase() === swatch.hex.toUpperCase();
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => onUpdateConfig({ accentColor: swatch.hex })}
                      aria-label={`Pilih warna ${swatch.name}`}
                      aria-pressed={selected}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-all cursor-pointer ${
                        selected
                          ? 'border-white bg-white/10 text-white'
                          : 'border-white/10 bg-black text-neutral-400 hover:border-white/30'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}

                {/* Custom Color Picker + Hex Input */}
                <div
                  className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition-all ${
                    !isPresetAccent
                      ? 'border-white bg-white/10 text-white'
                      : 'border-white/10 bg-black text-neutral-300 hover:border-white/30'
                  }`}
                >
                  <label className="relative flex items-center gap-1.5 cursor-pointer">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: normalizedCurrentHex }}
                    />
                    <Pipette className="h-3 w-3 text-neutral-400" />
                    <span>Custom</span>
                    <input
                      type="color"
                      value={normalizedCurrentHex}
                      onChange={(e) => handleCustomColorChange(e.target.value)}
                      aria-label="Pilih warna aksen custom"
                      className="sr-only"
                    />
                  </label>
                  <span className="h-3 w-px bg-white/15" />
                  <input
                    type="text"
                    value={hexDraft}
                    onChange={(e) => handleCustomColorChange(e.target.value)}
                    onBlur={() => setHexDraft(normalizedCurrentHex)}
                    aria-label="Kode hex warna aksen custom"
                    placeholder="#10B981"
                    maxLength={7}
                    spellCheck={false}
                    className="w-[4.75rem] bg-transparent font-mono text-[11px] uppercase text-neutral-200 placeholder:text-neutral-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Brightness Slider */}
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-neutral-300">
                  Kecerahan Output (Dimmer OLED)
                </span>
                <span className="font-mono text-neutral-400">
                  {Math.round(config.brightness * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0.25}
                max={1}
                step={0.05}
                value={config.brightness}
                onChange={(e) =>
                  onUpdateConfig({ brightness: Number(e.target.value) })
                }
                aria-label="Kecerahan Output"
                className="w-full accent-white cursor-pointer"
              />
              <p className="text-[11px] text-neutral-500">
                Menurunkan kecerahan membantu mengurangi keausan piksel OLED saat
                layar menyala dalam durasi lama.
              </p>
            </div>
          </div>

          {/* Clock-specific options */}
          {config.mode === 'clock' && (
            <div className="border-t border-white/10 pt-4 flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs text-neutral-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.clock24h}
                  onChange={(e) =>
                    onUpdateConfig({ clock24h: e.target.checked })
                  }
                  className="rounded border-white/20 bg-black accent-white"
                />
                Format 24 Jam
              </label>

              <label className="inline-flex items-center gap-2 text-xs text-neutral-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.showSeconds}
                  onChange={(e) =>
                    onUpdateConfig({ showSeconds: e.target.checked })
                  }
                  className="rounded border-white/20 bg-black accent-white"
                />
                Tampilkan Detik
              </label>

              <label className="inline-flex items-center gap-2 text-xs text-neutral-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.showDate}
                  onChange={(e) =>
                    onUpdateConfig({ showDate: e.target.checked })
                  }
                  className="rounded border-white/20 bg-black accent-white"
                />
                Tampilkan Tanggal
              </label>
            </div>
          )}
        </section>

        <footer className="text-center text-xs text-neutral-600 pb-2">
          Saat mode Play aktif: tekan <kbd className="font-mono text-neutral-400">1–4</kbd> atau{' '}
          <kbd className="font-mono text-neutral-400">←/→</kbd> untuk ganti preset,{' '}
          <kbd className="font-mono text-neutral-400">ESC</kbd> untuk keluar.
        </footer>
      </div>
    </main>
  );
}
