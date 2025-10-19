import { Movie } from '../types'

export default function MovieCard({ movie }: { movie: Movie }) {
    return (
        <div className="relative group overflow-hidden rounded-xl shadow-lg border border-gray-700 hover:border-red-600 transition">
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : '/no-image.png'}
                alt={movie.Title}
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <h3 className="text-lg font-bold text-white truncate">{movie.Title}</h3>
                <p className="text-sm text-gray-300">{movie.Year}</p>
            </div>
        </div>
    )
}
