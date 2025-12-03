import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function MoviesByRating() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    api.get("/api/movies").then((res) => {
      const sorted = res.data.sort((a, b) => b.rating - a.rating);
      setMovies(sorted);
    });
  }, []);

  const handleDelete = async (id) => {
    await api.delete(`/api/movies/${id}`);
    setMovies(movies.filter((m) => m._id !== id));
  };

  return movies.map((movie) => (
    <div key={movie._id} className="bg-zinc-900 rounded-2xl overflow-hidden shadow-md hover:scale-105 transition-transform">
      <div className="p-4">
        <h2 className="text-lg font-bold text-yellow-500">{movie.title}</h2>
        <p className="text-sm text-gray-400">{movie.genre} • {movie.year}</p>
        <p className="text-yellow-400">⭐ {movie.rating}</p>
        <button onClick={() => handleDelete(movie._id)} className="mt-2 text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded">
          Eliminar
        </button>
      </div>
    </div>
  ));
}
