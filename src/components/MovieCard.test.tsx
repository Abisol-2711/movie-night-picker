import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { MovieCard } from './MovieCard'
import { createMovie } from '../test/movieFactory'

describe('MovieCard', () => {
  it('shows the poster and rating only in the grid card', () => {
    const movie = createMovie()

    render(<MovieCard movie={movie} onSelect={vi.fn()} />)

    expect(screen.getByRole('button', { name: 'Ver detalle de Inception' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Poster de Inception' })).toBeInTheDocument()
    expect(screen.getByText('8.4')).toBeInTheDocument()
    expect(screen.queryByText(movie.overview)).not.toBeInTheDocument()
  })

  it('opens the movie detail when the card is selected', async () => {
    const user = userEvent.setup()
    const movie = createMovie()
    const onSelect = vi.fn()

    render(<MovieCard movie={movie} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Ver detalle de Inception' }))

    expect(onSelect).toHaveBeenCalledWith(movie)
  })
})
