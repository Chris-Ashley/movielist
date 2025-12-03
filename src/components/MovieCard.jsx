import React, { useState } from "react";
import EditMovie from "./EditMovie";
import api from "../services/api";

export default function MovieCard({ movie, onAction }) {
  const [editOpen, setEditOpen] = useState(false);

  const toggleWatched = async () => {
    await api.put(`/api/movies/${movie._id}`, { ...movie, watched: !movie.watched });
    onAction();
  };

  const deleteMovie = async () => {
    if (window.confirm("Eliminar este filme?")) {
      await api.delete(`/api/movies/${movie._id}`);
      onAction();
    }
  };

  return (
    <div className="movie-card">
      <img src={`https://picsum.photos/seed/${movie._id}/400/300`} alt={movie.title} />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.genre} • {movie.year}</p>
        <p>⭐ {movie.rating}</p>
        <div className="movie-actions">
          <button onClick={toggleWatched}>{movie.watched ? "Desmarcar" : "Marcar visto"}</button>
          <button onClick={() => setEditOpen(true)}>Editar</button>
          <button onClick={deleteMovie}>Eliminar</button>
        </div>
      </div>
      {editOpen && <EditMovie movie={movie} onClose={() => { setEditOpen(false); onAction(); }} />}
    </div>
  );
}
