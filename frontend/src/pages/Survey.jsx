import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { ArrowRight, ArrowLeft, Volume2 } from 'lucide-react';

const Survey = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { speak, language } = useAccessibility();
  
  const [survey, setSurvey] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [questionCount, setQuestionCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [surveyType, setSurveyType] = useState(type);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (!['beginner', 'career'].includes(type)) {
      navigate('/');
      return;
    }
    
    startSurvey();
  }, [type, user, navigate]);

  const startSurvey = async () => {
    try {
      setLoading(true);
      const response = await axios.post('http://localhost:5000/api/survey/start', {
        user_id: user.id,
        survey_type: type
      });
      
      if (response.data.success) {
        setSurvey(response.data);
        getNextQuestion(response.data.survey_id);
      }
    } catch (error) {
      console.error('Survey start error:', error);
      setError('Failed to start survey');
    } finally {
      setLoading(false);
    }
  };

  const getNextQuestion = async (surveyId) => {
    try {
      const response = await axios.post('http://localhost:5000/api/survey/next-question', {
        survey_id: surveyId,
        language: language,
        survey_type: surveyType,
        question_count: questionCount
      });
      
      if (response.data.success) {
        setCurrentQuestion(response.data.next_question);
        setQuestionCount(response.data.question_count);
        setIsComplete(response.data.is_complete);
        setCurrentAnswer('');
      }
    } catch (error) {
      console.error('Next question error:', error);
      setError('Failed to get next question');
    }
  };

  const submitAnswer = async () => {
    if (!currentAnswer.trim()) {
      setError('Please provide an answer');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post('http://localhost:5000/api/survey/next-question', {
        survey_id: survey._id,
        question: currentQuestion,
        answer: currentAnswer,
        language: language,
        survey_type: surveyType,
        question_count: questionCount
      });
      
      if (response.data.success) {
        setCurrentQuestion(response.data.next_question);
        setQuestionCount(response.data.question_count);
        setIsComplete(response.data.is_complete);
        setCurrentAnswer('');
        setError('');
        
        if (response.data.is_complete) {
          completeSurvey();
        }
      }
    } catch (error) {
      console.error('Submit answer error:', error);
      setError('Failed to submit answer');
    } finally {
      setLoading(false);
    }
  };

  const completeSurvey = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/survey/complete', {
        survey_id: survey._id
      });
      
      if (response.data.success) {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Complete survey error:', error);
      setError('Failed to complete survey');
    }
  };

  const handleSpeak = (text) => {
    speak(text, language);
  };

  const getProgressPercentage = () => {
    const totalQuestions = type === 'beginner' ? 12 : 14;
    return (questionCount / totalQuestions) * 100;
  };

  if (loading && !survey) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error && !survey) {
    return (
      <div className="content-block text-center">
        <h2>Error</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="survey-container">
      <div className="survey-progress">
        <div 
          className="survey-progress-bar"
          style={{ width: `${getProgressPercentage()}%` }}
        ></div>
      </div>

      <div className="question-card">
        <div className="question-header">
          <h3>Question {questionCount}</h3>
          <button 
            className="tts-button"
            onClick={() => handleSpeak(currentQuestion)}
            title="Listen to question"
          >
            <Volume2 size={16} />
          </button>
        </div>
        
        <p 
          className="question-text"
          onMouseEnter={() => handleSpeak(currentQuestion)}
        >
          {currentQuestion}
        </p>

        <div className="form-group">
          <textarea
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            className="form-control"
            rows="4"
            placeholder="Type your answer here..."
            onMouseEnter={() => handleSpeak('Type your answer here')}
          />
        </div>

        {error && (
          <div className="error-message" onMouseEnter={() => handleSpeak(error)}>
            {error}
          </div>
        )}

        <div className="question-actions">
          <button 
            className="btn btn-primary"
            onClick={submitAnswer}
            disabled={loading || !currentAnswer.trim()}
            onMouseEnter={() => handleSpeak(isComplete ? 'Complete Survey' : 'Next Question')}
          >
            {loading ? 'Processing...' : (isComplete ? 'Complete Survey' : 'Next Question')}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <style jsx>{`
        .question-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }
        
        .question-header h3 {
          color: #2BB673;
          margin: 0;
        }
        
        .question-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
        }
        
        .question-actions button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .survey-progress {
          margin-bottom: 2rem;
        }
        
        .survey-progress-bar {
          transition: width 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default Survey;
