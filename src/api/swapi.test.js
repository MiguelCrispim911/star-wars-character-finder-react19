import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchCharactersByName } from './swapi';

describe('fetchCharactersByName', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('maps the SWAPI response including the homeworld name', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((url) => {
      if (String(url).includes('/people/')) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: [
              {
                name: 'Luke Skywalker',
                birth_year: '19BBY',
                homeworld: 'https://swapi.dev/api/planets/1/'
              }
            ]
          })
        });
      }

      return Promise.resolve({
        ok: true,
        json: async () => ({ name: 'Tatooine' })
      });
    });

    await expect(fetchCharactersByName('Luke')).resolves.toEqual({
      query: 'Luke',
      characters: [
        {
          name: 'Luke Skywalker',
          birthYear: '19BBY',
          homeworld: 'Tatooine'
        }
      ]
    });
  });
});