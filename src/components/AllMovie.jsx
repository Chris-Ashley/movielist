import React, { useEffect, useState } from "react";
import api from "../services/api";
import MovieCard from "./MovieCard";

export default function AllMovies({ refreshFlag, onAction }) {
  const [movies, setMovies] = useState([]);

  const load = async () => {
    const res = await api.get("/api/movies");
    setMovies(res.data);
  };

  useEffect(() => { load(); }, [refreshFlag]);

  return (
    <div className="movie-grid">
      {movies.map((m) => (
        <MovieCard key={m._id} movie={m} onAction={onAction} />
      ))}
    </div>
  );
}
