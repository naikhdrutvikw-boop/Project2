{
  "meta": {
    "project": "Multilingual Career Survey & Dashboard App",
    "description": "AI-powered survey platform with beginner & advanced flows, DeepSeek API integration, MongoDB persistence, scraping engine, accessibility features, TTS, and multilingual support."
  },

  "tech_stack": {
    "backend": {
      "language": "Node.js",
      "framework": "Express",
      "database": "MongoDB",
      "auth": "JWT (future expansion)",
      "api_models": ["deepseek/deepseek-r1:free via OpenRouter"],
      "scraping_tools": ["Crawl4AI", "Cheerio", "Puppeteer/Playwright", "proxy rotation"]
    }
  },

  "environment": {
    "OPENROUTER_API_KEY": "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
",
    "MONGO_URI": "mongodb+srv://hdrutvik_db_user:<db_password>@cluster0.fyd2lq4.mongodb.net",
    "TTS_BASE_URL": "https://translate.google.com/translate_tts"
  },

  "database": {
    "collections": {
      "users": {
        "fields": {
          "_id": "ObjectId",
          "username": "String",
          "email": "String",
          "password_hash": "String",
          "language": "String (default: en)",
          "created_at": "Date"
        }
      },
      "surveys": {
        "fields": {
          "_id": "ObjectId",
          "user_id": "ObjectId",
          "survey_type": "String (beginner|career)",
          "questions": "Array of { question: String, answer: String }",
          "completed": "Boolean",
          "created_at": "Date",
          "analysis_id": "ObjectId"
        }
      },
      "analysis": {
        "fields": {
          "_id": "ObjectId",
          "user_id": "ObjectId",
          "survey_id": "ObjectId",
          "career_recommendations": "Array",
          "employment_stats": "Object",
          "skills_gap": "Array",
          "scholarships": "Array",
          "courses": "Array",
          "dashboard_json": "Object",
          "created_at": "Date",
          "updated_at": "Date"
        }
      },
      "history": {
        "fields": {
          "_id": "ObjectId",
          "user_id": "ObjectId",
          "analysis_snapshots": "Array of { timestamp: Date, analysis_id: ObjectId }",
          "last_updated": "Date"
        }
      }
    }
  },

  "api_endpoints": {
    "auth": {
      "POST /login": "Mock login (no DB yet, only frontend UI)",
      "POST /register": "Mock register (future DB storage)"
    },
    "survey": {
      "POST /survey/start": "Initialize a survey session (store type: beginner/career, user_id)",
      "POST /survey/next-question": "Accept { question, answer }, call DeepSeek API, return next question",
      "POST /survey/complete": "Mark survey completed, trigger AI analysis, save to DB"
    },
    "ai": {
      "POST /ask": "Proxy to DeepSeek model via OpenRouter. Accept { language, previousQA, newQuestion } → return response.",
      "POST /analysis": "Send all survey Q&A to DeepSeek → get career analysis JSON"
    },
    "tts": {
      "GET /tts": "Proxy to Google Translate TTS. Params: lang, q → return audio/mpeg"
    },
    "scraping": {
      "GET /scrape": "Run Crawl4AI or fallback scraper for given career_name → return structured JSON",
      "GET /dashboard/data": "Serve combined JSON for frontend dashboards"
    },
    "history": {
      "GET /history/:userId": "Return user’s past analysis dashboards",
      "POST /history/compare": "Compare past vs current dashboards, return growth insights"
    }
  },

  "middleware": {
    "logging": "morgan or custom logger",
    "rate_limiting": "express-rate-limit (protect AI endpoints)",
    "cors": "Allow frontend (http://localhost:3000)",
    "auth": "JWT middleware (future)"
  },

  "deepseek_integration": {
    "endpoint": "https://openrouter.ai/api/v1/chat/completions",
    "headers": {
      "Authorization": "Bearer ${OPENROUTER_API_KEY}",
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "Survey App"
    },
    "body_structure": {
      "model": "deepseek/deepseek-r1:free",
      "messages": [
        { "role": "user", "content": "<user question + answer + history>" }
      ]
    }
  },

  "survey_logic": {
    "beginner": {
      "predefined_questions": [
        "What is your qualification?",
        "What is your age?",
        "What are your interests?",
        "Do you have any disabilities?"
      ],
      "ai_questions": 12,
      "special_flow": "If disability=yes → scenario-based MCQs + descriptive questions"
    },
    "career": {
      "domain_selection": [
        "Data Analyst",
        "Software Engineer",
        "Teacher",
        "Civil Engineer",
        "Government Jobs",
        "Police",
        "Other"
      ],
      "ai_questions": 14,
      "flow": "User selects domain → AI generates questions based on domain"
    },
    "completion": {
      "analysis": "AI generates career analysis JSON (career path, stats, skills, scholarships, courses)",
      "storage": "Save analysis in DB under `analysis` and `history`"
    }
  },

  "analysis_dashboard": {
    "features": [
      "Career recommendations with % match",
      "Skill gap analysis",
      "Trend tracking (weekly ingest)",
      "Employment stats (salary, demand, work-life balance)",
      "Scholarships & courses integration",
      "Pros & cons of each career",
      "Accessibility (color-blind modes, TTS)"
    ],
    "live_explorer": {
      "sliders": [
        "Creativity vs Logic",
        "Money vs Impact",
        "Remote vs On-site",
        "Stress vs Work-life balance"
      ],
      "real_time_updates": true
    },
    "history_comparison": {
      "feature": "Compare past vs current dashboards",
      "insight": "Show growth rate, improved opportunities, skill progress"
    }
  },

  "accessibility": {
    "color_modes": ["default", "protanopia", "deuteranopia", "tritanopia"],
    "storage": "Persist mode in localStorage",
    "tts": {
      "global_button": true,
      "per_question_button": true,
      "auto_lang_detect": ["en", "hi", "kn", "ml"]
    }
  },

  "scraping_engine": {
    "sources": [
      "Udemy",
      "Coursera",
      "Indian scholarship portals (.gov.in)",
      "Other educational sites"
    ],
    "tools": ["Crawl4AI", "Cheerio", "Puppeteer/Playwright"],
    "proxy_rotation": {
      "file": "/work/proxies.txt",
      "logic": "rotate per request, track failures, cooldowns"
    },
    "output": "/work/output/<career_name>_all.jsonl",
    "api_endpoint": "GET /dashboard/data"
  }
}   
{ "tech":use vite,reactjs,no typescrpit,js,
  "layout": {
    "header": {
      "background": "#FFFFFF",
      "text": "#111111",
      "sections": [
        { "slot": "logo" },
        { "slot": "navigation" },
        { "slot": "actions" }
      ]
    },
    "main": {
      "background": "#F9F9F9",
      "text": "#222222",
      "sections": [
        {
          "slot": "hero",
          "background": "#FFFFFF",
          "accent": "#2BB673"
        },
        {
          "slot": "content-block",
          "background": "#FFFFFF",
          "accent": "#2BB673"
        },
        {
          "slot": "feature-grid",
          "background": "#F4F6F8",
          "accent": "#2BB673"
        },
        {
          "slot": "testimonial",
          "background": "#FFFFFF",
          "accent": "#2BB673"
        },
        {
          "slot": "gallery",
          "background": "#FFFFFF",
          "accent": "#2BB673"
        }
      ]
    },
    "footer": {
      "background": "#111111",
      "text": "#FFFFFF",
      "sections": [
        { "slot": "brand" },
        { "slot": "links" },
        { "slot": "extra" }
      ]
    }
  }
}

use vite ..react.jsx no typescript and 