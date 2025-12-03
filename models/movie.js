const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: Number,
  genre: String,
  watched: { type: Boolean, default: false },
  rating: { type: Number, min: 1, max: 10 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Movie || mongoose.model('Movie', MovieSchema);
