# CareerGuide - AI-Powered Career Survey & Dashboard

A comprehensive multilingual career guidance platform with AI-powered surveys, personalized analysis, and accessibility features.

## Features

- 🤖 **AI-Powered Surveys**: Intelligent questionnaires that adapt to user responses
- 📊 **Career Analytics**: Comprehensive analysis with detailed insights and recommendations
- 🌍 **Multilingual Support**: English, Hindi, Kannada, and Malayalam
- ♿ **Accessibility Features**: TTS support, color-blind modes, screen reader compatibility
- 📈 **Progress Tracking**: Historical analysis comparison and growth insights
- 🎓 **Educational Resources**: Integrated courses and scholarships data

## Tech Stack

### Backend
- Node.js with Express
- MongoDB for data persistence
- DeepSeek AI via OpenRouter API
- Web scraping with Crawl4AI, Cheerio, Puppeteer

### Frontend
- React with Vite
- React Router for navigation
- Recharts for data visualization
- Lucide React for icons

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- OpenRouter API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project-hack
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Configuration**
   
   Create `backend/.env` file:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/careerguide
   OPENROUTER_API_KEY=your-openrouter-api-key
   TTS_BASE_URL=https://translate.google.com/translate_tts
   NODE_ENV=development
   ```

5. **Start the Application**
   
   Terminal 1 (Backend):
   ```bash
   cd backend
   npm run dev
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Survey
- `POST /api/survey/start` - Start a new survey
- `POST /api/survey/next-question` - Get next AI-generated question
- `POST /api/survey/complete` - Complete survey and trigger analysis

### AI Services
- `POST /api/ai/ask` - General AI question answering
- `POST /api/ai/analysis` - Generate career analysis

### Additional Services
- `GET /api/tts` - Text-to-speech conversion
- `GET /api/scraping/scrape` - Scrape career data
- `GET /api/history/:userId` - Get user analysis history

## Usage

### For Users
1. **Register/Login**: Create an account or use demo credentials (demo/demo)
2. **Take Survey**: Choose between beginner or career-focused surveys
3. **View Dashboard**: Explore personalized career recommendations and insights
4. **Track Progress**: Monitor your development over time in the history section

### For Developers
1. **Survey Types**: 
   - Beginner: 12 questions for career exploration
   - Career: 14 questions for specific domain analysis
2. **AI Integration**: DeepSeek R1 model via OpenRouter for intelligent responses
3. **Accessibility**: Built-in TTS, color-blind support, and screen reader compatibility

## Accessibility Features

- **Text-to-Speech**: Click the speaker icon to hear content
- **Color Modes**: Support for protanopia, deuteranopia, and tritanopia
- **Language Support**: Multiple language options with auto-detection
- **Screen Reader**: Semantic HTML and ARIA labels for compatibility

## Development

### Project Structure
```
project-hack/
├── backend/
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API endpoints
│   │   ├── services/        # Business logic
│   │   └── middleware/      # Express middleware
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React contexts
│   │   └── services/        # API services
│   └── package.json
└── docs/                    # Documentation
```

### Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.

