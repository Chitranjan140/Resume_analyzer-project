# Developer Setup Guide

## 📋 Prerequisites

- Node.js 16+ 
- MongoDB 4.4+
- npm or yarn
- Git

## 🔧 Installation Steps

### 1. Clone Repository
```bash
cd "c:\Users\CHITRANJAN\OneDrive\Desktop\AI RESUME"
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname

# Authentication
JWT_SECRET=your-super-secret-key-change-this

# Firebase (optional for auth)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-email

# OpenAI (optional for AI features)
OPENAI_API_KEY=sk-your-api-key

# Application
PORT=3001
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
EOF

# Run development server
npm run dev
```

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Install date-fns if not already installed
npm install date-fns

# Create .env.local file
cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_FIREBASE_API_KEY=your-firebase-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
EOF

# Run development server
npm run dev
```

## 🗂️ Project Structure

```
AI RESUME/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── aiController.js          ✨ NEW: AI features
│   │   │   ├── resumeBuilderController.js ✨ NEW: Resume CRUD + export
│   │   │   ├── resumeController.js
│   │   │   └── userController.js
│   │   ├── models/
│   │   │   ├── ResumeBuilder.js        ✨ NEW: Resume schema
│   │   │   └── Resume.js
│   │   ├── routes/
│   │   │   ├── ai.js                  ✨ NEW: AI endpoints
│   │   │   ├── resume-builder.js      ✨ NEW: Resume endpoints
│   │   │   └── auth.js
│   │   ├── services/
│   │   │   ├── aiService.js           ✨ UPDATED: Added generation methods
│   │   │   ├── exportService.js       ✨ NEW: PDF/DOCX export
│   │   │   └── fileService.js
│   │   └── middleware/
│   │       └── auth.js
│   ├── server.js                      ✨ UPDATED: Registered new routes
│   └── package.json                   ✨ UPDATED: New dependencies
│
├── frontend/
│   ├── app/
│   │   ├── resumes/
│   │   │   └── page.tsx               ✨ NEW: Resume list page
│   │   ├── resume-maker/
│   │   │   └── [id]/
│   │   │       └── page.tsx           ✨ NEW: Resume editor
│   │   ├── ai-resume-generator/
│   │   │   └── page.tsx               ✨ NEW: AI generator page
│   │   └── ...
│   ├── components/
│   │   └── Navbar.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   ├── auth-context.tsx
│   │   └── firebase.ts
│   └── package.json
│
├── FEATURES_IMPLEMENTED.md            ✨ NEW: Feature summary
├── USER_GUIDE.md                      ✨ NEW: User documentation
└── README.md
```

## 🗄️ Database Schema

### ResumeBuilder Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,        // Reference to User
  title: String,           // Resume title
  template: String,        // Template selection
  isDraft: Boolean,        // Draft status
  isPublished: Boolean,    // Public status
  shareableLink: String,   // UUID for public sharing
  
  // Resume Content
  personalInfo: {
    fullName: String,
    email: String,
    phone: String,
    location: String,
    website: String,
    linkedIn: String
  },
  professionalSummary: String,
  workExperience: [{ jobTitle, companyName, location, startDate, endDate, description }],
  education: [{ schoolName, degree, fieldOfStudy, graduationDate, description }],
  skills: [{ skillName, proficiencyLevel }],
  projects: [{ projectName, projectLink, description }],
  certifications: [{ certificationName, issuingOrganization, issueDate }],
  languages: [{ languageName, proficiencyLevel }],
  achievements: [{ achievementTitle }],
  
  // Metadata
  resumeScore: { overall, completeness, readability, atsScore },
  analytics: { views: 0, downloads: 0, lastViewed, lastDownloaded },
  jobTitleTarget: String,
  tags: [String],
  notes: String,
  
  // Versioning
  snapshots: [{ version, content, timestamp }],
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Development Workflow

### Adding a New Feature

1. **Create Backend Model** (if needed)
   ```javascript
   // src/models/NewModel.js
   const schema = new Schema({...})
   module.exports = mongoose.model('NewModel', schema)
   ```

2. **Create Controller** 
   ```javascript
   // src/controllers/newController.js
   class NewController {
     async create(req, res) { ... }
   }
   module.exports = new NewController()
   ```

3. **Create Routes**
   ```javascript
   // src/routes/new.js
   router.post('/', controller.create)
   ```

4. **Register Routes** in `server.js`
   ```javascript
   app.use('/api/new', require('./src/routes/new'))
   ```

5. **Create Frontend Component**
   ```typescript
   // frontend/app/new/page.tsx
   export default function NewPage() { ... }
   ```

## 🧪 Testing

### Backend Testing
```bash
cd backend

