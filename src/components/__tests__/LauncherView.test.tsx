import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LauncherView } from '@/components/LauncherView';
import { DEFAULT_CONFIG } from '@/constants/presets';

describe('LauncherView', () => {
  it('renders all 4 OLED presets and handles mode selection and Play click', () => {
    const onUpdateConfig = vi.fn();
    const onPlay = vi.fn();

    render(
      <LauncherView
        config={DEFAULT_CONFIG}
        onUpdateConfig={onUpdateConfig}
        onPlay={onPlay}
      />
    );

    expect(screen.getByText('Pixel-Shift Clock')).toBeInTheDocument();
    expect(screen.getByText('Deep Starfield')).toBeInTheDocument();
    expect(screen.getByText('Aurora Flow')).toBeInTheDocument();
    expect(screen.getByText('Minimal Matrix')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Deep Starfield'));
    expect(onUpdateConfig).toHaveBeenCalledWith({ mode: 'starfield' });

    fireEvent.click(screen.getByRole('button', { name: /Play Screensaver/i }));
    expect(onPlay).toHaveBeenCalledTimes(1);
  });
});
