import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('App', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('validates the search query length', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('searchbox', { name: /buscar personaje/i }), 'L');
    await user.click(screen.getByRole('button', { name: /buscar/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('Debes ingresar al menos 2 caracteres.');
  });

  it('shows loading while the request is pending', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((url) => {
      if (String(url).includes('/people/')) {
        return new Promise(() => {});
      }

      return Promise.resolve({
        ok: true,
        json: async () => ({ name: 'Tatooine' })
      });
    });

    render(<App />);

    fireEvent.change(screen.getByRole('searchbox', { name: /buscar personaje/i }), {
      target: { value: 'Luke' }
    });
    fireEvent.click(screen.getByRole('button', { name: /buscar/i }));

    expect(await screen.findByRole('status')).toHaveTextContent('Consultando el archivo galactico');
  });
});