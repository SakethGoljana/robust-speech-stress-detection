const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  fileName: {
    type: String,
    required: true
  },
  prediction: {
    type: String,
    enum: ['Stressed', 'Not Stressed'],
    required: true
  },
  confidenceScore: {
    type: Number,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Prediction', predictionSchema);
