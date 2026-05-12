import type {
  CastMember,
  Mood,
  MovieResult,
  MovieTrailer,
  RecommendationBatch,
  TmdbListResponse,
  WatchRegion,
} from '../types/movie'

const TMDB_BASE_URL = 'https://api.themoviedb.org/3'
const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p'

const accessToken = import.meta.env.VITE_TMDB_ACCESS_TOKEN as string | undefined
const apiKey = import.meta.env.VITE_TMDB_API_KEY as string | undefined

export type TmdbImageSize = 'w342' | 'w500' | 'w780' | 'original'

export function hasTmdbCredentials() {
  return Boolean(accessToken || apiKey)
}

export function getTmdbImageUrl(path: string | null, size: TmdbImageSize) {
  return path ? `${TMDB_IMAGE_URL}/${size}${path}` : null
}

async function tmdbFetch<T>(path: string, params: Record<string, string> = {}) {
  const url = new URL(`${TMDB_BASE_URL}${path}`)

  Object.entries(params).forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value)
  })

  const headers: HeadersInit = {
    accept: 'application/json',
  }

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`
  } else if (apiKey) {
    url.searchParams.set('api_key', apiKey)
  } else {
    throw new Error('Falta configurar una credencial de TMDB.')
  }

  const response = await fetch(url, { headers })

  if (!response.ok) {
    throw new Error(`TMDB respondio con estado ${response.status}.`)
  }

  return (await response.json()) as T
}

async function fetchMovieProviders(movieId: number, region: string) {
  const providers = await tmdbFetch<{
    results: Record<string, WatchRegion | undefined>
  }>(`/movie/${movieId}/watch/providers`)

  return providers.results[region]
}

async function fetchMovieTrailer(movieId: number) {
  const videos = await tmdbFetch<{
    results: MovieTrailer[]
  }>(`/movie/${movieId}/videos`, {
    language: 'es-ES',
  })

  const spanishTrailer = videos.results.find(
    (video) => video.site === 'YouTube' && video.type === 'Trailer',
  )

  if (spanishTrailer) return spanishTrailer

  const fallbackVideos = await tmdbFetch<{
    results: MovieTrailer[]
  }>(`/movie/${movieId}/videos`, {
    language: 'en-US',
  })

  return (
    fallbackVideos.results.find((video) => video.site === 'YouTube' && video.type === 'Trailer') ??
    fallbackVideos.results.find((video) => video.site === 'YouTube')
  )
}

async function fetchMovieCast(movieId: number) {
  const credits = await tmdbFetch<{
    cast: CastMember[]
  }>(`/movie/${movieId}/credits`, {
    language: 'es-ES',
  })

  return credits.cast.slice(0, 6)
}

export async function fetchRecommendations(
  genreId: number,
  mood: Mood,
  region: string,
  page: number,
): Promise<RecommendationBatch> {
  const movies = await tmdbFetch<TmdbListResponse<MovieResult>>('/discover/movie', {
    include_adult: 'false',
    include_video: 'false',
    language: 'es-ES',
    page: String(page),
    region,
    watch_region: region,
    with_genres: String(genreId),
    with_watch_monetization_types: 'flatrate|free|ads|rent|buy',
    ...mood.params,
  })

  const candidates = movies.results
    .filter((movie) => movie.poster_path && movie.overview && movie.vote_count > 50)
    .slice(0, 8)

  const recommendations = await Promise.all(
    candidates.map(async (movie) => ({
      ...movie,
      providers: await fetchMovieProviders(movie.id, region),
      trailer: await fetchMovieTrailer(movie.id),
      cast: await fetchMovieCast(movie.id),
    })),
  )

  return {
    movies: recommendations,
    page: movies.page,
    totalPages: movies.total_pages,
    hasMore: movies.page < movies.total_pages,
  }
}
