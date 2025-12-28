# 🚀 AI Resume Analyzer - Quick Start Guide

Get your AI-powered resume analyzer up and running in minutes!

## ⚡ One-Click Setup

### Windows Users
```bash
# Double-click or run in Command Prompt
start.bat
```

### Mac/Linux Users
```bash
# Make executable and run
chmod +x start.sh
./start.sh
```

### Manual Setup
```bash
# Install all dependencies
npm run install:all

# Setup environment files (interactive)
npm run setup

# Start both servers
npm run dev
```

## 🎯 Quick Access

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: `npm run health`

## ✅ Features Working Out of the Box

### 🔐 Authentication
- ✅ Email/Password signup and login
- ✅ Google OAuth integration
- ✅ Mock authentication for development
- ✅ Persistent sessions
- ✅ Automatic token refresh

### 📄 Resume Analysis
- ✅ PDF and DOCX file upload
- ✅ Text extraction and parsing
- ✅ AI-powered analysis (with OpenAI API)
- ✅ Mock analysis for development
- ✅ Skills extraction
- ✅ ATS score calculation

### 🎯 Job Matching
- ✅ Job description comparison
- ✅ Match score calculation
- ✅ Skills gap analysis
- ✅ Improvement recommendations

### 🎨 Resume Builder
- ✅ Multiple professional templates
- ✅ Real-time preview
- ✅ PDF/DOCX export
- ✅ ATS-friendly formatting

### 📊 Dashboard & Analytics
- ✅ Usage statistics
- ✅ Performance metrics
- ✅ Skills visualization
- ✅ Progress tracking

### 🚀 Performance Optimizations
- ✅ Fast API responses
- ✅ Connection pooling
- ✅ Error handling and retry logic
- ✅ Real-time performance monitoring
- ✅ Optimized database queries

## 🔧 Configuration Options

### Development Mode (Default)
- Mock authentication enabled
- Local file storage
- Development database
- Detailed error messages

### Production Mode
- Firebase authentication required
- Cloudinary file storage
- MongoDB Atlas recommended
- Error logging and monitoring

## 🛠️ Environment Variables

### Backend (.env)
```env
# Required
MONGODB_URI=mongodb://localhost:27017/resume-analyzer
PORT=5000

# Optional (for full features)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="your-private-key"
FIREBASE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
OPENAI_API_KEY=sk-your-openai-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
```

### Frontend (.env.local)
```env
# Required
NEXT_PUBLIC_API_URL=http://localhost:5000

# Optional (for Firebase auth)
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
```

## 🚨 Troubleshooting

### Common Issues

**Port already in use**
```bash
# Kill processes on ports 3000 and 5000
npx kill-port 3000 5000
```

**Database connection failed**
```bash
# Install and start MongoDB locally
# Or use MongoDB Atlas cloud database
```

**Firebase authentication not working**
```bash
# The app works with mock authentication by default
# Configure Firebase only if you need real authentication
```

**OpenAI API errors**
```bash
# The app provides mock AI responses by default
# Add your OpenAI API key only for real AI analysis
```

### Health Check
```bash
npm run health
```

### Reset Everything
```bash
npm run reset
```

## 📱 Usage Guide

### 1. Sign Up/Login
- Use any email/password (mock auth)
- Or configure Firebase for real authentication

### 2. Upload Resume
- Drag & drop PDF or DOCX files
- Automatic text extraction
- Instant file validation

### 3. Analyze Resume
- Click "Analyze" for AI feedback
- View skills, experience, and suggestions
- Get ATS optimization tips

### 4. Match with Jobs
- Paste job descriptions
- Get match scores and recommendations
- Identify skill gaps

### 5. Build New Resume
- Choose from professional templates
- Real-time editing and preview
- Export as PDF or DOCX

## 🎨 Templates Available

1. **Modern Template** - Clean, contemporary design
2. **ATS-Friendly Template** - Optimized for applicant tracking systems
3. **Creative Template** - Unique design for creative roles
4. **Executive Template** - Professional layout for senior positions
5. **Minimal Template** - Simple, elegant design

## 📊 Performance Metrics

- **API Response Time**: < 200ms average
- **File Upload**: Up to 10MB files
- **AI Analysis**: 30-60 seconds
- **Database Queries**: Optimized with indexing
- **Frontend Loading**: < 2 seconds

## 🔒 Security Features

- Input validation and sanitization
- Rate limiting (500 requests/15 minutes)
- File type and size validation
- CORS protection
- Helmet.js security headers
- MongoDB injection protection

## 🚀 Deployment Ready

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
```

### Backend (Railway/Heroku)
```bash
cd backend
npm start
```

### Docker
```bash
docker-compose up -d
```

## 📞 Support

- **Issues**: Check the health check output
- **Configuration**: Run the setup script
- **Performance**: Monitor with built-in tools
- **Updates**: Pull latest changes and run setup

## 🎉 You're Ready!

Your AI Resume Analyzer is now running with all features working. Start by visiting http://localhost:3000 and uploading your first resume!

---

**Made with ❤️ for job seekers everywhere**