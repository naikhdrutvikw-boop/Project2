import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, BookOpen, Award, Target, Volume2 } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
  const { user } = useAuth();
  const { speak, language } = useAccessibility();
  const navigate = useNavigate();
  
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    // For demo purposes, we'll create mock data
    // In a real app, you'd fetch this from the API
    setTimeout(() => {
      setAnalysis(generateMockAnalysis());
      setLoading(false);
    }, 1000);
  }, [user, navigate]);

  const generateMockAnalysis = () => {
    return {
      career_recommendations: [
        {
          career: 'Data Analyst',
          match_percentage: 85,
          description: 'Perfect match based on your analytical skills and interest in data.',
          pros: ['High demand', 'Good salary', 'Remote work options'],
          cons: ['Requires continuous learning', 'Can be repetitive']
        },
        {
          career: 'Software Engineer',
          match_percentage: 78,
          description: 'Strong match with your problem-solving abilities.',
          pros: ['Excellent growth prospects', 'Creative work', 'High salary'],
          cons: ['Long hours', 'Constant technology changes']
        },
        {
          career: 'Product Manager',
          match_percentage: 72,
          description: 'Good match for your leadership and communication skills.',
          pros: ['Strategic role', 'Good work-life balance', 'High impact'],
          cons: ['High responsibility', 'Requires business knowledge']
        }
      ],
      employment_stats: {
        salary_range: { min: 60000, max: 120000, currency: 'USD' },
        demand_level: 'High',
        work_life_balance: 'Good',
        growth_prospects: 'Excellent'
      },
      skills_gap: [
        {
          skill: 'Python Programming',
          current_level: 'Beginner',
          required_level: 'Intermediate',
          improvement_suggestions: ['Take Python course', 'Build projects', 'Practice daily']
        },
        {
          skill: 'Data Visualization',
          current_level: 'Beginner',
          required_level: 'Advanced',
          improvement_suggestions: ['Learn Tableau', 'Practice with real data', 'Take visualization course']
        },
        {
          skill: 'SQL',
          current_level: 'Intermediate',
          required_level: 'Advanced',
          improvement_suggestions: ['Advanced SQL course', 'Practice complex queries', 'Learn optimization']
        }
      ],
      scholarships: [
        {
          name: 'Tech Career Scholarship',
          provider: 'Tech Foundation',
          amount: '$5,000',
          eligibility: 'Students pursuing tech careers',
          deadline: '2024-12-31',
          link: 'https://example.com/scholarship1'
        },
        {
          name: 'Data Science Grant',
          provider: 'Data Institute',
          amount: '$3,000',
          eligibility: 'Data science students',
          deadline: '2024-11-30',
          link: 'https://example.com/scholarship2'
        }
      ],
      courses: [
        {
          title: 'Complete Python Bootcamp',
          provider: 'Udemy',
          duration: '40 hours',
          cost: '$89.99',
          rating: 4.6,
          link: 'https://example.com/course1',
          skills_covered: ['Python', 'Data Analysis', 'Pandas']
        },
        {
          title: 'Data Science Specialization',
          provider: 'Coursera',
          duration: '6 months',
          cost: '$49/month',
          rating: 4.7,
          link: 'https://example.com/course2',
          skills_covered: ['Machine Learning', 'Statistics', 'R Programming']
        }
      ]
    };
  };

  const handleSpeak = (text) => {
    speak(text, language);
  };

  const COLORS = ['#2BB673', '#22995a', '#1e7a4f'];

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
        <h1 onMouseEnter={() => handleSpeak('Career Analysis Dashboard')}>
          Career Analysis Dashboard
        </h1>
        <p onMouseEnter={() => handleSpeak('Your personalized career insights and recommendations')}>
          Your personalized career insights and recommendations
        </p>
      </div>

      {/* Career Recommendations */}
      <div className="content-block">
        <h2 onMouseEnter={() => handleSpeak('Career Recommendations')}>
          <Target size={24} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
          Career Recommendations
        </h2>
        <div className="dashboard-grid">
          {analysis.career_recommendations.map((career, index) => (
            <div key={index} className="dashboard-card">
              <div className="career-header">
                <h3 onMouseEnter={() => handleSpeak(career.career)}>{career.career}</h3>
                <div className="match-percentage" onMouseEnter={() => handleSpeak(`${career.match_percentage}% match`)}>
                  {career.match_percentage}% match
                </div>
              </div>
              <p onMouseEnter={() => handleSpeak(career.description)}>{career.description}</p>
              
              <div className="pros-cons">
                <div className="pros">
                  <h4 onMouseEnter={() => handleSpeak('Pros')}>Pros:</h4>
                  <ul>
                    {career.pros.map((pro, i) => (
                      <li key={i} onMouseEnter={() => handleSpeak(pro)}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div className="cons">
                  <h4 onMouseEnter={() => handleSpeak('Cons')}>Cons:</h4>
                  <ul>
                    {career.cons.map((con, i) => (
                      <li key={i} onMouseEnter={() => handleSpeak(con)}>{con}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Gap Analysis */}
      <div className="content-block">
        <h2 onMouseEnter={() => handleSpeak('Skills Gap Analysis')}>
          <TrendingUp size={24} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
          Skills Gap Analysis
        </h2>
        <div className="skills-gap">
          {analysis.skills_gap.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-header">
                <h4 onMouseEnter={() => handleSpeak(skill.skill)}>{skill.skill}</h4>
                <div className="skill-levels">
                  <span className="current-level" onMouseEnter={() => handleSpeak(`Current: ${skill.current_level}`)}>
                    Current: {skill.current_level}
                  </span>
                  <span className="required-level" onMouseEnter={() => handleSpeak(`Required: ${skill.required_level}`)}>
                    Required: {skill.required_level}
                  </span>
                </div>
              </div>
              <div className="improvement-suggestions">
                <h5 onMouseEnter={() => handleSpeak('Improvement Suggestions')}>Improvement Suggestions:</h5>
                <ul>
                  {skill.improvement_suggestions.map((suggestion, i) => (
                    <li key={i} onMouseEnter={() => handleSpeak(suggestion)}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Employment Stats */}
      <div className="content-block">
        <h2 onMouseEnter={() => handleSpeak('Employment Statistics')}>
          Employment Statistics
        </h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h4 onMouseEnter={() => handleSpeak('Salary Range')}>Salary Range</h4>
            <p onMouseEnter={() => handleSpeak(`$${analysis.employment_stats.salary_range.min.toLocaleString()} - $${analysis.employment_stats.salary_range.max.toLocaleString()}`)}>
              ${analysis.employment_stats.salary_range.min.toLocaleString()} - ${analysis.employment_stats.salary_range.max.toLocaleString()}
            </p>
          </div>
          <div className="stat-card">
            <h4 onMouseEnter={() => handleSpeak('Demand Level')}>Demand Level</h4>
            <p onMouseEnter={() => handleSpeak(analysis.employment_stats.demand_level)}>
              {analysis.employment_stats.demand_level}
            </p>
          </div>
          <div className="stat-card">
            <h4 onMouseEnter={() => handleSpeak('Work-Life Balance')}>Work-Life Balance</h4>
            <p onMouseEnter={() => handleSpeak(analysis.employment_stats.work_life_balance)}>
              {analysis.employment_stats.work_life_balance}
            </p>
          </div>
          <div className="stat-card">
            <h4 onMouseEnter={() => handleSpeak('Growth Prospects')}>Growth Prospects</h4>
            <p onMouseEnter={() => handleSpeak(analysis.employment_stats.growth_prospects)}>
              {analysis.employment_stats.growth_prospects}
            </p>
          </div>
        </div>
      </div>

      {/* Courses and Scholarships */}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3 onMouseEnter={() => handleSpeak('Recommended Courses')}>
            <BookOpen size={20} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
            Recommended Courses
          </h3>
          {analysis.courses.map((course, index) => (
            <div key={index} className="course-item">
              <h4 onMouseEnter={() => handleSpeak(course.title)}>{course.title}</h4>
              <p onMouseEnter={() => handleSpeak(`${course.provider} - ${course.duration} - ${course.cost}`)}>
                {course.provider} - {course.duration} - {course.cost}
              </p>
              <div className="course-rating" onMouseEnter={() => handleSpeak(`${course.rating} stars`)}>
                {'★'.repeat(Math.floor(course.rating))}{'☆'.repeat(5 - Math.floor(course.rating))} {course.rating}
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-card">
          <h3 onMouseEnter={() => handleSpeak('Available Scholarships')}>
            <Award size={20} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
            Available Scholarships
          </h3>
          {analysis.scholarships.map((scholarship, index) => (
            <div key={index} className="scholarship-item">
              <h4 onMouseEnter={() => handleSpeak(scholarship.name)}>{scholarship.name}</h4>
              <p onMouseEnter={() => handleSpeak(`${scholarship.provider} - ${scholarship.amount}`)}>
                {scholarship.provider} - {scholarship.amount}
              </p>
              <p onMouseEnter={() => handleSpeak(`Deadline: ${scholarship.deadline}`)}>
                Deadline: {scholarship.deadline}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .career-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }
        
        .match-percentage {
          background: #2BB673;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-weight: bold;
        }
        
        .pros-cons {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .pros h4, .cons h4 {
          color: #2BB673;
          margin-bottom: 0.5rem;
        }
        
        .pros ul, .cons ul {
          list-style: none;
          padding: 0;
        }
        
        .pros li {
          color: #059669;
          margin-bottom: 0.25rem;
        }
        
        .cons li {
          color: #DC2626;
          margin-bottom: 0.25rem;
        }
        
        .skills-gap {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .skill-item {
          background: #F9F9F9;
          padding: 1.5rem;
          border-radius: 8px;
          border-left: 4px solid #2BB673;
        }
        
        .skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }
        
        .skill-levels {
          display: flex;
          gap: 1rem;
        }
        
        .current-level {
          color: #6B7280;
        }
        
        .required-level {
          color: #2BB673;
          font-weight: bold;
        }
        
        .improvement-suggestions h5 {
          color: #374151;
          margin-bottom: 0.5rem;
        }
        
        .improvement-suggestions ul {
          list-style: disc;
          padding-left: 1.5rem;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }
        
        .stat-card {
          background: #F9F9F9;
          padding: 1.5rem;
          border-radius: 8px;
          text-align: center;
        }
        
        .stat-card h4 {
          color: #2BB673;
          margin-bottom: 0.5rem;
        }
        
        .stat-card p {
          font-size: 1.25rem;
          font-weight: bold;
          color: #111111;
        }
        
        .course-item, .scholarship-item {
          background: #F9F9F9;
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
        }
        
        .course-item:last-child, .scholarship-item:last-child {
          margin-bottom: 0;
        }
        
        .course-rating {
          color: #F59E0B;
          font-size: 1.1rem;
        }
        
        @media (max-width: 768px) {
          .pros-cons {
            grid-template-columns: 1fr;
          }
          
          .skill-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
          
          .skill-levels {
            flex-direction: column;
            gap: 0.25rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;

