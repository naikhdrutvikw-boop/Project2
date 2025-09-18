const mongoose = require('mongoose');

const surveySchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  survey_type: {
    type: String,
    required: true,
    enum: ['beginner', 'career']
  },
  questions: [{
    question: {
      type: String,
      required: true
    },
    answer: {
      type: String,
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  completed: {
    type: Boolean,
    default: false
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  analysis_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Analysis'
  }
});

module.exports = mongoose.model('Survey', surveySchema);

