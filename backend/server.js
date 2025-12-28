require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const compression = require('compression')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
const connectDB = require('./src/utils/database')
const hpp = require('hpp')
const mongoSanitize = require('express-mongo-sanitize')

// Import routes
const authRoutes = require('./src/routes/auth')
const resumeRoutes = require('./src/routes/resume')
const userRoutes = require('./src/routes/user')
const adminRoutes = require('./src/routes/admin')

const app = express()

// Connect to MongoDB with retry logic
connectDB.connectDB()

// Security middleware
app.use(helmet({
  crossOriginEmbedderPolicy: false,
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}))
app.use(compression({ level: 6, threshold: 1024 }))
app.use(hpp())
app.use(mongoSanitize())

// Optimized rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // Increased for better UX
  message: { error: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    return req.path.includes('/health') || 
           req.method === 'OPTIONS' ||
           req.path.includes('/static')
  },
  keyGenerator: (req) => {
    return req.ip || req.connection.remoteAddress || 'unknown'
  }
})
app.use('/api/', limiter)

// Enhanced CORS configuration
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = process.env.NODE_ENV === 'production' 
      ? ['https://your-domain.com', 'https://your-domain.vercel.app'] 
      : ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://0.0.0.0:3000']
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-mock-auth', 'x-user-email', 'x-user-name']
}))

// Body parsing middleware with optimization
app.use(express.json({ 
  limit: '10mb',
  verify: (req, res, buf) => {
    req.rawBody = buf
  }
}))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Enhanced logging
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('combined'))
} else {
  app.use(morgan('common'))
}

// Enhanced health check
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.version,
    environment: process.env.NODE_ENV
  })
})

// API status endpoint
app.get('/api/status', (req, res) => {
  res.status(200).json({
    api: 'AI Resume Analyzer',
    version: '1.0.0',
    status: 'operational',
    timestamp: new Date().toISOString()
  })
})

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/resume', resumeRoutes)
app.use('/api/user', userRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/resume-builder', require('./src/routes/resume-builder'))
app.use('/api/ai', require('./src/routes/ai'))
app.use('/api/export', require('./src/routes/export'))
// Payment API removed - free service

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      message: err.message
    })
  }
  
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Invalid token'
    })
  }
  
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'production' 
      ? 'Something went wrong' 
      : err.message
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource was not found'
  })
})

const PORT = process.env.PORT || 5000

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully')
  process.exit(0)
})

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully')
  process.exit(0)
})

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`)
  console.log(`📊 Environment: ${process.env.NODE_ENV}`)
  console.log(`🔥 Firebase: ${process.env.FIREBASE_PROJECT_ID ? 'Configured' : 'Mock Mode'}`)
  console.log(`🤖 OpenAI: ${process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-placeholder-key-for-development' ? 'Configured' : 'Mock Mode'}`)
})

// Increase server timeout for large file uploads
server.timeout = 300000 // 5 minutes