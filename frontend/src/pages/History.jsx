import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { History as HistoryIcon, TrendingUp, Calendar, BarChart3 } from 'lucide-react';

const History = () => {
  const { user } = useAuth();
  const { speak, language } = useAccessibility();
  const navigate = useNavigate();
  
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    // For demo purposes, we'll create mock history data
    // In a real app, you'd fetch this from the API
    setTimeout(() => {
      setHistory(generateMockHistory());
      setLoading(false);
    }, 1000);
  }, [user, navigate]);

  const generateMockHistory = () => {
    const now = new Date();
    return [
      {
        id: 1,
        timestamp: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
        analysis: {
          career_recommendations: [
            { career: 'Data Analyst', match_percentage: 82 },
            { career: 'Software Engineer', match_percentage: 75 },
            { career: 'Product Manager', match_percentage: 68 }
          ],
          skills_gap: [
            { skill: 'Python', current_level: 'Beginner', required_level: 'Intermediate' },
            { skill: 'SQL', current_level: 'Beginner', required_level: 'Advanced' }
          ]
        }
      },
      {
        id: 2,
        timestamp: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000), // 2 weeks ago
        analysis: {
          career_recommendations: [
            { career: 'Data Analyst', match_percentage: 78 },
            { career: 'Software Engineer', match_percentage: 72 },
            { career: 'Business Analyst', match_percentage: 65 }
          ],
          skills_gap: [
            { skill: 'Python', current_level: 'Beginner', required_level: 'Intermediate' },
            { skill: 'Excel', current_level: 'Intermediate', required_level: 'Advanced' }
          ]
        }
      },
      {
        id: 3,
        timestamp: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000), // 1 month ago
        analysis: {
          career_recommendations: [
            { career: 'Data Analyst', match_percentage: 75 },
            { career: 'Software Engineer', match_percentage: 70 },
            { career: 'Marketing Analyst', match_percentage: 62 }
          ],
          skills_gap: [
            { skill: 'Python', current_level: 'Beginner', required_level: 'Intermediate' },
            { skill: 'Statistics', current_level: 'Beginner', required_level: 'Intermediate' }
          ]
        }
      }
    ];
  };

  const handleSpeak = (text) => {
    speak(text, language);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getImprovementPercentage = (current, previous) => {
    return ((current - previous) / previous * 100).toFixed(1);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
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
    <div>
      <div className="content-block">
        <h1 onMouseEnter={() => handleSpeak('Career Analysis History')}>
          <HistoryIcon size={24} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
          Career Analysis History
        </h1>
        <p onMouseEnter={() => handleSpeak('Track your career development progress over time')}>
          Track your career development progress over time
        </p>
      </div>

      {history.length === 0 ? (
        <div className="content-block text-center">
          <h2 onMouseEnter={() => handleSpeak('No History Available')}>No History Available</h2>
          <p onMouseEnter={() => handleSpeak('Complete a survey to start tracking your progress')}>
            Complete a survey to start tracking your progress
          </p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/survey/beginner')}
            onMouseEnter={() => handleSpeak('Start Survey')}
          >
            Start Survey
          </button>
        </div>
      ) : (
        <div className="history-timeline">
          {history.map((entry, index) => (
            <div key={entry.id} className="history-entry">
              <div className="history-date">
                <Calendar size={16} style={{ marginRight: '0.5rem' }} />
                <span onMouseEnter={() => handleSpeak(formatDate(entry.timestamp))}>
                  {formatDate(entry.timestamp)}
                </span>
              </div>
              
              <div className="history-content">
                <h3 onMouseEnter={() => handleSpeak('Career Recommendations')}>
                  Career Recommendations
                </h3>
                <div className="career-matches">
                  {entry.analysis.career_recommendations.map((career, i) => (
                    <div key={i} className="career-match">
                      <span 
                        className="career-name"
                        onMouseEnter={() => handleSpeak(career.career)}
                      >
                        {career.career}
                      </span>
                      <div 
                        className="match-bar"
                        onMouseEnter={() => handleSpeak(`${career.match_percentage}% match`)}
                      >
                        <div 
                          className="match-fill"
                          style={{ width: `${career.match_percentage}%` }}
                        ></div>
                        <span className="match-percentage">{career.match_percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 onMouseEnter={() => handleSpeak('Skills Gap')}>
                  Skills Gap
                </h3>
                <div className="skills-gap">
                  {entry.analysis.skills_gap.map((skill, i) => (
                    <div key={i} className="skill-item">
                      <span 
                        className="skill-name"
                        onMouseEnter={() => handleSpeak(skill.skill)}
                      >
                        {skill.skill}
                      </span>
                      <div className="skill-levels">
                        <span 
                          className="current-level"
                          onMouseEnter={() => handleSpeak(`Current: ${skill.current_level}`)}
                        >
                          {skill.current_level}
                        </span>
                        <span className="arrow">→</span>
                        <span 
                          className="required-level"
                          onMouseEnter={() => handleSpeak(`Required: ${skill.required_level}`)}
                        >
                          {skill.required_level}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {index > 0 && (
                  <div className="progress-comparison">
                    <h4 onMouseEnter={() => handleSpeak('Progress Since Last Analysis')}>
                      <TrendingUp size={16} style={{ marginRight: '0.5rem' }} />
                      Progress Since Last Analysis
                    </h4>
                    <div className="improvements">
                      {entry.analysis.career_recommendations.map((career, i) => {
                        const previousCareer = history[index - 1].analysis.career_recommendations[i];
                        if (previousCareer) {
                          const improvement = getImprovementPercentage(career.match_percentage, previousCareer.match_percentage);
                          return (
                            <div key={i} className="improvement-item">
                              <span onMouseEnter={() => handleSpeak(`${career.career} improved by ${improvement}%`)}>
                                {career.career}: {improvement > 0 ? '+' : ''}{improvement}%
                              </span>
                            </div>
                          );
                        }
                        return null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .history-timeline {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        
        .history-entry {
          background: #FFFFFF;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .history-date {
          background: #2BB673;
          color: white;
          padding: 1rem 2rem;
          font-weight: 500;
          display: flex;
          align-items: center;
        }
        
        .history-content {
          padding: 2rem;
        }
        
        .history-content h3 {
          color: #2BB673;
          margin-bottom: 1rem;
          margin-top: 1.5rem;
        }
        
        .history-content h3:first-child {
          margin-top: 0;
        }
        
        .career-matches {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .career-match {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .career-name {
          min-width: 150px;
          font-weight: 500;
        }
        
        .match-bar {
          flex: 1;
          background: #F3F4F6;
          height: 20px;
          border-radius: 10px;
          position: relative;
          overflow: hidden;
        }
        
        .match-fill {
          background: #2BB673;
          height: 100%;
          transition: width 0.3s ease;
        }
        
        .match-percentage {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.875rem;
          font-weight: 500;
          color: #374151;
        }
        
        .skills-gap {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        
        .skill-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          background: #F9F9F9;
          border-radius: 8px;
        }
        
        .skill-name {
          font-weight: 500;
        }
        
        .skill-levels {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .current-level {
          color: #6B7280;
        }
        
        .arrow {
          color: #9CA3AF;
        }
        
        .required-level {
          color: #2BB673;
          font-weight: 500;
        }
        
        .progress-comparison {
          background: #F0FDF4;
          padding: 1.5rem;
          border-radius: 8px;
          margin-top: 1.5rem;
          border-left: 4px solid #2BB673;
        }
        
        .progress-comparison h4 {
          color: #2BB673;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
        }
        
        .improvements {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }
        
        .improvement-item {
          background: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 500;
        }
        
        @media (max-width: 768px) {
          .career-match {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
          
          .career-name {
            min-width: auto;
          }
          
          .match-bar {
            width: 100%;
          }
          
          .skill-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
          
          .skill-levels {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>
    </div>
  );
};

export default History;

