import { Link } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { BookOpen, Users, BarChart3, Globe } from 'lucide-react';

const Home = () => {
  const { speak, language } = useAccessibility();

  const features = [
    {
      icon: <BookOpen size={48} />,
      title: 'AI-Powered Surveys',
      description: 'Get personalized career guidance through intelligent questionnaires that adapt to your responses.',
      action: 'Start Survey'
    },
    {
      icon: <BarChart3 size={48} />,
      title: 'Career Analytics',
      description: 'Comprehensive analysis of your career prospects with detailed insights and recommendations.',
      action: 'View Dashboard'
    },
    {
      icon: <Users size={48} />,
      title: 'Multilingual Support',
      description: 'Access career guidance in multiple languages including English, Hindi, Kannada, and Malayalam.',
      action: 'Choose Language'
    },
    {
      icon: <Globe size={48} />,
      title: 'Accessibility Features',
      description: 'Inclusive design with TTS support, color-blind modes, and screen reader compatibility.',
      action: 'Learn More'
    }
  ];

  const handleSpeak = (text) => {
    speak(text, language);
  };

  return (
    <div>
      <section className="hero">
        <h1 onMouseEnter={() => handleSpeak('Welcome to CareerGuide')}>
          Welcome to CareerGuide
        </h1>
        <p onMouseEnter={() => handleSpeak('Your AI-powered career companion for personalized guidance and insights')}>
          Your AI-powered career companion for personalized guidance and insights
        </p>
        <div className="hero-actions">
          <Link 
            to="/survey/beginner" 
            className="btn btn-primary btn-large"
            onMouseEnter={() => handleSpeak('Start Beginner Survey')}
          >
            Start Beginner Survey
          </Link>
          <Link 
            to="/survey/career" 
            className="btn btn-secondary btn-large"
            onMouseEnter={() => handleSpeak('Start Career Survey')}
          >
            Start Career Survey
          </Link>
        </div>
      </section>

      <section className="feature-grid">
        <h2 onMouseEnter={() => handleSpeak('Key Features')}>Key Features</h2>
        <div className="features">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card"
              onMouseEnter={() => handleSpeak(feature.title)}
            >
              <div className="feature-icon" style={{ color: '#2BB673', marginBottom: '1rem' }}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <button 
                className="btn btn-primary"
                onMouseEnter={() => handleSpeak(feature.action)}
              >
                {feature.action}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="content-block">
        <h2 onMouseEnter={() => handleSpeak('How It Works')}>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3 onMouseEnter={() => handleSpeak('Take Our Survey')}>Take Our Survey</h3>
              <p>Answer our AI-powered questions designed to understand your interests, skills, and career aspirations.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3 onMouseEnter={() => handleSpeak('Get AI Analysis')}>Get AI Analysis</h3>
              <p>Our advanced AI analyzes your responses to provide personalized career recommendations and insights.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3 onMouseEnter={() => handleSpeak('Explore Your Dashboard')}>Explore Your Dashboard</h3>
              <p>View detailed career analytics, skill gaps, courses, scholarships, and track your progress over time.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .steps {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 600px;
          margin: 0 auto;
        }
        
        .step {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }
        
        .step-number {
          background: #2BB673;
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          flex-shrink: 0;
        }
        
        .step-content h3 {
          margin-bottom: 0.5rem;
          color: #111111;
        }
        
        .step-content p {
          color: #666666;
        }
        
        @media (max-width: 768px) {
          .hero-actions {
            flex-direction: column;
            align-items: center;
          }
          
          .step {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;

