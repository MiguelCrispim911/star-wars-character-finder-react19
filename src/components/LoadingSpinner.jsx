export function LoadingSpinner() {
  return (
    <div className="loading-card" role="status">
      <div className="spinner" aria-hidden="true" />
      <p>Consultando el archivo galactico...</p>
    </div>
  );
}