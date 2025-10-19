'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import { Movie, MovieDetail } from '../types'
import MovieCard from './MovieCard'
import MovieModal from './MovieModal'

const API_KEY = 'f1def80d'

export default function MovieSearch() {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<Movie[]>([])
    const [selected, setSelected] = useState<MovieDetail | null>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const delay = setTimeout(async () => {
            if (query.trim().length > 2) {
                setLoading(true)
                try {
                    const res = await axios.get(
                        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
                    )

                    // ✅ Eliminamos duplicados + tipado forzado seguro
                    const cleanResults = Array.from(
                        new Map(
                            ((res.data.Search as Movie[]) || []).map((item) => [item.imdbID, item])
                        ).values()
                    ) as Movie[]

                    setResults(cleanResults)
                } catch (error) {
                    console.error('Error fetching movies:', error)
                    setResults([])
                } finally {
                    setLoading(false)
                }
            } else {
                setResults([])
            }
        }, 500)

        return () => clearTimeout(delay)
    }, [query])

    const fetchDetails = async (id: string) => {
        const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
        setSelected(res.data)
    }

    return (
        <section className="bg-[#121212] p-6 rounded-2xl border border-gray-700 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
                <input
                    type="text"
                    placeholder="🔍 Buscar películas o series..."
                    className="flex-1 p-3 rounded-lg bg-[#1f1f1f] text-gray-200 border border-gray-600 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>

            {loading && (
                <p className="text-center text-gray-400 animate-pulse">Buscando...</p>
            )}

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6">
                {results.map((movie, index) => (
                    <div
                        key={`${movie.imdbID}-${index}`}
                        onClick={() => fetchDetails(movie.imdbID)}
                    >
                        <MovieCard movie={movie} />
                    </div>
                ))}
            </div>

            {selected && <MovieModal movie={selected} onClose={() => setSelected(null)} />}
        </section>
    )
}
