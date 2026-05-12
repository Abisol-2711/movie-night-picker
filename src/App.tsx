import type { FormEvent } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Hero } from './components/Hero'
import { MovieDetail } from './components/MovieDetail'
import { MovieGrid } from './components/MovieGrid'
import { RecommendationForm } from './components/RecommendationForm'
import { genres, moods, regions } from './data/filters'
import { fetchRecommendations, hasTmdbCredentials } from './services/tmdb'
import type { MovieRecommendation } from './types/movie'

function App() {
  const [selectedGenre, setSelectedGenre] = useState(genres[0].id)
  const [selectedMood, setSelectedMood] = useState(moods[0].id)
  const [selectedRegion, setSelectedRegion] = useState(regions[0].code)
  const [movies, setMovies] = useState<MovieRecommendation[]>([])
  const [selectedMovie, setSelectedMovie] = useState<MovieRecommendation | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const resultsRef = useRef<HTMLElement | null>(null)
  const loadMoreRef = useRef<HTMLDivElement | null>(null)

  const currentMood = useMemo(
    () => moods.find((mood) => mood.id === selectedMood) ?? moods[0],
    [selectedMood],
  )

  const currentGenre = useMemo(
    () => genres.find((genre) => genre.id === selectedGenre) ?? genres[0],
    [selectedGenre],
  )

  function handleGenreChange(genreId: number) {
    setSelectedGenre(genreId)
    setHasMore(false)
  }

  function handleMoodChange(moodId: string) {
    setSelectedMood(moodId)
    setHasMore(false)
  }

  function handleRegionChange(regionCode: string) {
    setSelectedRegion(regionCode)
    setHasMore(false)
  }

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [selectedMovie])

  const loadMoreMovies = useCallback(async () => {
    if (isLoading || isLoadingMore || !hasMore) return

    setIsLoadingMore(true)
    setError(null)

    try {
      const nextPage = currentPage + 1
      const batch = await fetchRecommendations(selectedGenre, currentMood, selectedRegion, nextPage)

      setMovies((currentMovies) => {
        const currentIds = new Set(currentMovies.map((movie) => movie.id))
        const newMovies = batch.movies.filter((movie) => !currentIds.has(movie.id))

        return [...currentMovies, ...newMovies]
      })
      setCurrentPage(batch.page)
      setHasMore(batch.hasMore)
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'No se pudieron cargar mas recomendaciones.',
      )
    } finally {
      setIsLoadingMore(false)
    }
  }, [
    currentMood,
    currentPage,
    hasMore,
    isLoading,
    isLoadingMore,
    selectedGenre,
    selectedRegion,
  ])

  useEffect(() => {
    const sentinel = loadMoreRef.current

    if (!sentinel || selectedMovie || !hasMore || movies.length === 0) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isLoading && !isLoadingMore) {
          void loadMoreMovies()
        }
      },
      { rootMargin: '320px 0px' },
    )

    observer.observe(sentinel)

    return () => observer.disconnect()
  }, [hasMore, isLoading, isLoadingMore, loadMoreMovies, movies.length, selectedMovie])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setIsLoading(true)
    setIsLoadingMore(false)

    try {
      const batch = await fetchRecommendations(selectedGenre, currentMood, selectedRegion, 1)

      setMovies(batch.movies)
      setSelectedMovie(null)
      setCurrentPage(batch.page)
      setHasMore(batch.hasMore)

      window.requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })

      if (batch.movies.length === 0) {
        setError('No encontre resultados con esa combinacion. Proba con otro animo o region.')
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'No se pudieron cargar recomendaciones.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0f1f] text-slate-50">
      {selectedMovie ? (
        <MovieDetail movie={selectedMovie} onBack={() => setSelectedMovie(null)} />
      ) : (
        <>
          <section className="relative border-b border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(40,172,255,0.25),transparent_28%),linear-gradient(135deg,#0a0f1f_0%,#162033_48%,#12251f_100%)]">
            <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:min-h-[88vh] lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-10">
              <Hero />
              <RecommendationForm
                genres={genres}
                moods={moods}
                regions={regions}
                selectedGenre={selectedGenre}
                selectedMood={selectedMood}
                selectedRegion={selectedRegion}
                currentGenre={currentGenre}
                currentMood={currentMood}
                hasCredentials={hasTmdbCredentials()}
                isLoading={isLoading}
                onGenreChange={handleGenreChange}
                onMoodChange={handleMoodChange}
                onRegionChange={handleRegionChange}
                onSubmit={handleSubmit}
              />
            </div>
          </section>

          <MovieGrid
            movies={movies}
            error={error}
            onMovieSelect={setSelectedMovie}
            sectionRef={resultsRef}
            loadMoreRef={loadMoreRef}
            isLoadingMore={isLoadingMore}
            hasMore={hasMore}
          />
        </>
      )}

      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-slate-500">
        Este producto usa la API de TMDB, pero no esta respaldado ni certificado por TMDB.
      </footer>
    </main>
  )
}

export default App
