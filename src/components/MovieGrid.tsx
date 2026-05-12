import { MovieCard } from './MovieCard'
import type { MovieRecommendation } from '../types/movie'
import type { RefObject } from 'react'

type MovieGridProps = {
  movies: MovieRecommendation[]
  error: string | null
  onMovieSelect: (movie: MovieRecommendation) => void
  sectionRef: RefObject<HTMLElement | null>
  loadMoreRef: RefObject<HTMLDivElement | null>
  isLoadingMore: boolean
  hasMore: boolean
}

export function MovieGrid({
  movies,
  error,
  onMovieSelect,
  sectionRef,
  loadMoreRef,
  isLoadingMore,
  hasMore,
}: MovieGridProps) {
  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
            Resultados
          </p>
          <h2 className="mt-2 text-3xl font-black text-white">Peliculas sugeridas</h2>
        </div>
        {movies.length > 0 && (
          <p className="text-sm text-slate-400">{movies.length} recomendaciones encontradas</p>
        )}
      </div>

      {error && (
        <div className="mb-8 border border-rose-300/30 bg-rose-300/10 p-4 text-rose-100">
          {error}
        </div>
      )}

      {movies.length === 0 && !error && (
        <div className="border border-white/10 bg-white/6 p-6 text-slate-300">
          Usa los filtros para generar recomendaciones personalizadas.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelect={onMovieSelect} />
        ))}
      </div>

      {movies.length > 0 && (
        <div ref={loadMoreRef} className="mt-8 flex min-h-16 items-center justify-center">
          {isLoadingMore && (
            <p className="border border-white/10 bg-white/6 px-4 py-3 text-sm text-slate-300">
              Cargando mas peliculas...
            </p>
          )}
          {!hasMore && !isLoadingMore && (
            <p className="text-sm text-slate-500">No hay mas peliculas para esta busqueda.</p>
          )}
        </div>
      )}
    </section>
  )
}
