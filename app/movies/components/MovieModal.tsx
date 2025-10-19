'use client'

import { MovieDetail } from '../types'

interface Props {
    movie: MovieDetail
    onClose: () => void
}

export default function MovieModal({ movie, onClose }: Props) {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex justify-center items-center z-50">
            <div className="bg-[#1a1a1a] text-gray-200 rounded-2xl p-6 w-[90%] max-w-3xl shadow-2xl relative border border-gray-700">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-4 text-gray-400 hover:text-red-500 text-xl"
                >
                    ✖
                </button>
                <div className="flex flex-col md:flex-row gap-6">
                    <img
                        src={movie.Poster !== 'N/A' ? movie.Poster : '/no-image.png'}
                        alt={movie.Title}
                        className="w-48 h-72 object-cover rounded-lg shadow-md"
                    />
                    <div>
                        <h2 className="text-3xl font-bold mb-2">{movie.Title}</h2>
                        <p className="text-sm text-gray-400 mb-2">
                            📅 {movie.Year} | 🎬 {movie.Runtime}
                        </p>
                        <p className="text-sm mb-2">
                            <strong className="text-red-400">Género:</strong> {movie.Genre}
                        </p>
                        <p className="text-sm mb-2">
                            <strong className="text-red-400">Director:</strong> {movie.Director}
                        </p>
                        <p className="text-sm mb-2">
                            <strong className="text-red-400">Actores:</strong> {movie.Actors}
                        </p>
                        <p className="mt-4 text-gray-300 leading-relaxed">{movie.Plot}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
