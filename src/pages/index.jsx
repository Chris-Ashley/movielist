import React, { useState } from "react";
import AllMovies from "../components/AllMovies";
import WatchedMovies from "../components/WatchedMovies";
import NotWatchedMovies from "../components/NotWatchedMovies";
import MoviesByRating from "../components/MoviesByRating";
import AddMovie from "../components/AddMovie";

export default function Index() {
  const [view, setView] = useState("all");
  const [refreshKey, setRefreshKey] = useState(0);

  const handleAdded = () => setRefreshKey((prev) => prev + 1);

  const renderView = () => {
    switch (view) {
      case "watched":
        return <WatchedMovies key={refreshKey} />;
      case "notwatched":
        return <NotWatchedMovies key={refreshKey} />;
      case "rating":
        return <MoviesByRating key={refreshKey} />;
      default:
        return <AllMovies key={refreshKey} />;
    }
  };

  return (
    <>
      <div className="bg-gradient-to-b from-black via-zinc-950 to-black text-white min-h-screen flex flex-col">
        {/* HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-center px-8 py-6 bg-gradient-to-b from-black/90 to-transparent shadow-lg">
          <h1 className="text-4xl md:text-5xl font-extrabold text-red-600 tracking-widest drop-shadow-lg hover:scale-105 transition-transform">
            MOVIE<span className="text-white">FLIX</span>
          </h1>

          <div className="flex flex-wrap justify-center mt-4 md:mt-0 gap-3">
            {[
              { id: "all", label: "🎞️ Todos" },
              { id: "watched", label: "✅ Vistos" },
              { id: "notwatched", label: "🕒 Por Ver" },
              { id: "rating", label: "⭐ Melhores" },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setView(btn.id)}
                className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${
                  view === btn.id
                    ? "bg-red-600 text-white shadow-lg scale-105"
                    : "bg-zinc-800 text-gray-300 hover:bg-red-600 hover:text-white"
                }`}
              >
                {btn.label}
              </button>
            ))}
            <AddMovie onAdded={handleAdded} />
          </div>
        </header>

        {/* BANNER CENTRALIZADO */}
        <section className="relative overflow-hidden h-48 md:h-64 bg-gradient-to-r from-red-900/40 to-transparent flex items-center justify-center text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-200 tracking-wide animate-pulse z-10">
            🍿 Encontre, Assista e Avalie seus filmes favoritos
          </h2>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black"></div>
        </section>

        {/* GRID DE FILMES */}
        <main className="px-6 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 flex-1">
          {renderView()}
        </main>

        {/* FOOTER MAIS PARA BAIXO */}
        <footer className="text-center py-10 text-sm text-gray-500 border-t border-zinc-800 mt-10">
          Desenvolvido com ❤️ por{" "}
          <span className="text-red-500 font-semibold">MovieFlix</span>
        </footer>
      </div>

      {/* 🎨 ESTILOS GLOBAIS */}
      <style jsx global>{`
        body {
          margin: 0;
          font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
          background-color: #141414;
          color: #fff;
        }

        /* MOVIE GRID */
        .movie-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 20px;
          padding: 20px 5%;
        }

        /* MOVIE CARD */
        .movie-card {
          background: #181818;
          border-radius: 10px;
          overflow: hidden;
          transition: transform 0.3s ease;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
        }

        .movie-card:hover {
          transform: scale(1.05);
        }

        .movie-card img {
          width: 100%;
          height: 250px;
          object-fit: cover;
        }

        .movie-info {
          padding: 12px;
        }

        .movie-info h3 {
          font-size: 16px;
          margin: 0;
          font-weight: bold;
        }

        .movie-info p {
          font-size: 13px;
          color: #999;
          margin: 4px 0;
        }

        .movie-actions {
          display: flex;
          justify-content: space-between;
          margin-top: 8px;
        }

        .movie-actions button {
          background-color: #e50914;
          border: none;
          color: white;
          padding: 6px 10px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          transition: background 0.2s ease;
        }

        .movie-actions button:hover {
          background-color: #b00610;
        }
      `}</style>
    </>
  );
}
