const express = require('express');
const router = express.Router();
const History = require('../models/History');
const Analysis = require('../models/Analysis');

// Get user's analysis history
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    let history = await History.findOne({ user_id: userId });
    
    if (!history) {
      return res.json({
        success: true,
        history: {
          analysis_snapshots: [],
          last_updated: null
        }
      });
    }
    
    // Populate analysis details
    const populatedHistory = await History.findById(history._id)
      .populate('analysis_snapshots.analysis_id');
    
    res.json({
      success: true,
      history: populatedHistory
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ error: 'Failed to get history' });
  }
});

// Compare past vs current analysis
router.post('/compare', async (req, res) => {
  try {
    const { userId, currentAnalysisId, pastAnalysisId } = req.body;
    
    if (!userId || !currentAnalysisId || !pastAnalysisId) {
      return res.status(400).json({ 
        error: 'User ID, current analysis ID, and past analysis ID are required' 
      });
    }
    
    const currentAnalysis = await Analysis.findById(currentAnalysisId);
    const pastAnalysis = await Analysis.findById(pastAnalysisId);
    
    if (!currentAnalysis || !pastAnalysis) {
      return res.status(404).json({ error: 'Analysis not found' });
    }
    
    // Generate comparison insights
    const comparison = {
      growth_insights: {
        skill_improvements: compareSkills(pastAnalysis.skills_gap, currentAnalysis.skills_gap),
        career_progress: compareCareerRecommendations(
          pastAnalysis.career_recommendations, 
          currentAnalysis.career_recommendations
        ),
        time_span: {
          days: Math.floor((currentAnalysis.created_at - pastAnalysis.created_at) / (1000 * 60 * 60 * 24))
        }
      },
      current_analysis: currentAnalysis,
      past_analysis: pastAnalysis
    };
    
    res.json({
      success: true,
      comparison
    });
  } catch (error) {
    console.error('Compare history error:', error);
    res.status(500).json({ error: 'Failed to compare analyses' });
  }
});

// Helper functions for comparison
function compareSkills(pastSkills, currentSkills) {
  const improvements = [];
  
  currentSkills.forEach(currentSkill => {
    const pastSkill = pastSkills.find(ps => ps.skill === currentSkill.skill);
    if (pastSkill && currentSkill.current_level !== pastSkill.current_level) {
      improvements.push({
        skill: currentSkill.skill,
        past_level: pastSkill.current_level,
        current_level: currentSkill.current_level,
        improved: true
      });
    }
  });
  
  return improvements;
}

function compareCareerRecommendations(pastCareers, currentCareers) {
  const progress = [];
  
  currentCareers.forEach(currentCareer => {
    const pastCareer = pastCareers.find(pc => pc.career === currentCareer.career);
    if (pastCareer) {
      progress.push({
        career: currentCareer.career,
        past_match: pastCareer.match_percentage,
        current_match: currentCareer.match_percentage,
        improvement: currentCareer.match_percentage - pastCareer.match_percentage
      });
    }
  });
  
  return progress;
}

module.exports = router;

