'use client';

import { useEffect, useRef } from 'react';

export interface CanvasDrawContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dtMs: number;
  elapsedMs: number;
}

interface UseCanvasAnimationOptions {
  onResize?: (width: number, height: number, ctx: CanvasRenderingContext2D) => void;
  onFrame: (frame: CanvasDrawContext) => void;
}

/**
 * Shared ResizeObserver + DPR-aware requestAnimationFrame loop for OLED canvas screensavers.
 */
export function useCanvasAnimation({
  onResize,
  onFrame,
}: UseCanvasAnimationOptions) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onResizeRef = useRef(onResize);
  const onFrameRef = useRef(onFrame);

  useEffect(() => {
    onResizeRef.current = onResize;
    onFrameRef.current = onFrame;
  }, [onResize, onFrame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      onResizeRef.current?.(width, height, ctx);
    };

    syncSize();

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => syncSize())
        : null;
    observer?.observe(canvas);

    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const tick = (now: number) => {
      const dtMs = Math.min(now - lastTime, 100);
      lastTime = now;
      onFrameRef.current({
        ctx,
        width,
        height,
        dtMs,
        elapsedMs: now - startTime,
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  return canvasRef;
}
