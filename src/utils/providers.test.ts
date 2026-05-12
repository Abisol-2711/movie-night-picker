import { describe, expect, it } from 'vitest'
import { getProviderRows } from './providers'
import type { WatchRegion } from '../types/movie'

describe('getProviderRows', () => {
  it('returns only provider categories with values', () => {
    const providers: WatchRegion = {
      flatrate: [{ provider_id: 1, provider_name: 'Netflix', logo_path: null }],
      rent: [],
      buy: [{ provider_id: 2, provider_name: 'Apple TV', logo_path: null }],
    }

    expect(getProviderRows(providers)).toEqual([
      {
        label: 'Streaming',
        values: [{ provider_id: 1, provider_name: 'Netflix', logo_path: null }],
      },
      {
        label: 'Comprar',
        values: [{ provider_id: 2, provider_name: 'Apple TV', logo_path: null }],
      },
    ])
  })

  it('returns an empty list when there are no providers', () => {
    expect(getProviderRows()).toEqual([])
  })
})
