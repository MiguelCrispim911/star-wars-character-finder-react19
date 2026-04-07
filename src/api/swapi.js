export async function fetchCharactersByName(query) {
  const trimmedQuery = query.trim();

  if (trimmedQuery.length < 2) {
    throw new Error('Search query must contain at least 2 characters.');
  }

  const response = await fetch(
    `https://swapi.dev/api/people/?search=${encodeURIComponent(trimmedQuery)}`
  );

  if (!response.ok) {
    throw new Error('Unable to fetch characters from SWAPI.');
  }

  const payload = await response.json();
  const characters = Array.isArray(payload.results) ? payload.results : [];
  const homeworldEntries = await loadHomeworldEntries(characters);

  return {
    query: trimmedQuery,
    characters: characters.map((character) => ({
      name: character.name,
      birthYear: character.birth_year,
      homeworld: homeworldEntries.get(character.homeworld) ?? 'Unknown world'
    }))
  };
}

async function loadHomeworldEntries(characters) {
  const homeworldUrls = [...new Set(characters.map((character) => character.homeworld).filter(Boolean))];

  const resolvedHomeworlds = await Promise.all(
    homeworldUrls.map(async (url) => {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Unable to fetch homeworld information.');
      }

      const payload = await response.json();

      return [url, payload.name ?? 'Unknown world'];
    })
  );

  return new Map(resolvedHomeworlds);
}