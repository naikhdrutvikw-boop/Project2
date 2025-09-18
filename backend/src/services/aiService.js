const axios = require('axios');

class AIService {
  constructor() {
    this.apiKey = process.env.OPENROUTER_API_KEY;
    this.baseURL = 'https://openrouter.ai/api/v1/chat/completions';
  }

  async callDeepSeek(messages, temperature = 0.7) {
    try {
      const response = await axios.post(this.baseURL, {
        model: 'deepseek/deepseek-r1:free',
        messages,
        temperature,
        max_tokens: 2000
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'Survey App'
        }
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('DeepSeek API error:', error.response?.data || error.message);
      throw new Error('AI service temporarily unavailable');
    }
  }

  async generateNextQuestion(survey, language = 'en') {
    const { survey_type, questions } = survey;
    
    let systemPrompt = '';
    let userPrompt = '';

    if (survey_type === 'beginner') {
      systemPrompt = `You are a career guidance counselor conducting a survey for beginners. 
      Generate the next question based on the user's previous answers. 
      The question should be relevant to career guidance and help understand the user's interests, skills, and preferences.
      Respond in ${language}. Keep questions concise and clear.`;
      
      userPrompt = `Previous Q&A pairs:\n${questions.map(q => `Q: ${q.question}\nA: ${q.answer}`).join('\n\n')}\n\nGenerate the next question:`;
    } else {
      systemPrompt = `You are a career guidance counselor conducting a specialized career survey. 
      Generate the next question based on the user's previous answers and their selected career domain.
      The question should be specific to their career field and help assess their suitability.
      Respond in ${language}. Keep questions concise and clear.`;
      
      userPrompt = `Previous Q&A pairs:\n${questions.map(q => `Q: ${q.question}\nA: ${q.answer}`).join('\n\n')}\n\nGenerate the next question:`;
    }

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ];

    const response = await this.callDeepSeek(messages);
    return response.trim();
  }

  async generateAnalysis(survey) {
    const { questions, survey_type } = survey;
    
    const systemPrompt = `You are an expert career counselor. Analyze the survey responses and provide a comprehensive career analysis.
    Return a JSON object with the following structure:
    {
      "career_recommendations": [
        {
          "career": "Career Name",
          "match_percentage": 85,
          "description": "Brief description",
          "pros": ["Pro 1", "Pro 2"],
          "cons": ["Con 1", "Con 2"]
        }
      ],
      "employment_stats": {
        "salary_range": {"min": 50000, "max": 80000, "currency": "USD"},
        "demand_level": "High/Medium/Low",
        "work_life_balance": "Good/Fair/Poor",
        "growth_prospects": "Excellent/Good/Fair"
      },
      "skills_gap": [
        {
          "skill": "Skill Name",
          "current_level": "Beginner/Intermediate/Advanced",
          "required_level": "Intermediate/Advanced/Expert",
          "improvement_suggestions": ["Suggestion 1", "Suggestion 2"]
        }
      ],
      "scholarships": [
        {
          "name": "Scholarship Name",
          "provider": "Provider",
          "amount": "Amount",
          "eligibility": "Eligibility criteria",
          "deadline": "2024-12-31",
          "link": "https://example.com"
        }
      ],
      "courses": [
        {
          "title": "Course Title",
          "provider": "Provider",
          "duration": "Duration",
          "cost": "Cost",
          "rating": 4.5,
          "link": "https://example.com",
          "skills_covered": ["Skill 1", "Skill 2"]
        }
      ]
    }`;

    const userPrompt = `Survey Type: ${survey_type}\n\nResponses:\n${questions.map(q => `Q: ${q.question}\nA: ${q.answer}`).join('\n\n')}\n\nProvide a comprehensive career analysis:`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ];

    const response = await this.callDeepSeek(messages, 0.3);
    
    try {
      // Extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No valid JSON found in response');
      }
    } catch (parseError) {
      console.error('JSON parsing error:', parseError);
      // Return default structure if parsing fails
      return {
        career_recommendations: [{
          career: "General Career Path",
          match_percentage: 70,
          description: "Based on your responses, this career path seems suitable.",
          pros: ["Good growth prospects", "Stable industry"],
          cons: ["Competitive field", "Requires continuous learning"]
        }],
        employment_stats: {
          salary_range: { min: 40000, max: 70000, currency: "USD" },
          demand_level: "Medium",
          work_life_balance: "Good",
          growth_prospects: "Good"
        },
        skills_gap: [],
        scholarships: [],
        courses: []
      };
    }
  }

  async askQuestion(question, language = 'en', previousQA = []) {
    const systemPrompt = `You are a helpful career guidance assistant. Answer the user's question about careers, education, or professional development.
    Respond in ${language}. Be informative, helpful, and encouraging.`;

    let userPrompt = question;
    if (previousQA.length > 0) {
      userPrompt = `Previous conversation:\n${previousQA.map(qa => `Q: ${qa.question}\nA: ${qa.answer}`).join('\n\n')}\n\nCurrent question: ${question}`;
    }

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ];

    return await this.callDeepSeek(messages);
  }
}

module.exports = new AIService();

