import { Star } from 'lucide-react'
import { getTmdbImageUrl } from '../services/tmdb'
import type { MovieRecommendation } from '../types/movie'

type MovieCardProps = {
  movie: MovieRecommendation
  onSelect: (movie: MovieRecommendation) => void
}

export function MovieCard({ movie, onSelect }: MovieCardProps) {
  const posterUrl = getTmdbImageUrl(movie.poster_path, 'w500')

  return (
    <button
      type="button"
      onClick={() => onSelect(movie)}
      className="group relative aspect-[2/3] overflow-hidden border border-white/10 bg-slate-900 text-left shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-sky-300/60 focus:border-sky-300 focus:outline-none"
      aria-label={`Ver detalle de ${movie.title}`}
    >
      {posterUrl ? (
        <img
          src={posterUrl}
          alt={`Poster de ${movie.title}`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-slate-500">Sin poster</div>
      )}

      <div className="absolute inset-x-0 top-0 flex justify-end bg-gradient-to-b from-black/70 to-transparent p-3">
        <div className="flex items-center gap-1 bg-slate-950/85 px-2 py-1 text-sm font-semibold text-amber-200">
          <Star className="h-4 w-4 fill-amber-200" />
          {movie.vote_average.toFixed(1)}
        </div>
      </div>
    </button>
  )
}
