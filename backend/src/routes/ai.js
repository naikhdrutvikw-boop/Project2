const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

// General AI question endpoint
router.post('/ask', async (req, res) => {
  try {
    const { language = 'en', previousQA = [], newQuestion } = req.body;
    
    if (!newQuestion) {
      return res.status(400).json({ 
        error: 'Question is required' 
      });
    }
    
    const response = await aiService.askQuestion(newQuestion, language, previousQA);
    
    res.json({
      success: true,
      response,
      language
    });
  } catch (error) {
    console.error('AI ask error:', error);
    res.status(500).json({ error: 'Failed to process question' });
  }
});

// Analysis endpoint
router.post('/analysis', async (req, res) => {
  try {
    const { surveyData, language = 'en' } = req.body;
    
    if (!surveyData || !surveyData.questions) {
      return res.status(400).json({ 
        error: 'Survey data with questions is required' 
      });
    }
    
    // Create a mock survey object for analysis
    const mockSurvey = {
      survey_type: surveyData.survey_type || 'career',
      questions: surveyData.questions
    };
    
    const analysis = await aiService.generateAnalysis(mockSurvey);
    
    res.json({
      success: true,
      analysis,
      language
    });
  } catch (error) {
    console.error('AI analysis error:', error);
    res.status(500).json({ error: 'Failed to generate analysis' });
  }
});

module.exports = router;

