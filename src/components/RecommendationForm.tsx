import { Clapperboard, Loader2, Search } from 'lucide-react'
import type { FormEvent } from 'react'
import type { Genre, Mood, Region } from '../types/movie'

type RecommendationFormProps = {
  genres: Genre[]
  moods: Mood[]
  regions: Region[]
  selectedGenre: number
  selectedMood: string
  selectedRegion: string
  currentGenre: Genre
  currentMood: Mood
  hasCredentials: boolean
  isLoading: boolean
  onGenreChange: (genreId: number) => void
  onMoodChange: (moodId: string) => void
  onRegionChange: (regionCode: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function RecommendationForm({
  genres,
  moods,
  regions,
  selectedGenre,
  selectedMood,
  selectedRegion,
  currentGenre,
  currentMood,
  hasCredentials,
  isLoading,
  onGenreChange,
  onMoodChange,
  onRegionChange,
  onSubmit,
}: RecommendationFormProps) {
  const selectedRegionLabel =
    regions.find((region) => region.code === selectedRegion)?.label ?? selectedRegion

  return (
    <form
      onSubmit={onSubmit}
      className="border border-white/12 bg-slate-950/72 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">
            Afinar gusto
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">Tu seleccion</h2>
        </div>
        <Clapperboard className="h-8 w-8 text-sky-200" />
      </div>

      <div className="mt-6 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-200">Genero</span>
          <select
            value={selectedGenre}
            onChange={(event) => onGenreChange(Number(event.target.value))}
            className="h-12 w-full border border-white/10 bg-white/8 px-4 text-slate-50 outline-none transition focus:border-sky-300"
          >
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id} className="bg-slate-950">
                {genre.name}
              </option>
            ))}
          </select>
        </label>

        <div>
          <span className="mb-3 block text-sm font-semibold text-slate-200">
            Estado de animo
          </span>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {moods.map((mood) => (
              <button
                key={mood.id}
                type="button"
                onClick={() => onMoodChange(mood.id)}
                className={`border p-3 text-left transition ${
                  selectedMood === mood.id
                    ? 'border-sky-300 bg-sky-300/15 text-white'
                    : 'border-white/10 bg-white/6 text-slate-300 hover:border-white/25'
                }`}
              >
                <span className="block font-semibold">{mood.label}</span>
                <span className="mt-1 block text-sm leading-5 text-slate-400">
                  {mood.description}
                </span>
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-200">
            Region de disponibilidad
          </span>
          <select
            value={selectedRegion}
            onChange={(event) => onRegionChange(event.target.value)}
            className="h-12 w-full border border-white/10 bg-white/8 px-4 text-slate-50 outline-none transition focus:border-sky-300"
          >
            {regions.map((region) => (
              <option key={region.code} value={region.code} className="bg-slate-950">
                {region.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading || !hasCredentials}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 bg-sky-300 px-5 font-bold text-slate-950 transition hover:bg-sky-200 disabled:opacity-60"
      >
        {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
        Recomendar peliculas
      </button>

      {!hasCredentials && (
        <p className="mt-4 border border-amber-300/30 bg-amber-300/10 p-3 text-sm leading-6 text-amber-100">
          Configura `VITE_TMDB_ACCESS_TOKEN` o `VITE_TMDB_API_KEY` en un archivo `.env.local` para
          activar la API.
        </p>
      )}

      <p className="mt-5 text-sm leading-6 text-slate-400">
        Buscando: {currentGenre.name} + {currentMood.label} en {selectedRegionLabel}
      </p>
    </form>
  )
}
