import { useState } from 'react';

export function SearchForm({ onSearch }) {
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (trimmedQuery.length < 2) {
      setError('Debes ingresar al menos 2 caracteres.');
      return;
    }

    setError('');
    onSearch(trimmedQuery);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit} noValidate>
      <label className="field-label" htmlFor="character-query">
        Buscar personaje
      </label>

      <div className="field-row">
        <input
          id="character-query"
          name="character-query"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            if (error) {
              setError('');
            }
          }}
          placeholder="Ejemplo: luke"
          aria-describedby={error ? 'search-error' : undefined}
        />

        <button type="submit">Buscar</button>
      </div>

      {error ? (
        <p className="validation-message" id="search-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}