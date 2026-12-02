import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Home from '@/app/page';

describe('Home fullscreen playback flow', () => {
  it('enters playing mode on Play click and exits via Exit button', async () => {
    const requestFullscreenMock = vi.fn().mockResolvedValue(undefined);
    HTMLElement.prototype.requestFullscreen = requestFullscreenMock;

    render(<Home />);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Play Screensaver/i }));
    });

    expect(requestFullscreenMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: /Exit/i })).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Exit/i }));
    });

    expect(
      screen.getByRole('button', { name: /Play Screensaver/i })
    ).toBeInTheDocument();
  });
});
