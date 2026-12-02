'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { FloatingHud } from '@/components/FloatingHud';
import { LauncherView } from '@/components/LauncherView';
import { ScreensaverStage } from '@/components/ScreensaverStage';
import { DEFAULT_CONFIG, SCREENSAVER_PRESETS } from '@/constants/presets';
import { useFullscreen } from '@/hooks/useFullscreen';
import { useIdleCursor } from '@/hooks/useIdleCursor';
import { useWakeLock } from '@/hooks/useWakeLock';
import type { ScreensaverConfig, ScreensaverMode } from '@/types/screensaver';

const STORAGE_KEY = 'oled-screensaver-config';

export default function Home() {
  const [config, setConfig] = useState<ScreensaverConfig>(DEFAULT_CONFIG);
  const [isPlaying, setIsPlaying] = useState(false);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  // Load saved preferences asynchronously on mount to avoid SSR hydration mismatch.
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as Partial<ScreensaverConfig>;
        setConfig((prev) => ({ ...prev, ...parsed }));
      } catch {
        // Ignore malformed localStorage data
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const updateConfig = useCallback((patch: Partial<ScreensaverConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota / privacy mode errors
      }
      return next;
    });
  }, []);

  const handleNativeFullscreenExit = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const { enterFullscreen, exitFullscreen } = useFullscreen({
    onNativeExit: handleNativeFullscreenExit,
  });

  const wakeLockStatus = useWakeLock(isPlaying);
  const { isIdle } = useIdleCursor(isPlaying, 2500);

  const handlePlay = useCallback(() => {
    setIsPlaying(true);
    // Invoke requestFullscreen directly from the user click gesture.
    void enterFullscreen(stageContainerRef.current);
  }, [enterFullscreen]);

  const handleExit = useCallback(() => {
    setIsPlaying(false);
    void exitFullscreen();
  }, [exitFullscreen]);

  // Keyboard shortcuts during fullscreen playback (1-4, Left/Right arrows, Escape).
  useEffect(() => {
    if (!isPlaying) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleExit();
        return;
      }

      const num = Number.parseInt(event.key, 10);
      if (num >= 1 && num <= SCREENSAVER_PRESETS.length) {
        updateConfig({ mode: SCREENSAVER_PRESETS[num - 1].id });
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const currentIndex = SCREENSAVER_PRESETS.findIndex(
          (p) => p.id === config.mode
        );
        const delta = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex =
          (currentIndex + delta + SCREENSAVER_PRESETS.length) %
          SCREENSAVER_PRESETS.length;
        updateConfig({ mode: SCREENSAVER_PRESETS[nextIndex].id });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, config.mode, handleExit, updateConfig]);

  return (
    <div
      ref={stageContainerRef}
      className={`min-h-screen w-full bg-black ${
        isPlaying ? 'fixed inset-0 z-50 h-screen w-screen overflow-hidden' : ''
      } ${isPlaying && isIdle ? 'cursor-hidden' : ''}`}
    >
      {isPlaying ? (
        <>
          <ScreensaverStage config={config} />
          <FloatingHud
            config={config}
            isIdle={isIdle}
            wakeLockStatus={wakeLockStatus}
            onSelectMode={(mode: ScreensaverMode) => updateConfig({ mode })}
            onChangeBrightness={(brightness: number) =>
              updateConfig({ brightness })
            }
            onChangeAccentColor={(accentColor: string) =>
              updateConfig({ accentColor })
            }
            onExit={handleExit}
          />
        </>
      ) : (
        <LauncherView
          config={config}
          onUpdateConfig={updateConfig}
          onPlay={handlePlay}
        />
      )}
    </div>
  );
}
