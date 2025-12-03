import axios from "axios";

// 👉 URL base do teu backend Express
// Se quiseres, podes definir REACT_APP_API_URL no .env do frontend
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

// Cria uma instância do axios com base no servidor Express
const api = axios.create({
  baseURL: `${API_URL}`,
  headers: {
    "Content-Type": "application/json",
  },
});

// ------- FUNÇÕES DE APOIO À API -------

// 📋 Obter todos os filmes
export const getAllMovies = async (params = {}) => {
  const res = await api.get("/movies", { params });
  return res.data;
};

// ➕ Adicionar um novo filme
export const addMovie = async (movieData) => {
  const res = await api.post("/movies", movieData);
  return res.data;
};

// ✏️ Editar filme
export const updateMovie = async (id, movieData) => {
  const res = await api.put(`/movies/${id}`, movieData);
  return res.data;
};

// ❌ Eliminar filme
export const deleteMovie = async (id) => {
  const res = await api.delete(`/movies/${id}`);
  return res.data;
};

// Exporta a instância base (caso precises de chamadas personalizadas)
export default api;
