import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { FormEvent } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { RecommendationForm } from './RecommendationForm'
import { genres, moods, regions } from '../data/filters'

const defaultProps = {
  genres,
  moods,
  regions,
  selectedGenre: genres[0].id,
  selectedMood: moods[0].id,
  selectedRegion: regions[0].code,
  currentGenre: genres[0],
  currentMood: moods[0],
  hasCredentials: true,
  isLoading: false,
  onGenreChange: vi.fn(),
  onMoodChange: vi.fn(),
  onRegionChange: vi.fn(),
  onSubmit: vi.fn((event: FormEvent<HTMLFormElement>) => event.preventDefault()),
}

describe('RecommendationForm', () => {
  it('disables recommendations when TMDB credentials are missing', () => {
    render(<RecommendationForm {...defaultProps} hasCredentials={false} />)

    expect(screen.getByRole('button', { name: 'Recomendar peliculas' })).toBeDisabled()
    expect(screen.getByText(/Configura `VITE_TMDB_ACCESS_TOKEN`/)).toBeInTheDocument()
  })

  it('notifies mood changes from the segmented controls', async () => {
    const user = userEvent.setup()
    const onMoodChange = vi.fn()

    render(<RecommendationForm {...defaultProps} onMoodChange={onMoodChange} />)
    await user.click(screen.getByRole('button', { name: /Para reirme/ }))

    expect(onMoodChange).toHaveBeenCalledWith('laugh')
  })

  it('submits the selected filters when credentials exist', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => event.preventDefault())

    render(<RecommendationForm {...defaultProps} onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Recomendar peliculas' }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
  })
})
