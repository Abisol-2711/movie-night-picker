import type { MovieRecommendation } from '../types/movie'

export function createMovie(overrides: Partial<MovieRecommendation> = {}): MovieRecommendation {
  return {
    id: 1,
    title: 'Inception',
    overview: 'A thief who steals corporate secrets through dream-sharing technology.',
    poster_path: '/poster.jpg',
    backdrop_path: '/backdrop.jpg',
    release_date: '2010-07-16',
    vote_average: 8.4,
    vote_count: 30000,
    providers: {
      flatrate: [
        {
          provider_id: 8,
          provider_name: 'Netflix',
          logo_path: '/netflix.jpg',
        },
      ],
    },
    trailer: {
      id: 'trailer-id',
      key: 'YoHD9XEInc0',
      name: 'Official Trailer',
      site: 'YouTube',
      type: 'Trailer',
    },
    cast: [
      {
        id: 6193,
        name: 'Leonardo DiCaprio',
        character: 'Cobb',
        profile_path: '/leo.jpg',
      },
    ],
    ...overrides,
  }
}
