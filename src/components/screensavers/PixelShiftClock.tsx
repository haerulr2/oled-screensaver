'use client';

import { useEffect, useState } from 'react';

interface PixelShiftClockProps {
  accentColor: string;
  clock24h: boolean;
  showSeconds: boolean;
  showDate: boolean;
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * Minimalist OLED digital clock with continuous smooth Lissajous pixel-shifting
 * to prevent static burn-in on OLED displays.
 */
export function PixelShiftClock({
  accentColor,
  clock24h,
  showSeconds,
  showDate,
}: PixelShiftClockProps) {
  const [now, setNow] = useState<Date | null>(null);
  const [drift, setDrift] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const startMs = performance.now();
    let rafId = 0;

    // Initial tick deferred into RAF so SSR and initial hydration never mismatch.
    rafId = window.requestAnimationFrame(() => {
      setNow(new Date());
    });

    const clockInterval = window.setInterval(() => {
      const current = new Date();
      setNow(current);

      // Slow Lissajous path (~95s horizontal, ~125s vertical) inside safe bounds.
      const t = (performance.now() - startMs) / 1000;
      const x = Math.sin(t * 0.066) * 8.5;
      const y = Math.sin(t * 0.05 + Math.PI / 3) * 14;
      setDrift({ x, y });
    }, 1000);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(clockInterval);
    };
  }, []);

  if (!now) {
    return <div className="w-full h-full bg-black" aria-label="Clock loading" />;
  }

  const rawHours = now.getHours();
  const period = rawHours >= 12 ? 'PM' : 'AM';
  const displayHours = clock24h ? rawHours : rawHours % 12 || 12;
  const hoursStr = padTwo(displayHours);
  const minutesStr = padTwo(now.getMinutes());
  const secondsStr = padTwo(now.getSeconds());

  const dateStr = now.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div
      className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden select-none"
      style={{ containerType: 'size' }}
    >
      <div
        className="flex flex-col items-center justify-center transition-transform duration-1000 ease-linear will-change-transform"
        style={{
          transform: `translate3d(${drift.x.toFixed(2)}cqw, ${drift.y.toFixed(2)}cqh, 0)`,
        }}
      >
        <div className="flex items-baseline gap-[1.8cqw] font-mono tabular-nums tracking-tight leading-none">
          <span
            className="font-semibold"
            style={{
              fontSize: 'clamp(1.75rem, 16cqw, 12.5rem)',
              color: '#EAEAEA',
            }}
          >
            {hoursStr}
          </span>
          <span
            className="font-light animate-pulse"
            style={{
              fontSize: 'clamp(1.5rem, 13cqw, 10rem)',
              color: accentColor,
            }}
          >
            :
          </span>
          <span
            className="font-semibold"
            style={{
              fontSize: 'clamp(1.75rem, 16cqw, 12.5rem)',
              color: '#EAEAEA',
            }}
          >
            {minutesStr}
          </span>
          {showSeconds && (
            <span
              className="font-normal opacity-80"
              style={{
                fontSize: 'clamp(0.85rem, 5.5cqw, 4rem)',
                color: accentColor,
              }}
            >
              {secondsStr}
            </span>
          )}
          {!clock24h && (
            <span
              className="font-sans font-medium uppercase tracking-widest text-neutral-500"
              style={{ fontSize: 'clamp(0.6rem, 2.4cqw, 1.5rem)' }}
            >
              {period}
            </span>
          )}
        </div>

        {showDate && (
          <p
            className="mt-[2.5cqh] font-sans tracking-[0.18em] uppercase text-neutral-500"
            style={{ fontSize: 'clamp(0.55rem, 2.1cqw, 1.25rem)' }}
          >
            {dateStr}
          </p>
        )}
      </div>
    </div>
  );
}
