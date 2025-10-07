# AI Kids Learning Platform 🤖✨

A playful and interactive learning platform designed specifically for children aged 5-12 to learn about AI through hands-on projects like creating games and websites.

## 🌟 Features

- **Child-Friendly UI**: Colorful, playful interface designed for young learners
- **Two Main Topics**: 
  - 🎮 Use AI to Make Games
  - 🌐 Use AI to Make Websites
- **Progress Tracking**: Visual progress bars and completion tracking
- **User Authentication**: Secure registration and login for children
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Express.js + TypeScript + Node.js
- **Database**: MySQL 8.0
- **Containerization**: Docker + Docker Compose
- **Authentication**: JWT tokens
- **Styling**: Tailwind CSS with custom animations

## 📋 Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Git

## 🛠️ Quick Start

### Using Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-kids-learning-platform
   ```

2. **Start all services**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Database: localhost:3306

### Local Development

1. **Install dependencies**
   ```bash
   # Root dependencies
   npm install
   
   # Server dependencies
   cd server && npm install
   
   # Client dependencies
   cd ../client && npm install
   ```

2. **Start development servers**
   ```bash
   # From root directory
   npm run dev
   ```

## 🎯 Usage

### For Children (Ages 5-12)

1. **Create Account**: Register with username, email, password, and age
2. **Choose Topic**: Select between "AI to Make Games" or "AI to Make Websites"
3. **Start Learning**: Complete lessons in order, each building on the previous
4. **Track Progress**: Watch your progress bar fill up as you complete lessons
5. **Celebrate**: Get congratulatory messages when completing lessons!

### Available Lessons

#### 🎮 Use AI to Make Games
- Hello World Game
- Moving Character
- Collecting Items
- Simple Counter

#### 🌐 Use AI to Make Websites
- Hello World Website
- Adding Colors and Styles
- Interactive Buttons
- Simple Counter Website

## 🏗️ Project Structure

```
ai-kids-learning-platform/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React contexts
│   │   ├── services/      # API services
│   │   └── types/         # TypeScript types
├── server/                # Express backend
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Custom middleware
│   │   ├── routes/        # API routes
│   │   ├── types/         # TypeScript types
│   │   └── utils/         # Utility functions
├── database/              # Database initialization
│   └── init.sql          # Database schema and seed data
├── docker-compose.yml     # Docker services configuration
└── README.md
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build the React app for production
- `npm run test` - Run all tests
- `npm run lint` - Run ESLint on all code
- `npm run lint:fix` - Fix ESLint issues automatically

### API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/topics` - Get all topics with progress
- `GET /api/topics/:id` - Get specific topic
- `GET /api/lessons/topic/:topicId` - Get lessons for a topic
- `GET /api/lessons/:lessonId` - Get specific lesson
- `POST /api/lessons/:lessonId/complete` - Mark lesson as completed

## 🎨 Design Philosophy

This platform is designed with children in mind:

- **Colorful & Playful**: Bright colors and fun animations
- **Simple Navigation**: Easy-to-understand interface
- **Encouraging Feedback**: Positive reinforcement and celebrations
- **Progress Visualization**: Clear progress indicators
- **Age-Appropriate Content**: Content tailored for ages 5-12

## 🔒 Security

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Rate limiting on API endpoints
- CORS configuration for security

## 🚀 Deployment

The application is containerized and ready for deployment on any Docker-compatible platform:

- AWS ECS
- Google Cloud Run
- Azure Container Instances
- DigitalOcean App Platform
- Heroku (with Docker support)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎉 Acknowledgments

- Designed for young AI learners
- Built with modern web technologies
- Focused on making AI education fun and accessible

---

**Made with ❤️ for young AI learners aged 5-12** 🤖✨
