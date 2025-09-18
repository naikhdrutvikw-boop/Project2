import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAccessibility } from '../contexts/AccessibilityContext';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    language: 'en'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const { speak, language } = useAccessibility();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    // Validate password length
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    const result = await register(
      formData.username, 
      formData.email, 
      formData.password, 
      formData.language
    );
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  const handleSpeak = (text) => {
    speak(text, language);
  };

  return (
    <div className="content-block" style={{ maxWidth: '400px', margin: '2rem auto' }}>
      <h2 onMouseEnter={() => handleSpeak('Create Your Account')}>Create Your Account</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username" onMouseEnter={() => handleSpeak('Username')}>
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="form-control"
            required
            onMouseEnter={() => handleSpeak('Enter your username')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" onMouseEnter={() => handleSpeak('Email')}>
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-control"
            required
            onMouseEnter={() => handleSpeak('Enter your email address')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" onMouseEnter={() => handleSpeak('Password')}>
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="form-control"
            required
            onMouseEnter={() => handleSpeak('Enter your password')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword" onMouseEnter={() => handleSpeak('Confirm Password')}>
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="form-control"
            required
            onMouseEnter={() => handleSpeak('Confirm your password')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="language" onMouseEnter={() => handleSpeak('Preferred Language')}>
            Preferred Language
          </label>
          <select
            id="language"
            name="language"
            value={formData.language}
            onChange={handleChange}
            className="form-control"
            onMouseEnter={() => handleSpeak('Select your preferred language')}
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="kn">Kannada</option>
            <option value="ml">Malayalam</option>
          </select>
        </div>

        {error && (
          <div className="error-message" onMouseEnter={() => handleSpeak(error)}>
            {error}
          </div>
        )}

        <button 
          type="submit" 
          className="btn btn-primary btn-large"
          disabled={loading}
          onMouseEnter={() => handleSpeak('Create Account')}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="mt-3 text-center">
        <p onMouseEnter={() => handleSpeak('Already have an account? Login here')}>
          Already have an account?{' '}
          <Link to="/login" onMouseEnter={() => handleSpeak('Login')}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

