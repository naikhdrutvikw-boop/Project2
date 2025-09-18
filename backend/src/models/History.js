const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  analysis_snapshots: [{
    timestamp: {
      type: Date,
      default: Date.now
    },
    analysis_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Analysis',
      required: true
    }
  }],
  last_updated: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('History', historySchema);

