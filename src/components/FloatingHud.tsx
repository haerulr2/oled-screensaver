'use client';

import { Minimize2, ShieldAlert, ShieldCheck, SunMedium } from 'lucide-react';
import { SCREENSAVER_PRESETS } from '@/constants/presets';
import type { WakeLockStatus } from '@/hooks/useWakeLock';
import type { ScreensaverConfig, ScreensaverMode } from '@/types/screensaver';
import { normalizeHexColor } from '@/utils/color';

interface FloatingHudProps {
  config: ScreensaverConfig;
  isIdle: boolean;
  wakeLockStatus: WakeLockStatus;
  onSelectMode: (mode: ScreensaverMode) => void;
  onChangeBrightness: (brightness: number) => void;
  onChangeAccentColor: (accentColor: string) => void;
  onExit: () => void;
}

const WAKE_LOCK_LABELS: Record<WakeLockStatus, string> = {
  active: 'Wake Lock Aktif',
  inactive: 'Wake Lock Standby',
  unsupported: 'Wake Lock Tidak Didukung',
  error: 'Wake Lock Terbatas',
};

/**
 * Translucent auto-hiding HUD overlay shown during fullscreen playback on pointer/key activity.
 */
export function FloatingHud({
  config,
  isIdle,
  wakeLockStatus,
  onSelectMode,
  onChangeBrightness,
  onChangeAccentColor,
  onExit,
}: FloatingHudProps) {
  const normalizedHex = normalizeHexColor(config.accentColor) ?? '#10B981';
  return (
    <div
      aria-hidden={isIdle}
      className={`fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 transition-all duration-500 ${
        isIdle
          ? 'opacity-0 translate-y-3 pointer-events-none'
          : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/15 bg-black/80 px-4 py-2.5 backdrop-blur-md shadow-2xl">
        {/* Preset Quick Switcher */}
        <div className="flex items-center gap-1.5" role="group" aria-label="Pilih mode screensaver">
          {SCREENSAVER_PRESETS.map((preset, index) => {
            const active = config.mode === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectMode(preset.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-white/15 text-white border border-white/25'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                style={
                  active ? { borderColor: config.accentColor } : undefined
                }
                title={`Shortcut: ${index + 1}`}
              >
                <span className="mr-1.5 text-[10px] text-neutral-500">
                  {index + 1}
                </span>
                {preset.name}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:block h-5 w-px bg-white/15" />

        {/* Brightness Dimmer */}
        <label className="flex items-center gap-2 text-xs text-neutral-300">
          <SunMedium className="h-3.5 w-3.5 text-neutral-400" />
          <input
            type="range"
            min={0.25}
            max={1}
            step={0.05}
            value={config.brightness}
            onChange={(e) => onChangeBrightness(Number(e.target.value))}
            aria-label="Kecerahan OLED"
            className="w-20 accent-white cursor-pointer"
          />
          <span className="w-8 text-right font-mono text-[11px] text-neutral-400">
            {Math.round(config.brightness * 100)}%
          </span>
        </label>

        {/* Custom Accent Color Picker */}
        <label
          className="relative flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/60 px-2 py-1 text-[11px] text-neutral-300 hover:border-white/30 cursor-pointer"
          title="Warna aksen custom"
        >
          <span
            className="h-3 w-3 rounded-full border border-white/25"
            style={{ backgroundColor: normalizedHex }}
          />
          <span className="hidden sm:inline font-mono text-[10px] text-neutral-400">
            {normalizedHex}
          </span>
          <input
            type="color"
            value={normalizedHex}
            onChange={(e) =>
              onChangeAccentColor(e.target.value.toUpperCase())
            }
            aria-label="Warna aksen custom"
            className="sr-only"
          />
        </label>

        <div className="hidden md:block h-5 w-px bg-white/15" />

        {/* Wake Lock Indicator */}
        <div
          className="hidden md:flex items-center gap-1.5 text-[11px] text-neutral-400"
          title="Status Screen Wake Lock API"
        >
          {wakeLockStatus === 'active' ? (
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <ShieldAlert className="h-3.5 w-3.5 text-neutral-500" />
          )}
          <span>{WAKE_LOCK_LABELS[wakeLockStatus]}</span>
        </div>

        {/* Exit Fullscreen Button */}
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 cursor-pointer"
        >
          <Minimize2 className="h-3.5 w-3.5" />
          <span>Exit</span>
          <kbd className="hidden sm:inline rounded bg-black/60 px-1 py-0.5 text-[10px] font-mono text-neutral-400">
            ESC
          </kbd>
        </button>
      </div>
    </div>
  );
}
