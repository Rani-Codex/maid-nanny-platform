const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['Maid', 'Nanny'], required: true },
  phone: { type: String, required: true },
  address: { type: String },
  experience: { type: Number, default: 0 }, // years
  skills: [{ type: String }],
  hourlyRate: { type: Number, required: true },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Worker', workerSchema);
