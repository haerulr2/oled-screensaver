import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useIdleCursor } from '@/hooks/useIdleCursor';

describe('useIdleCursor', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('transitions to idle after timeout and resets on mousemove', () => {
    const { result } = renderHook(() => useIdleCursor(true, 2500));

    expect(result.current.isIdle).toBe(false);

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(result.current.isIdle).toBe(true);

    act(() => {
      window.dispatchEvent(new Event('mousemove'));
    });
    expect(result.current.isIdle).toBe(false);

    act(() => {
      vi.advanceTimersByTime(2499);
    });
    expect(result.current.isIdle).toBe(false);

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current.isIdle).toBe(true);
  });

  it('stays non-idle when disabled', () => {
    const { result, rerender } = renderHook(
      ({ enabled }) => useIdleCursor(enabled, 1000),
      { initialProps: { enabled: true } }
    );

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.isIdle).toBe(true);

    rerender({ enabled: false });
    expect(result.current.isIdle).toBe(false);
  });
});
