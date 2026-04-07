# Star Wars Character Finder (React 19)

Proyecto realizado para el challenge de React 19.

La aplicacion permite buscar personajes de Star Wars usando SWAPI e integra:

- Formulario con validacion
- Suspense para estado de carga
- Error Boundary para manejo de errores
- Visualizacion de nombre, birth year y homeworld

## Requisitos previos

- Node.js 18+
- npm 9+

## Instalacion

1. Abrir terminal en la raiz del proyecto.
2. Ejecutar:

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

Luego abrir en el navegador la URL que muestra Vite (normalmente `http://localhost:5173`).

## Ejecutar tests

```bash
npm test
```

## Build de produccion

```bash
npm run build
```

## Como validar rapidamente los requerimientos

1. Escribir solo 1 caracter y presionar Buscar.
Resultado esperado: mensaje de validacion (minimo 2 caracteres).

2. Escribir `Luke` y presionar Buscar.
Resultado esperado: aparece estado de carga y luego resultados.

3. Verificar en el resultado:
- Nombre
- Birth year
- Homeworld

4. Desconectar internet (DevTools -> Network -> Offline) y buscar de nuevo.
Resultado esperado: se muestra el fallback del Error Boundary.

5. Volver a conectar internet y hacer otra busqueda (por ejemplo `Leia`).
Resultado esperado: la app permite buscar nuevamente y actualiza resultados.

## Scripts disponibles

- `npm run dev`: inicia servidor de desarrollo
- `npm test`: ejecuta pruebas con Vitest
- `npm run build`: genera build de produccion
- `npm run preview`: previsualiza el build

## Estructura principal

- `src/App.jsx`: composicion principal (SearchForm + ErrorBoundary + Suspense)
- `src/components/SearchForm.jsx`: formulario y validacion
- `src/components/SearchResults.jsx`: lectura de promise con `use()` y render de resultados
- `src/components/ErrorBoundary.jsx`: captura de errores de renderizado
- `src/api/swapi.js`: fetch a SWAPI y resolucion de homeworld
- `src/App.test.jsx`: tests de validacion y loading
- `src/App.behavior.test.jsx`: tests de ErrorBoundary y busqueda repetida
- `src/api/swapi.test.js`: test del mapeo de datos de SWAPI

## Notas

- El proyecto usa React 19 + Vite + Vitest + React Testing Library.
- Si se comparte el proyecto en `.zip` o `.rar`, no incluir `node_modules` ni `dist`.