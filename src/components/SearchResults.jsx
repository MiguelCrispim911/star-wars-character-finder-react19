import { use } from 'react';

export function SearchResults({ request, searchTerm }) {
  const result = use(request);

  if (result.characters.length === 0) {
    return (
      <div className="empty-state">
        <h2>Sin resultados</h2>
        <p>No se encontraron personajes para &quot;{searchTerm}&quot;.</p>
      </div>
    );
  }

  return (
    <section className="results-panel">
      <div className="results-heading">
        <p className="eyebrow">Resultados</p>
        <h2>{result.characters.length} coincidencia(s)</h2>
      </div>

      <ul className="character-grid">
        {result.characters.map((character) => (
          <li className="character-card" key={`${character.name}-${character.birthYear}`}>
            <h3>{character.name}</h3>
            <dl>
              <div>
                <dt>Birth year</dt>
                <dd>{character.birthYear}</dd>
              </div>
              <div>
                <dt>Homeworld</dt>
                <dd>{character.homeworld}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}