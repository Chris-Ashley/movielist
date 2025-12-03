// server.js
require('dotenv').config();
const express = require('express');
const next = require('next');
const cors = require('cors');
const connectDB = require('./lib/Mongodb');
const Movie = require('./models/movie'); // ⚠️ Corrigido: "Movie" com M maiúsculo

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();


app.prepare().then(() => {
  const server = express();

  // Middlewares
  server.use(cors());
  server.use(express.json());

  // -----------------------------
  // 🧩 ROTAS BACKEND / API
  // -----------------------------

  // ➕ POST /api/movies
  server.post('/api/movies', async (req, res) => {
    try {
      const movie = await Movie.create(req.body);
      res.status(201).json(movie);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // 📋 GET /api/movies
  server.get('/api/movies', async (req, res) => {
    try {
      const { watched, sortBy, order } = req.query;
      const filter = {};
      const sort = {};

      if (watched === 'true' || watched === 'false') {
        filter.watched = watched === 'true';
      }

      if (sortBy) {
        sort[sortBy] = order === 'desc' ? -1 : 1;
      }

      const movies = await Movie.find(filter).sort(sort);
      res.json(movies);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // ✏️ PUT /api/movies/:id
  server.put('/api/movies/:id', async (req, res) => {
    try {
      const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(movie);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // ❌ DELETE /api/movies/:id
  server.delete('/api/movies/:id', async (req, res) => {
    try {
      await Movie.findByIdAndDelete(req.params.id);
      res.json({ message: 'Filme eliminado com sucesso!' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // -----------------------------
  // 🎬 FRONTEND (Next.js)
  // -----------------------------
  // ⚠️ Express 5 não aceita '*' — usa regex /.*/ em vez disso
  server.all(/.*/, (req, res) => handle(req, res));
   // 🔗 Conecta ao MongoDB Atlas
connectDB();
  // -----------------------------
  // 🚀 INICIAR SERVIDOR
  // -----------------------------
  const PORT = process.env.PORT || 3000;
  server.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`🔥 Servidor a correr em http://localhost:${PORT}`);
 

  });
});
