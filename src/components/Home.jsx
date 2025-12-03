import React, { useState } from "react";
import Header from "../components/Header";
import AllMovies from "../components/AllMovies";
import WatchedMovies from "../components/WatchedMovies";
import NotWatchedMovies from "../components/NotWatchedMovies";
import MoviesByRating from "../components/MoviesByRating";
import AddMovie from "../components/AddMovie";

export default function Home() {
  const [view, setView] = useState("all");
  const [refresh, setRefresh] = useState(0);

  const refreshList = () => setRefresh((r) => r + 1);

  const renderView = () => {
    switch (view) {
      case "watched": return <WatchedMovies refreshFlag={refresh} onAction={refreshList} />;
      case "notwatched": return <NotWatchedMovies refreshFlag={refresh} onAction={refreshList} />;
      case "rating": return <MoviesByRating refreshFlag={refresh} onAction={refreshList} />;
      default: return <AllMovies refreshFlag={refresh} onAction={refreshList} />;
    }
  };

  return (
    <div>
      <Header onChangeView={setView} />
      <div style={{ padding: "0 5%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Minha Lista</h2>
          <AddMovie onAdded={refreshList} />
        </div>
      </div>
      {renderView()}
    </div>
  );
}
