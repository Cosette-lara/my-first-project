import axios from 'axios'
import MovieCard from './components/MovieCard'
import MovieSearch from './components/MovieSearch'
import { Movie } from './types'

const API_KEY = 'f1def80d'

// Función SSR para obtener películas populares
async function getTrendingMovies(): Promise<Movie[]> {
    const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=batman`)
    return res.data.Search || []
}

export default async function MoviesPage() {
    const trending = await getTrendingMovies()

    // 🔧 Eliminar duplicados por imdbID
    const uniqueTrending = Array.from(
        new Map(trending.map(item => [item.imdbID, item])).values()
    )

    return (
        <main className="min-h-screen bg-gradient-to-b from-[#0f0f0f] to-[#1c1c1c] text-white p-10">
            <h1 className="text-5xl font-extrabold text-center mb-10 tracking-tight">
                🎥 <span className="text-red-500">CineScope</span> Gallery
            </h1>

            <div className="max-w-7xl mx-auto">
                {/* Buscador CSR */}
                <MovieSearch />

                <h2 className="text-2xl font-semibold mt-12 mb-6">🔥 Tendencias </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {/* 🔧 Keys únicos y sin duplicados */}
                    {uniqueTrending.map((movie, index) => (
                        <MovieCard key={`${movie.imdbID}-${index}`} movie={movie} />
                    ))}
                </div>
            </div>
        </main>
    )
}
