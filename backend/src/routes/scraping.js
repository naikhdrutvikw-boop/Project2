const express = require('express');
const router = express.Router();
const scrapingService = require('../services/scrapingService');

// Scrape career data
router.get('/scrape', async (req, res) => {
  try {
    const { career_name } = req.query;
    
    if (!career_name) {
      return res.status(400).json({ 
        error: 'Career name parameter is required' 
      });
    }
    
    const data = await scrapingService.scrapeCareerData(career_name);
    
    res.json({
      success: true,
      career_name,
      data
    });
  } catch (error) {
    console.error('Scraping error:', error);
    res.status(500).json({ error: 'Failed to scrape data' });
  }
});

// Get dashboard data (combined from various sources)
router.get('/dashboard/data', async (req, res) => {
  try {
    const { career_name } = req.query;
    
    if (!career_name) {
      return res.status(400).json({ 
        error: 'Career name parameter is required' 
      });
    }
    
    const dashboardData = await scrapingService.getDashboardData(career_name);
    
    res.json({
      success: true,
      career_name,
      dashboard_data: dashboardData
    });
  } catch (error) {
    console.error('Dashboard data error:', error);
    res.status(500).json({ error: 'Failed to get dashboard data' });
  }
});

module.exports = router;

