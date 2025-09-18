const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Survey = require('../models/Survey');
const Analysis = require('../models/Analysis');
const aiService = require('../services/aiService');

// Start a new survey
router.post('/start', async (req, res) => {
  try {
    const { user_id, survey_type } = req.body;
    
    if (!user_id || !survey_type) {
      return res.status(400).json({ 
        error: 'User ID and survey type are required' 
      });
    }
    
    if (!['beginner', 'career'].includes(survey_type)) {
      return res.status(400).json({ 
        error: 'Survey type must be either "beginner" or "career"' 
      });
    }
    
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      // Return mock response when database is not connected
      const mockSurveyId = new mongoose.Types.ObjectId().toString();
      return res.json({
        success: true,
        survey_id: mockSurveyId,
        survey_type,
        message: 'Survey started successfully (offline mode)'
      });
    }
    
    const survey = new Survey({
      user_id,
      survey_type,
      questions: []
    });
    
    await survey.save();
    
    res.json({
      success: true,
      survey_id: survey._id,
      survey_type,
      message: 'Survey started successfully'
    });
  } catch (error) {
    console.error('Survey start error:', error);
    
    // If it's a MongoDB connection error, return mock response
    if (error.name === 'MongoServerError' || error.name === 'MongooseError') {
      const mockSurveyId = new mongoose.Types.ObjectId().toString();
      return res.json({
        success: true,
        survey_id: mockSurveyId,
        survey_type: req.body.survey_type,
        message: 'Survey started successfully (offline mode)'
      });
    }
    
    res.status(500).json({ error: 'Failed to start survey' });
  }
});

// Get next question (AI-powered)
router.post('/next-question', async (req, res) => {
  try {
    const { survey_id, question, answer, language = 'en' } = req.body;
    
    if (!survey_id) {
      return res.status(400).json({ 
        error: 'Survey ID is required' 
      });
    }
    
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      // Return mock questions when database is not connected
      const mockQuestions = {
        beginner: [
          "What is your qualification?",
          "What is your age?",
          "What are your interests?",
          "Do you have any disabilities?",
          "What subjects do you enjoy most?",
          "What type of work environment do you prefer?",
          "Are you more interested in technical or creative work?",
          "What are your long-term career goals?",
          "How important is work-life balance to you?",
          "What motivates you in your work?",
          "Do you prefer working independently or in teams?",
          "What skills would you like to develop?"
        ],
        career: [
          "What specific domain interests you most?",
          "What programming languages do you know?",
          "How many years of experience do you have?",
          "What type of projects have you worked on?",
          "What is your preferred work environment?",
          "How do you stay updated with technology trends?",
          "What challenges do you enjoy solving?",
          "What is your ideal company size?",
          "How important is salary vs. learning opportunities?",
          "What leadership experience do you have?",
          "How do you handle project deadlines?",
          "What are your career growth expectations?",
          "How do you prefer to learn new technologies?",
          "What is your approach to problem-solving?"
        ]
      };
      
      // Determine survey type from context (you might want to pass this in the request)
      const surveyType = req.body.survey_type || 'beginner';
      const questions = mockQuestions[surveyType] || mockQuestions.beginner;
      const questionCount = req.body.question_count || 0;
      
      if (questionCount < questions.length) {
        return res.json({
          success: true,
          next_question: questions[questionCount],
          question_count: questionCount + 1,
          is_complete: questionCount >= questions.length - 1
        });
      } else {
        return res.json({
          success: true,
          next_question: "Thank you for completing the survey!",
          question_count: questionCount + 1,
          is_complete: true
        });
      }
    }
    
    const survey = await Survey.findById(survey_id);
    if (!survey) {
      return res.status(404).json({ error: 'Survey not found' });
    }
    
    // Add question and answer to survey
    if (question && answer) {
      survey.questions.push({ question, answer });
      await survey.save();
    }
    
    // Generate next question using AI
    const nextQuestion = await aiService.generateNextQuestion(survey, language);
    
    res.json({
      success: true,
      next_question: nextQuestion,
      question_count: survey.questions.length + 1,
      is_complete: survey.questions.length >= (survey.survey_type === 'beginner' ? 12 : 14)
    });
  } catch (error) {
    console.error('Next question error:', error);
    res.status(500).json({ error: 'Failed to generate next question' });
  }
});

// Complete survey and trigger analysis
router.post('/complete', async (req, res) => {
  try {
    const { survey_id } = req.body;
    
    if (!survey_id) {
      return res.status(400).json({ error: 'Survey ID is required' });
    }
    
    const survey = await Survey.findById(survey_id);
    if (!survey) {
      return res.status(404).json({ error: 'Survey not found' });
    }
    
    // Mark survey as completed
    survey.completed = true;
    await survey.save();
    
    // Generate AI analysis
    const analysis = await aiService.generateAnalysis(survey);
    
    // Save analysis
    const analysisDoc = new Analysis({
      user_id: survey.user_id,
      survey_id: survey._id,
      ...analysis
    });
    
    await analysisDoc.save();
    
    // Update survey with analysis reference
    survey.analysis_id = analysisDoc._id;
    await survey.save();
    
    res.json({
      success: true,
      analysis_id: analysisDoc._id,
      message: 'Survey completed and analysis generated'
    });
  } catch (error) {
    console.error('Survey completion error:', error);
    res.status(500).json({ error: 'Failed to complete survey' });
  }
});

// Get survey by ID
router.get('/:id', async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id)
      .populate('analysis_id');
    
    if (!survey) {
      return res.status(404).json({ error: 'Survey not found' });
    }
    
    res.json(survey);
  } catch (error) {
    console.error('Get survey error:', error);
    res.status(500).json({ error: 'Failed to get survey' });
  }
});

module.exports = router;
