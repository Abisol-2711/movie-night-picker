# Movie Night Picker

Movie Night Picker es una web para descubrir peliculas segun genero, estado de animo y region de disponibilidad. La app consume la API de TMDB para recomendar peliculas, mostrar posters, sinopsis, rating, reparto principal, plataformas donde verla y trailer embebido sin sacar al usuario de la experiencia.

![Movie Night Picker home](./public/screenshots/home.png)

## Caracteristicas

- Recomendaciones por genero, estado de animo y region.
- Integracion con TMDB Discover, Watch Providers, Videos y Credits.
- Grilla visual centrada en posters y rating.
- Vista de detalle interna con sinopsis, reparto, plataformas y trailer.
- Infinite scroll por bloques de 8 peliculas.
- Scroll automatico a resultados despues de buscar.
- Scroll reset al abrir una pelicula para empezar el detalle desde arriba.
- UI responsive construida con Tailwind CSS.
- Tests unitarios y de componentes con Vitest + Testing Library.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- lucide-react
- Vitest
- Testing Library
- jsdom

## Estructura

```txt
src/
  components/        Componentes de UI reutilizables
  data/              Datos estaticos de filtros
  services/          Integraciones externas, como TMDB
  test/              Setup y factories de testing
  types/             Tipos compartidos de dominio
  utils/             Funciones puras reutilizables
  App.tsx            Contenedor principal de estado y flujo
  main.tsx           Punto de entrada
  index.css          Estilos globales y Tailwind
```

## Configuracion local

1. Instala dependencias:

```bash
npm install
```

2. Crea un archivo `.env.local` en la raiz del proyecto:

```env
VITE_TMDB_ACCESS_TOKEN=your_tmdb_read_access_token
```

Tambien se soporta la API key clasica:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

3. Levanta el servidor:

```bash
npm run dev
```

## Scripts

```bash
npm run dev        # Servidor local
npm run build      # TypeScript + build de produccion
npm run preview    # Preview del build
npm run lint       # Analisis ESLint
npm run test       # Tests en modo CI
npm run test:watch # Tests en modo watch
npm run coverage   # Reporte de cobertura
```

## Testing

La suite actual cubre:

- Transformacion de proveedores por categoria.
- Comportamiento de la tarjeta de pelicula.
- Estados principales del formulario de recomendacion.

Ejecutar:

```bash
npm run test
```

## API TMDB

Endpoints usados:

- `/discover/movie`
- `/movie/{movie_id}/watch/providers`
- `/movie/{movie_id}/videos`
- `/movie/{movie_id}/credits`

La app usa `VITE_TMDB_ACCESS_TOKEN` como opcion recomendada y `VITE_TMDB_API_KEY` como fallback.

## Nota legal

Este producto usa la API de TMDB, pero no esta respaldado ni certificado por TMDB.
