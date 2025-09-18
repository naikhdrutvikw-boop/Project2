import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Menu, X, Volume2, VolumeX, Settings } from 'lucide-react';

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAccessibilityMenu, setShowAccessibilityMenu] = useState(false);
  const { user, logout } = useAuth();
  const { ttsEnabled, toggleTts, colorMode, updateColorMode, language, updateLanguage } = useAccessibility();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <Link to="/">CareerGuide</Link>
        </div>
        
        <nav className="navigation">
          <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>Dashboard</Link>
              <Link to="/history" className={isActive('/history') ? 'active' : ''}>History</Link>
            </>
          ) : (
            <>
              <Link to="/login" className={isActive('/login') ? 'active' : ''}>Login</Link>
              <Link to="/register" className={isActive('/register') ? 'active' : ''}>Register</Link>
            </>
          )}
        </nav>

        <div className="actions">
          <button 
            className="tts-button"
            onClick={toggleTts}
            title={ttsEnabled ? 'Disable TTS' : 'Enable TTS'}
          >
            {ttsEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          
          <div className="accessibility-menu">
            <button 
              className="btn btn-secondary"
              onClick={() => setShowAccessibilityMenu(!showAccessibilityMenu)}
            >
              <Settings size={16} />
            </button>
            
            {showAccessibilityMenu && (
              <div className="accessibility-dropdown">
                <div className="dropdown-item">
                  <label>Color Mode:</label>
                  <select 
                    value={colorMode} 
                    onChange={(e) => updateColorMode(e.target.value)}
                  >
                    <option value="default">Default</option>
                    <option value="protanopia">Protanopia</option>
                    <option value="deuteranopia">Deuteranopia</option>
                    <option value="tritanopia">Tritanopia</option>
                  </select>
                </div>
                
                <div className="dropdown-item">
                  <label>Language:</label>
                  <select 
                    value={language} 
                    onChange={(e) => updateLanguage(e.target.value)}
                  >
                    <option value="en">English</option>
                    <option value="hi">Hindi</option>
                    <option value="kn">Kannada</option>
                    <option value="ml">Malayalam</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {user && (
            <div className="user-menu">
              <span>Welcome, {user.username}</span>
              <button 
                className="btn btn-secondary"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          )}
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {isMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
              <Link to="/history" onClick={() => setIsMenuOpen(false)}>History</Link>
              <button onClick={() => { logout(); setIsMenuOpen(false); }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setIsMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}

      <main className="main">
        {children}
      </main>

      <footer className="footer">
        <p>&copy; 2024 CareerGuide. All rights reserved.</p>
      </footer>

      <style jsx>{`
        .app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        .active {
          color: #2BB673 !important;
          font-weight: 600;
        }
        
        .accessibility-menu {
          position: relative;
        }
        
        .accessibility-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          background: white;
          border: 1px solid #E5E7EB;
          border-radius: 8px;
          padding: 1rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          z-index: 1000;
          min-width: 200px;
        }
        
        .dropdown-item {
          margin-bottom: 1rem;
        }
        
        .dropdown-item:last-child {
          margin-bottom: 0;
        }
        
        .dropdown-item label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }
        
        .dropdown-item select {
          width: 100%;
          padding: 0.5rem;
          border: 1px solid #D1D5DB;
          border-radius: 4px;
        }
        
        .user-menu {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
        }
        
        .mobile-menu {
          display: none;
          background: white;
          padding: 1rem;
          border-top: 1px solid #E5E7EB;
        }
        
        .mobile-menu a, .mobile-menu button {
          display: block;
          padding: 0.5rem 0;
          text-decoration: none;
          color: #111111;
          background: none;
          border: none;
          cursor: pointer;
          width: 100%;
          text-align: left;
        }
        
        @media (max-width: 768px) {
          .navigation {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
          
          .mobile-menu {
            display: block;
          }
          
          .user-menu span {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Layout;

