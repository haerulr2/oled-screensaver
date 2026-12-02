'use client';

import { useCallback, useRef } from 'react';
import { useCanvasAnimation } from '@/hooks/useCanvasAnimation';

interface MatrixRainCanvasProps {
  accentColor: string;
}

const GLYPHS = '0123456789ABCDEFアイウエオカキクケコサシスセソタチツテト';

/**
 * Minimalist OLED digital rain. Uses destination-out fading on a transparent canvas
 * over CSS #000000 so trails decay cleanly to off-pixels without gray residue.
 */
export function MatrixRainCanvas({ accentColor }: MatrixRainCanvasProps) {
  const dropsRef = useRef<number[]>([]);
  const stepAccumRef = useRef(0);
  const cellSizeRef = useRef(18);

  const onResize = useCallback((width: number, height: number) => {
    const cellSize = width < 480 ? 13 : 18;
    cellSizeRef.current = cellSize;
    const cols = Math.max(1, Math.floor(width / cellSize));
    const maxRows = Math.max(1, Math.floor(height / cellSize));
    dropsRef.current = Array.from({ length: cols }, () =>
      Math.floor(Math.random() * maxRows)
    );
  }, []);

  const onFrame = useCallback(
    ({
      ctx,
      width,
      height,
      dtMs,
    }: {
      ctx: CanvasRenderingContext2D;
      width: number;
      height: number;
      dtMs: number;
    }) => {
      stepAccumRef.current += dtMs;
      if (stepAccumRef.current < 58) return;
      stepAccumRef.current = 0;

      const cellSize = cellSizeRef.current;

      // Fade existing trails toward transparent (0,0,0,0) so OLED subpixels turn off.
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      ctx.font = `${cellSize - 2}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textBaseline = 'top';

      const drops = dropsRef.current;
      for (let col = 0; col < drops.length; col++) {
        const y = drops[col] * cellSize;
        const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = col * cellSize;

        // Subtle bright head glyph, followed by accent-tinted body.
        ctx.fillStyle = Math.random() > 0.85 ? '#E5E5E5' : accentColor;
        ctx.globalAlpha = 0.85;
        ctx.fillText(char, x, y);

        if (y > height && Math.random() > 0.96) {
          drops[col] = 0;
        } else {
          drops[col] += 1;
        }
      }

      ctx.globalAlpha = 1;
    },
    [accentColor]
  );

  const canvasRef = useCanvasAnimation({ onResize, onFrame });

  return (
    <div className="w-full h-full bg-black">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
