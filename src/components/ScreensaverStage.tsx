'use client';

import type { ScreensaverConfig } from '@/types/screensaver';
import { AuroraCanvas } from '@/components/screensavers/AuroraCanvas';
import { MatrixRainCanvas } from '@/components/screensavers/MatrixRainCanvas';
import { PixelShiftClock } from '@/components/screensavers/PixelShiftClock';
import { StarfieldCanvas } from '@/components/screensavers/StarfieldCanvas';

interface ScreensaverStageProps {
  config: ScreensaverConfig;
}

/**
 * Unified pure-black OLED stage used for both Launcher live preview and Fullscreen playback.
 */
export function ScreensaverStage({ config }: ScreensaverStageProps) {
  return (
    <div className="relative w-full h-full bg-black overflow-hidden">
      <div
        className="w-full h-full transition-opacity duration-200"
        style={{ opacity: config.brightness }}
      >
        {config.mode === 'clock' && (
          <PixelShiftClock
            accentColor={config.accentColor}
            clock24h={config.clock24h}
            showSeconds={config.showSeconds}
            showDate={config.showDate}
          />
        )}
        {config.mode === 'starfield' && (
          <StarfieldCanvas accentColor={config.accentColor} />
        )}
        {config.mode === 'aurora' && (
          <AuroraCanvas accentColor={config.accentColor} />
        )}
        {config.mode === 'matrix' && (
          <MatrixRainCanvas accentColor={config.accentColor} />
        )}
      </div>
    </div>
  );
}
