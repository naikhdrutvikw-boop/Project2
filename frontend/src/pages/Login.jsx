import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAccessibility } from '../contexts/AccessibilityContext';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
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

    const result = await login(formData.username, formData.password);
    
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
      <h2 onMouseEnter={() => handleSpeak('Login to Your Account')}>Login to Your Account</h2>
      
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

        {error && (
          <div className="error-message" onMouseEnter={() => handleSpeak(error)}>
            {error}
          </div>
        )}

        <button 
          type="submit" 
          className="btn btn-primary btn-large"
          disabled={loading}
          onMouseEnter={() => handleSpeak('Login')}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <div className="mt-3 text-center">
        <p onMouseEnter={() => handleSpeak('Don\'t have an account? Register here')}>
          Don't have an account?{' '}
          <Link to="/register" onMouseEnter={() => handleSpeak('Register')}>
            Register here
          </Link>
        </p>
      </div>

      <div className="mt-3 text-center">
        <p onMouseEnter={() => handleSpeak('Demo credentials: username: demo, password: demo')}>
          <small>Demo credentials: username: demo, password: demo</small>
        </p>
      </div>
    </div>
  );
};

export default Login;

