'use client';

import { useCallback } from 'react';
import { useCanvasAnimation } from '@/hooks/useCanvasAnimation';

interface AuroraCanvasProps {
  accentColor: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [16, 185, 129];
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return [16, 185, 129];
  return [r, g, b];
}

/**
 * Low-luminance sinusoidal aurora ribbons over pure #000000 OLED black.
 */
export function AuroraCanvas({ accentColor }: AuroraCanvasProps) {
  const onFrame = useCallback(
    ({
      ctx,
      width,
      height,
      elapsedMs,
    }: {
      ctx: CanvasRenderingContext2D;
      width: number;
      height: number;
      elapsedMs: number;
    }) => {
      ctx.clearRect(0, 0, width, height);

      const t = elapsedMs * 0.00045;
      const [r, g, b] = hexToRgb(accentColor);

      const ribbons = [
        { baseY: 0.42, amp: 0.09, freq: 1.8, phase: 0, alpha: 0.2, shift: [r, g, b] },
        {
          baseY: 0.5,
          amp: 0.11,
          freq: 1.35,
          phase: 1.7,
          alpha: 0.16,
          shift: [Math.round(r * 0.65), Math.min(255, g + 35), Math.min(255, b + 50)],
        },
        {
          baseY: 0.58,
          amp: 0.08,
          freq: 2.2,
          phase: 3.1,
          alpha: 0.14,
          shift: [Math.min(255, r + 40), Math.round(g * 0.7), Math.min(255, b + 25)],
        },
      ];

      ctx.globalCompositeOperation = 'lighter';

      for (const ribbon of ribbons) {
        const centerY = height * ribbon.baseY;
        const amp = height * ribbon.amp;
        const bandHeight = height * 0.34;
        const [cr, cg, cb] = ribbon.shift;

        const gradient = ctx.createLinearGradient(
          0,
          centerY - bandHeight,
          0,
          centerY + bandHeight
        );
        gradient.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        gradient.addColorStop(0.45, `rgba(${cr}, ${cg}, ${cb}, ${ribbon.alpha})`);
        gradient.addColorStop(0.55, `rgba(${cr}, ${cg}, ${cb}, ${ribbon.alpha * 0.8})`);
        gradient.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();

        const step = Math.max(12, Math.floor(width / 48));
        ctx.moveTo(0, centerY - bandHeight);

        for (let x = 0; x <= width + step; x += step) {
          const nx = x / width;
          const wave =
            Math.sin(nx * Math.PI * ribbon.freq + t + ribbon.phase) * amp +
            Math.cos(nx * Math.PI * (ribbon.freq * 0.6) - t * 0.7) * (amp * 0.45);
          ctx.lineTo(x, centerY + wave - bandHeight * 0.45);
        }

        for (let x = width + step; x >= 0; x -= step) {
          const nx = x / width;
          const wave =
            Math.sin(nx * Math.PI * ribbon.freq + t + ribbon.phase) * amp +
            Math.cos(nx * Math.PI * (ribbon.freq * 0.6) - t * 0.7) * (amp * 0.45);
          ctx.lineTo(x, centerY + wave + bandHeight * 0.55);
        }

        ctx.closePath();
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
    },
    [accentColor]
  );

  const canvasRef = useCanvasAnimation({ onFrame });

  return (
    <div className="w-full h-full bg-black">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
