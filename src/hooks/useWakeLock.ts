'use client';

import { useEffect, useRef, useState } from 'react';

export type WakeLockStatus = 'active' | 'inactive' | 'unsupported' | 'error';

/**
 * Keeps the display awake while screensaver playback is active using the Screen Wake Lock API.
 */
export function useWakeLock(enabled: boolean): WakeLockStatus {
  const [lockStatus, setLockStatus] = useState<WakeLockStatus>('inactive');
  const sentinelRef = useRef<WakeLockSentinel | null>(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;

    const releaseCurrent = async () => {
      const current = sentinelRef.current;
      sentinelRef.current = null;
      if (current) {
        try {
          await current.release();
        } catch {
          // Ignore already-released sentinel errors
        }
      }
    };

    const acquireLock = async () => {
      if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) {
        if (!cancelled) {
          setLockStatus('unsupported');
        }
        return;
      }

      try {
        await releaseCurrent();
        const sentinel = await navigator.wakeLock.request('screen');
        if (cancelled) {
          await sentinel.release().catch(() => {});
          return;
        }
        sentinelRef.current = sentinel;
        setLockStatus('active');

        sentinel.addEventListener('release', () => {
          if (sentinelRef.current === sentinel) {
            sentinelRef.current = null;
            if (!cancelled) {
              setLockStatus('inactive');
            }
          }
        });
      } catch {
        if (!cancelled) {
          setLockStatus('error');
        }
      }
    };

    void acquireLock();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !cancelled) {
        void acquireLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      void releaseCurrent();
    };
  }, [enabled]);

  return enabled ? lockStatus : 'inactive';
}