# Run tests (if configured)
npm test

# Manual API testing with curl
curl -X GET http://localhost:3001/api/resume-builder \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Frontend Testing
```bash
cd frontend

# Run tests
npm test

# Build check
npm run build
```

## 📊 Common API Calls

### Create Resume
```bash
curl -X POST http://localhost:3001/api/resume-builder \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "My Resume",
    "template": "modern",
    "jobTitleTarget": "Developer"
  }'
```

### Update Resume Section
```bash
curl -X PUT http://localhost:3001/api/resume-builder/ID/section/skills \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "skills": [{"skillName": "React", "proficiencyLevel": "Advanced"}]
  }'
```

### Generate Resume
```bash
curl -X POST http://localhost:3001/api/ai/generate-resume \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "jobTitle": "Developer",
    "industry": "Technology",
    "yearsOfExperience": 5,
    "skills": "React, Node.js"
  }'
```

## 🔐 Environment Variables Reference

### Backend (.env)
```
# Database
MONGODB_URI=mongodb+srv://...

# Auth
JWT_SECRET=your-secret-key
FIREBASE_PROJECT_ID=...
FIREBASE_PRIVATE_KEY=...
FIREBASE_CLIENT_EMAIL=...

# AI
OPENAI_API_KEY=sk-...

# Server
PORT=3001
NODE_ENV=development

# Cloud Storage
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## 🐛 Debugging

### Backend Debugging
```javascript
// Enable detailed logging
console.log('[ResumBuilder]', 'Creating resume:', data)

// Use VS Code debugger
// Add breakpoint and use: npm run dev (with debugger attached)
```

### Frontend Debugging
```typescript
// Chrome DevTools
F12 // Open dev tools
// Network tab: Monitor API calls
// Console tab: Check for JS errors

// VS Code debugger
// Install "Debugger for Chrome" extension
```

## 📈 Performance Tips

1. **Database Queries**
   - Use `.lean()` for read-only queries
   - Add appropriate indexes
   - Use projection to select fields

2. **API Responses**
   - Implement pagination
   - Use field selection
   - Cache frequently accessed data

3. **Frontend**
   - Code splitting with Next.js
   - Image optimization
   - Lazy loading components

## 🚢 Deployment Checklist

- [ ] Environment variables configured
- [ ] Database backup created
- [ ] Dependencies installed
- [ ] Tests passing
- [ ] Build successful
- [ ] Error handling verified
- [ ] CORS configured
- [ ] Rate limiting enabled
- [ ] Security headers set
- [ ] Logs monitored

## 📚 Additional Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Express.js Docs](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Firebase Docs](https://firebase.google.com/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)

## ✨ New Files Added

```
✨ NEW FILES:
backend/src/models/ResumeBuilder.js
backend/src/controllers/resumeBuilderController.js
backend/src/controllers/aiController.js
backend/src/routes/resume-builder.js
backend/src/routes/ai.js
backend/src/services/exportService.js
frontend/app/resumes/page.tsx (updated)
frontend/app/resume-maker/[id]/page.tsx (updated)
frontend/app/ai-resume-generator/page.tsx (new)
FEATURES_IMPLEMENTED.md
USER_GUIDE.md
DEVELOPER_SETUP.md (this file)

✨ UPDATED FILES:
backend/server.js (added routes)
backend/package.json (added dependencies)
backend/src/services/aiService.js (added methods)
frontend/app/resumes/page.tsx (complete rewrite)
```

## 🎯 Next Development Steps

1. **Test all API endpoints** with Postman/Insomnia
2. **Verify authentication** works correctly
3. **Test export functionality** (PDF & DOCX)
4. **Test AI features** (if OpenAI key available)
5. **Verify responsive design** on mobile
6. **Performance testing** and optimization
7. **Security audit** of sensitive endpoints
8. **User acceptance testing** with real users

---

**Last Updated**: 2024
**Status**: Ready for Development ✅
