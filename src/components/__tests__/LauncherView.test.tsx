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

  it('supports custom accent color via color picker and hex input', () => {
    const onUpdateConfig = vi.fn();

    render(
      <LauncherView
        config={DEFAULT_CONFIG}
        onUpdateConfig={onUpdateConfig}
        onPlay={vi.fn()}
      />
    );

    const colorInput = screen.getByLabelText('Pilih warna aksen custom');
    fireEvent.change(colorInput, { target: { value: '#ff5500' } });
    expect(onUpdateConfig).toHaveBeenCalledWith({ accentColor: '#FF5500' });

    const hexInput = screen.getByLabelText('Kode hex warna aksen custom');
    fireEvent.change(hexInput, { target: { value: '#38b' } });
    expect(onUpdateConfig).toHaveBeenCalledWith({ accentColor: '#3388BB' });

    onUpdateConfig.mockClear();
    fireEvent.change(hexInput, { target: { value: '#12' } });
    expect(onUpdateConfig).not.toHaveBeenCalled();
  });
});
