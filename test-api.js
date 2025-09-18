const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testAPI() {
  try {
    console.log('Testing API endpoints...\n');
    
    // Test health check
    console.log('1. Testing health check...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check:', healthResponse.data);
    
    // Test login
    console.log('\n2. Testing login...');
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      username: 'demo',
      password: 'demo'
    });
    console.log('✅ Login:', loginResponse.data);
    
    // Test survey start
    console.log('\n3. Testing survey start...');
    const surveyResponse = await axios.post(`${BASE_URL}/survey/start`, {
      user_id: 'demo-user-id',
      survey_type: 'beginner'
    });
    console.log('✅ Survey start:', surveyResponse.data);
    
    console.log('\n🎉 All API tests passed!');
    
  } catch (error) {
    console.error('❌ API test failed:', error.response?.data || error.message);
  }
}

testAPI();

