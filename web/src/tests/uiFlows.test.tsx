import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { clearAllLocalData } from '../services/storage';

describe('LUME PWA UI Flows & Mandatory UX Rules', () => {
  beforeEach(async () => {
    await clearAllLocalData();
    document.documentElement.classList.remove('dark');
  });

  it('opens Search on Products tab by default without auto-focusing the input (Req 6.3)', async () => {
    render(<App />);
    fireEvent.click(screen.getByTestId('nav-search'));

    const productsTab = await screen.findByTestId('search-tab-products');
    const searchInput = screen.getByTestId('product-search-input');

    expect(productsTab).toHaveAttribute('aria-selected', 'true');
    expect(document.activeElement).not.toBe(searchInput);
  });

  it('activates camera via getUserMedia on click and handles permission denial gracefully (Req 6.2)', async () => {
    const getUserMediaMock = vi
      .fn()
      .mockRejectedValue(Object.assign(new Error('Permission denied'), { name: 'NotAllowedError' }));

    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: { getUserMedia: getUserMediaMock }
    });

    render(<App />);
    fireEvent.click(screen.getByTestId('nav-scan'));

    const activateBtn = await screen.findByTestId('activate-camera-btn');
    fireEvent.click(activateBtn);

    await waitFor(() => {
      expect(getUserMediaMock).toHaveBeenCalledTimes(1);
    });
    expect(await screen.findByText(/Permissão de câmara recusada/i)).toBeInTheDocument();
  });

  it('switches language PT-PT/EN and Dark/Light themes properly (Req 6.11 & 7)', async () => {
    render(<App />);
    fireEvent.click(screen.getByTestId('nav-settings'));

    fireEvent.click(await screen.findByTestId('theme-btn-dark'));
    await waitFor(() => {
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    fireEvent.click(screen.getByTestId('lang-btn-en'));
    expect(await screen.findByRole('heading', { name: 'Settings' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });

  it('opens offline illustrative product sheet with clickable ingredients leading to scientific detail', async () => {
    render(<App />);
    fireEvent.click(await screen.findByText(/Bebida de Amêndoa/i));

    expect(await screen.findByText(/Informação nutricional/i)).toBeInTheDocument();
    const lecithinBtn = await screen.findByRole('button', { name: /lecitina de girassol/i });
    fireEvent.click(lecithinBtn);

    expect(await screen.findByText(/EFSA Journal 2017/i)).toBeInTheDocument();
  });
});
