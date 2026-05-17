const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
  name: { type: String, required: true },
  destination: { type: String, required: true },
  tags: [String],
  description: { type: String, required: true },
  image: { type: String, required: true },
  rating: { type: Number, required: true },
  duration: { type: String, required: true }
});

module.exports = mongoose.model('Trip', TripSchema);