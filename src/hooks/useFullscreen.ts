'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface UseFullscreenOptions {
  onNativeExit?: () => void;
}

/**
 * Manages Browser Fullscreen API transitions and synchronizes native ESC exits.
 */
export function useFullscreen({ onNativeExit }: UseFullscreenOptions = {}) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const wasFullscreenRef = useRef(false);
  const onNativeExitRef = useRef(onNativeExit);

  useEffect(() => {
    onNativeExitRef.current = onNativeExit;
  }, [onNativeExit]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);

      if (wasFullscreenRef.current && !active) {
        onNativeExitRef.current?.();
      }
      wasFullscreenRef.current = active;
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const enterFullscreen = useCallback(async (element: HTMLElement | null) => {
    if (!element || typeof element.requestFullscreen !== 'function') {
      return false;
    }

    try {
      await element.requestFullscreen();
      wasFullscreenRef.current = true;
      setIsFullscreen(true);
      return true;
    } catch {
      return false;
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    if (typeof document === 'undefined' || !document.fullscreenElement) {
      wasFullscreenRef.current = false;
      setIsFullscreen(false);
      return;
    }

    try {
      await document.exitFullscreen();
    } catch {
      // Ignore if document already exited fullscreen
    } finally {
      wasFullscreenRef.current = false;
      setIsFullscreen(false);
    }
  }, []);

  return {
    isFullscreen,
    enterFullscreen,
    exitFullscreen,
  };
}
