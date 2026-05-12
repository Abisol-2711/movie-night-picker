export type Genre = {
  id: number
  name: string
}

export type Mood = {
  id: string
  label: string
  description: string
  params: Record<string, string>
}

export type Region = {
  code: string
  label: string
}

export type Provider = {
  provider_id: number
  provider_name: string
  logo_path: string | null
}

export type WatchRegion = {
  link?: string
  flatrate?: Provider[]
  rent?: Provider[]
  buy?: Provider[]
  ads?: Provider[]
  free?: Provider[]
}

export type MovieResult = {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date?: string
  vote_average: number
  vote_count: number
}

export type MovieRecommendation = MovieResult & {
  providers?: WatchRegion
  trailer?: MovieTrailer
  cast?: CastMember[]
}

export type ProviderRow = {
  label: string
  values: Provider[]
}

export type TmdbListResponse<T> = {
  results: T[]
  page: number
  total_pages: number
}

export type RecommendationBatch = {
  movies: MovieRecommendation[]
  page: number
  totalPages: number
  hasMore: boolean
}

export type MovieTrailer = {
  id: string
  key: string
  name: string
  site: string
  type: string
}

export type CastMember = {
  id: number
  name: string
  character: string
  profile_path: string | null
}
