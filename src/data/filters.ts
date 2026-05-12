import type { Genre, Mood, Region } from '../types/movie'

export const genres: Genre[] = [
  { id: 28, name: 'Accion' },
  { id: 12, name: 'Aventura' },
  { id: 16, name: 'Animacion' },
  { id: 35, name: 'Comedia' },
  { id: 80, name: 'Crimen' },
  { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasia' },
  { id: 27, name: 'Terror' },
  { id: 878, name: 'Ciencia ficcion' },
  { id: 53, name: 'Suspenso' },
  { id: 10749, name: 'Romance' },
]

export const moods: Mood[] = [
  {
    id: 'easy',
    label: 'Relajado',
    description: 'Historias llevaderas, buenas para desconectar.',
    params: {
      sort_by: 'popularity.desc',
      'vote_average.gte': '6.2',
      'with_runtime.lte': '125',
    },
  },
  {
    id: 'laugh',
    label: 'Para reirme',
    description: 'Ritmo ligero y peliculas con mucha energia.',
    params: {
      sort_by: 'popularity.desc',
      'vote_count.gte': '250',
      'vote_average.gte': '6',
    },
  },
  {
    id: 'intense',
    label: 'Intenso',
    description: 'Opciones con tension, misterio o accion fuerte.',
    params: {
      sort_by: 'vote_count.desc',
      'vote_average.gte': '6.4',
      'vote_count.gte': '500',
    },
  },
  {
    id: 'inspired',
    label: 'Inspirado',
    description: 'Peliculas mejor valoradas y memorables.',
    params: {
      sort_by: 'vote_average.desc',
      'vote_average.gte': '7.2',
      'vote_count.gte': '800',
    },
  },
  {
    id: 'classic',
    label: 'Nostalgico',
    description: 'Favoritas de otros años y clasicos modernos.',
    params: {
      sort_by: 'vote_average.desc',
      'primary_release_date.lte': '2015-12-31',
      'vote_count.gte': '700',
    },
  },
]

export const regions: Region[] = [
  { code: 'AR', label: 'Argentina' },
  { code: 'US', label: 'Estados Unidos' },
  { code: 'MX', label: 'Mexico' },
  { code: 'ES', label: 'Espana' },
  { code: 'CL', label: 'Chile' },
  { code: 'CO', label: 'Colombia' },
]
