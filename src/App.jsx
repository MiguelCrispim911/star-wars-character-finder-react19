import { Suspense, useState } from 'react';
import { SearchForm } from './components/SearchForm';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingSpinner } from './components/LoadingSpinner';
import { SearchResults } from './components/SearchResults';
import { fetchCharactersByName } from './api/swapi';

export default function App() {
  const [request, setRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [requestKey, setRequestKey] = useState(0);

  function handleSearch(query) {
    setSearchTerm(query);
    setRequest(fetchCharactersByName(query));
    setRequestKey((currentKey) => currentKey + 1);
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <p className="eyebrow">React 19 Challenge</p>
        <h1>Star Wars Character Finder</h1>
        <p className="hero-copy">
          Busca personajes de Star Wars con Suspense para el estado de carga,
          Error Boundary para fallos y validacion en el formulario.
        </p>

        <SearchForm onSearch={handleSearch} />

        <div className="results-shell" aria-live="polite">
          {!request ? (
            <div className="empty-state">
              <p>Escribe al menos 2 letras para comenzar una busqueda.</p>
            </div>
          ) : (
            <ErrorBoundary
              key={requestKey}
              fallback={
                <div className="error-card" role="alert">
                  <h2>La fuerza no respondio</h2>
                  <p>
                    Ocurrio un error al consultar SWAPI. Intenta nuevamente con
                    otra busqueda.
                  </p>
                </div>
              }
            >
              <Suspense fallback={<LoadingSpinner />}>
                <SearchResults request={request} searchTerm={searchTerm} />
              </Suspense>
            </ErrorBoundary>
          )}
        </div>
      </section>
    </main>
  );
}