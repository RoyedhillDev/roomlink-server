// models/Room.js
const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  price: Number,
  images: [String],
  available: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model('Room', roomSchema);
