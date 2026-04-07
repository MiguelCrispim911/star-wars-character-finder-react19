import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

const fetchCharactersByNameMock = vi.fn();

vi.mock('./api/swapi', () => ({
  fetchCharactersByName: (...args) => fetchCharactersByNameMock(...args)
}));

vi.mock('./components/SearchResults', () => ({
  SearchResults: ({ request, searchTerm }) => {
    if (request === 'THROW') {
      throw new Error('Synthetic rendering error');
    }

    return <p>Rendered result for {searchTerm}</p>;
  }
}));

import App from './App';

describe('App behavior', () => {
  afterEach(() => {
    cleanup();
    fetchCharactersByNameMock.mockReset();
    vi.restoreAllMocks();
  });

  it('shows ErrorBoundary fallback when results rendering fails', async () => {
    const user = userEvent.setup();
    fetchCharactersByNameMock.mockReturnValue('THROW');

    render(<App />);

    await user.type(screen.getByRole('searchbox', { name: /buscar personaje/i }), 'Luke');
    await user.click(screen.getByRole('button', { name: /buscar/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('La fuerza no respondio');
    expect(fetchCharactersByNameMock).toHaveBeenCalledWith('Luke');
  });

  it('allows searching again and replaces the previous results', async () => {
    const user = userEvent.setup();
    fetchCharactersByNameMock.mockReturnValue({});

    render(<App />);

    const input = screen.getByRole('searchbox', { name: /buscar personaje/i });
    const submitButton = screen.getByRole('button', { name: /buscar/i });

    await user.type(input, 'Luke');
    await user.click(submitButton);

    expect(await screen.findByText('Rendered result for Luke')).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, 'Leia');
    await user.click(submitButton);

    expect(await screen.findByText('Rendered result for Leia')).toBeInTheDocument();
    expect(screen.queryByText('Rendered result for Luke')).not.toBeInTheDocument();
    expect(fetchCharactersByNameMock).toHaveBeenNthCalledWith(1, 'Luke');
    expect(fetchCharactersByNameMock).toHaveBeenNthCalledWith(2, 'Leia');
  });
});