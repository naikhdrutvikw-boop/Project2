const express = require('express');
const router = express.Router();
const axios = require('axios');

// Text-to-Speech endpoint using Google Translate TTS
router.get('/', async (req, res) => {
  try {
    const { lang = 'en', q } = req.query;
    
    if (!q) {
      return res.status(400).json({ 
        error: 'Text parameter (q) is required' 
      });
    }
    
    // Validate language code
    const validLanguages = ['en', 'hi', 'kn', 'ml'];
    if (!validLanguages.includes(lang)) {
      return res.status(400).json({ 
        error: 'Invalid language code. Supported: en, hi, kn, ml' 
      });
    }
    
    // Call Google Translate TTS
    const ttsUrl = `${process.env.TTS_BASE_URL}?ie=UTF-8&tl=${lang}&client=tw-ob&q=${encodeURIComponent(q)}`;
    
    const response = await axios.get(ttsUrl, {
      responseType: 'stream',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    
    // Set appropriate headers for audio response
    res.set({
      'Content-Type': 'audio/mpeg',
      'Content-Disposition': 'inline; filename="speech.mp3"',
      'Cache-Control': 'public, max-age=3600'
    });
    
    // Stream the audio response
    response.data.pipe(res);
    
  } catch (error) {
    console.error('TTS error:', error);
    res.status(500).json({ error: 'Failed to generate speech' });
  }
});

module.exports = router;

