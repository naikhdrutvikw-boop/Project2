import { createContext, useContext, useState, useEffect } from 'react';

const AccessibilityContext = createContext();

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};

export const AccessibilityProvider = ({ children }) => {
  const [colorMode, setColorMode] = useState('default');
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    // Load settings from localStorage
    const savedColorMode = localStorage.getItem('colorMode') || 'default';
    const savedTtsEnabled = localStorage.getItem('ttsEnabled') === 'true';
    const savedLanguage = localStorage.getItem('language') || 'en';
    
    setColorMode(savedColorMode);
    setTtsEnabled(savedTtsEnabled);
    setLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    // Apply color mode to body
    document.body.className = `color-blind-${colorMode}`;
  }, [colorMode]);

  const updateColorMode = (mode) => {
    setColorMode(mode);
    localStorage.setItem('colorMode', mode);
  };

  const toggleTts = () => {
    setTtsEnabled(!ttsEnabled);
    localStorage.setItem('ttsEnabled', (!ttsEnabled).toString());
  };

  const updateLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const speak = async (text, lang = language) => {
    if (!ttsEnabled) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/tts?lang=${lang}&q=${encodeURIComponent(text)}`);
      if (response.ok) {
        const audio = new Audio();
        audio.src = URL.createObjectURL(await response.blob());
        audio.play();
      }
    } catch (error) {
      console.error('TTS error:', error);
    }
  };

  const value = {
    colorMode,
    ttsEnabled,
    language,
    updateColorMode,
    toggleTts,
    updateLanguage,
    speak
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};

