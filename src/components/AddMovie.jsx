import React, { useState } from "react";
import api from "../services/api.js";

export default function AddMovie({ onAdded }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    year: "",
    genre: "",
    rating: 5,
    watched: false,
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/api/movies", form);
    // Evita erro caso onAdded não tenha sido passada
    if (typeof onAdded === "function") onAdded();
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm"
      >
        + Adicionar Filme
      </button>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <form
            onSubmit={submit}
            className="bg-zinc-900 p-6 rounded-2xl shadow-md w-80 text-white"
          >
            <h2 className="text-lg font-bold mb-3 text-red-500">
              Adicionar Filme
            </h2>
            <input
              placeholder="Título"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="w-full mb-2 px-3 py-2 rounded bg-zinc-800 text-white"
            />
            <input
              placeholder="Ano"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              className="w-full mb-2 px-3 py-2 rounded bg-zinc-800 text-white"
            />
            <input
              placeholder="Gênero"
              value={form.genre}
              onChange={(e) => setForm({ ...form, genre: e.target.value })}
              className="w-full mb-2 px-3 py-2 rounded bg-zinc-800 text-white"
            />
            <input
              type="number"
              min="1"
              max="10"
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: Number(e.target.value) })
              }
              className="w-full mb-2 px-3 py-2 rounded bg-zinc-800 text-white"
            />
            <label className="flex items-center space-x-2 mb-3">
              <input
                type="checkbox"
                checked={form.watched}
                onChange={(e) =>
                  setForm({ ...form, watched: e.target.checked })
                }
              />
              <span>Visto</span>
            </label>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="bg-gray-600 hover:bg-gray-700 px-3 py-1 rounded"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
              >
                Guardar
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
