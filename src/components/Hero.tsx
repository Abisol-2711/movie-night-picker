import { Film, MapPin, Sparkles, Star } from 'lucide-react'

const highlights = [
  { label: 'Generos', icon: Film, className: 'text-sky-200' },
  { label: 'Ratings', icon: Star, className: 'text-amber-200' },
  { label: 'Streaming', icon: MapPin, className: 'text-emerald-200' },
]

export function Hero() {
  return (
    <div className="max-w-2xl">
      <div className="mb-7 inline-flex items-center gap-2 border border-white/15 bg-white/8 px-3 py-2 text-sm font-medium text-sky-100 backdrop-blur">
        <Sparkles className="h-4 w-4" />
        Recomendaciones con datos de TMDB
      </div>

      <h1 className="max-w-xl text-5xl font-black leading-[0.98] tracking-normal text-white sm:text-6xl">
        Elegi tu noche de pelicula
      </h1>

      <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">
        Selecciona genero, estado de animo y region. La app busca peliculas, muestra sinopsis,
        poster, puntuacion y opciones para verla.
      </p>

      <div className="mt-7 grid max-w-lg grid-cols-3 gap-3 text-sm text-slate-200">
        {highlights.map(({ label, icon: Icon, className }) => (
          <div key={label} className="border border-white/10 bg-white/8 p-4">
            <Icon className={`mb-3 h-5 w-5 ${className}`} />
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}
