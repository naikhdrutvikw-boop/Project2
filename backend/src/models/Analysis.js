const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  survey_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Survey',
    required: true
  },
  career_recommendations: [{
    career: String,
    match_percentage: Number,
    description: String,
    pros: [String],
    cons: [String]
  }],
  employment_stats: {
    salary_range: {
      min: Number,
      max: Number,
      currency: String
    },
    demand_level: String,
    work_life_balance: String,
    growth_prospects: String
  },
  skills_gap: [{
    skill: String,
    current_level: String,
    required_level: String,
    improvement_suggestions: [String]
  }],
  scholarships: [{
    name: String,
    provider: String,
    amount: String,
    eligibility: String,
    deadline: Date,
    link: String
  }],
  courses: [{
    title: String,
    provider: String,
    duration: String,
    cost: String,
    rating: Number,
    link: String,
    skills_covered: [String]
  }],
  dashboard_json: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
});

// Update the updated_at field before saving
analysisSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

module.exports = mongoose.model('Analysis', analysisSchema);

