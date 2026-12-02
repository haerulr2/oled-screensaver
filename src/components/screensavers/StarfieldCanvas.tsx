'use client';

import { useCallback, useRef } from 'react';
import { useCanvasAnimation } from '@/hooks/useCanvasAnimation';

interface Star {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  accented: boolean;
}

interface StarfieldCanvasProps {
  accentColor: string;
}

const STAR_COUNT = 220;

function createStar(): Star {
  const z = Math.random() * 1000 + 40;
  return {
    x: (Math.random() - 0.5) * 1600,
    y: (Math.random() - 0.5) * 1000,
    z,
    prevZ: z,
    accented: Math.random() < 0.16,
  };
}

/**
 * 3D starfield projection rendered transparently over pure #000000 OLED black.
 */
export function StarfieldCanvas({ accentColor }: StarfieldCanvasProps) {
  const starsRef = useRef<Star[]>(
    Array.from({ length: STAR_COUNT }, () => createStar())
  );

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
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const focal = Math.min(width, height) * 0.55;
      const speed = (dtMs / 16.67) * 3.2;

      for (const star of starsRef.current) {
        star.prevZ = star.z;
        star.z -= speed;

        if (star.z <= 1) {
          Object.assign(star, createStar(), { z: 1000, prevZ: 1000 });
          continue;
        }

        const sx = (star.x / star.z) * focal + cx;
        const sy = (star.y / star.z) * focal + cy;
        const px = (star.x / star.prevZ) * focal + cx;
        const py = (star.y / star.prevZ) * focal + cy;

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
          Object.assign(star, createStar(), { z: 1000, prevZ: 1000 });
          continue;
        }

        const depthRatio = 1 - star.z / 1000;
        const alpha = Math.min(0.95, 0.15 + depthRatio * 0.85);
        const radius = Math.max(0.6, depthRatio * 2.2);

        ctx.strokeStyle = star.accented ? accentColor : '#E5E5E5';
        ctx.globalAlpha = alpha;
        ctx.lineWidth = radius;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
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
