import React from "react";

export default function Header({ onChangeView }) {
  return (
    <header>
      <h1>MOVIEFLIX</h1>
      <nav>
        <button onClick={() => onChangeView("all")}>Todos</button>
        <button onClick={() => onChangeView("watched")}>Vistos</button>
        <button onClick={() => onChangeView("notwatched")}>Por ver</button>
        <button onClick={() => onChangeView("rating")}>Melhores</button>
      </nav>
    </header>
  );
}
