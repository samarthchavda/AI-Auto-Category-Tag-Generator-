const mongoose = require('mongoose');

const aiLogSchema = new mongoose.Schema({
  prompt: String,
  rawResponse: mongoose.Schema.Types.Mixed,
  parsedResponse: mongoose.Schema.Types.Mixed,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('AILog', aiLogSchema);
