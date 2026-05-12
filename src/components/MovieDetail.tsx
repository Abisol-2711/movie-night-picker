import { ArrowLeft, Calendar, Play, Star, UserRound } from 'lucide-react'
import { getTmdbImageUrl } from '../services/tmdb'
import type { MovieRecommendation } from '../types/movie'
import { getProviderRows } from '../utils/providers'

type MovieDetailProps = {
  movie: MovieRecommendation
  onBack: () => void
}

export function MovieDetail({ movie, onBack }: MovieDetailProps) {
  const backdropUrl = getTmdbImageUrl(movie.backdrop_path, 'original')
  const posterUrl = getTmdbImageUrl(movie.poster_path, 'w500')
  const providerRows = getProviderRows(movie.providers)
  const releaseYear = movie.release_date?.slice(0, 4) || 'Sin fecha'
  const cast = movie.cast ?? []

  return (
    <section className="relative min-h-screen bg-[#0a0f1f]">
      {backdropUrl && (
        <div className="absolute inset-0">
          <img src={backdropUrl} alt="" className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1f]/70 via-[#0a0f1f] to-[#0a0f1f]" />
        </div>
      )}

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 border border-white/10 bg-white/8 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:text-sky-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </button>

        <div className="grid gap-8 lg:grid-cols-[360px_1fr] lg:items-start">
          <div className="overflow-hidden border border-white/10 bg-slate-900 shadow-2xl shadow-black/30">
            {posterUrl ? (
              <img src={posterUrl} alt={`Poster de ${movie.title}`} className="w-full object-cover" />
            ) : (
              <div className="flex aspect-[2/3] items-center justify-center text-slate-500">
                Sin poster
              </div>
            )}
          </div>

          <div>
            <div className="flex flex-wrap gap-3 text-sm font-semibold text-slate-200">
              <span className="inline-flex items-center gap-2 border border-white/10 bg-white/8 px-3 py-2">
                <Star className="h-4 w-4 fill-amber-200 text-amber-200" />
                {movie.vote_average.toFixed(1)} / 10
              </span>
              <span className="inline-flex items-center gap-2 border border-white/10 bg-white/8 px-3 py-2">
                <Calendar className="h-4 w-4 text-sky-200" />
                {releaseYear}
              </span>
            </div>

            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-white sm:text-6xl">
              {movie.title}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{movie.overview}</p>

            <div className="mt-8 space-y-6">
              <section className="border border-white/10 bg-white/[0.045] p-5">
                <h2 className="text-xl font-bold text-white">Reparto principal</h2>

                {cast.length > 0 ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {cast.map((member) => {
                      const profileUrl = getTmdbImageUrl(member.profile_path, 'w342')

                      return (
                        <div
                          key={member.id}
                          className="flex min-w-0 items-center gap-3 border border-white/10 bg-white/6 p-3"
                        >
                          <div className="h-14 w-14 shrink-0 overflow-hidden bg-slate-900">
                            {profileUrl ? (
                              <img
                                src={profileUrl}
                                alt={`Foto de ${member.name}`}
                                className="h-full w-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-slate-500">
                                <UserRound className="h-6 w-6" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">{member.name}</p>
                            <p className="truncate text-sm text-slate-400">{member.character}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <p className="mt-4 text-sm leading-6 text-slate-400">
                    TMDB no informa reparto principal para esta pelicula.
                  </p>
                )}
              </section>

              <section className="border border-white/10 bg-white/[0.045] p-5">
                <h2 className="text-xl font-bold text-white">Donde verla</h2>

                {providerRows.length > 0 ? (
                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    {providerRows.map((row) => (
                      <div key={row.label}>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                          {row.label}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {row.values.map((provider) => (
                            <span
                              key={`${row.label}-${provider.provider_id}`}
                              className="border border-white/10 bg-white/8 px-3 py-2 text-sm text-slate-200"
                            >
                              {provider.provider_name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-sm leading-6 text-slate-400">
                    TMDB no informa disponibilidad para esta region.
                  </p>
                )}
              </section>

              <section className="border border-white/10 bg-white/[0.045] p-5">
                <h2 className="flex items-center gap-2 text-xl font-bold text-white">
                  <Play className="h-5 w-5 text-sky-200" />
                  Trailer
                </h2>

                {movie.trailer ? (
                  <div className="mt-5 aspect-video overflow-hidden bg-black">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${movie.trailer.key}`}
                      title={movie.trailer.name}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <p className="mt-4 text-sm leading-6 text-slate-400">
                    No hay trailer disponible para esta pelicula.
                  </p>
                )}
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
