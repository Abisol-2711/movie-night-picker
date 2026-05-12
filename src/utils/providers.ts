import type { ProviderRow, WatchRegion } from '../types/movie'

export function getProviderRows(providers?: WatchRegion): ProviderRow[] {
  const options: ProviderRow[] = [
    { label: 'Streaming', values: providers?.flatrate ?? [] },
    { label: 'Gratis', values: providers?.free ?? [] },
    { label: 'Con anuncios', values: providers?.ads ?? [] },
    { label: 'Alquilar', values: providers?.rent ?? [] },
    { label: 'Comprar', values: providers?.buy ?? [] },
  ]

  return options.filter((option) => option.values.length > 0)
}
