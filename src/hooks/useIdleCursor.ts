'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Tracks user pointer/keyboard inactivity so fullscreen HUD and cursor can auto-hide.
 */
export function useIdleCursor(enabled: boolean, timeoutMs = 2500) {
  const [isIdle, setIsIdle] = useState(false);
  const [prevEnabled, setPrevEnabled] = useState(enabled);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (enabled !== prevEnabled) {
    setPrevEnabled(enabled);
    if (isIdle) {
      setIsIdle(false);
    }
  }

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleTimer = useCallback(() => {
    clearTimer();
    timerRef.current = setTimeout(() => {
      setIsIdle(true);
    }, timeoutMs);
  }, [clearTimer, timeoutMs]);

  const resetIdle = useCallback(() => {
    setIsIdle(false);
    if (enabled) {
      scheduleTimer();
    }
  }, [enabled, scheduleTimer]);

  useEffect(() => {
    if (!enabled) {
      clearTimer();
      return;
    }

    scheduleTimer();

    const events: Array<keyof WindowEventMap> = [
      'mousemove',
      'mousedown',
      'touchstart',
      'keydown',
    ];

    const handleActivity = () => {
      setIsIdle(false);
      scheduleTimer();
    };

    for (const eventName of events) {
      window.addEventListener(eventName, handleActivity, { passive: true });
    }

    return () => {
      clearTimer();
      for (const eventName of events) {
        window.removeEventListener(eventName, handleActivity);
      }
    };
  }, [enabled, scheduleTimer, clearTimer]);

  return {
    isIdle: enabled ? isIdle : false,
    resetIdle,
  };
}
