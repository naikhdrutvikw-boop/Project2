const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

// Mock login endpoint (no DB storage yet)
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ 
        error: 'Username and password are required' 
      });
    }
    
    // Mock authentication - in production, verify against database
    if (username === 'demo' && password === 'demo') {
      res.json({
        success: true,
        message: 'Login successful',
        user: {
          id: new mongoose.Types.ObjectId().toString(),
          username: 'demo',
          email: 'demo@example.com',
          language: 'en'
        }
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Mock register endpoint (future DB storage)
router.post('/register', (req, res) => {
  try {
    const { username, email, password, language = 'en' } = req.body;
    
    if (!username || !email || !password) {
      return res.status(400).json({ 
        error: 'Username, email, and password are required' 
      });
    }
    
    // Mock registration - in production, hash password and save to DB
    res.json({
      success: true,
      message: 'Registration successful',
      user: {
        id: new mongoose.Types.ObjectId().toString(),
        username,
        email,
        language
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

module.exports = router;
