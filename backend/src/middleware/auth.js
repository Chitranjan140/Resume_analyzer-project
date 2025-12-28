const admin = require('firebase-admin')
const User = require('../models/User')

// Initialize Firebase Admin with better error handling
let firebaseInitialized = false
try {
  if (!admin.apps.length && 
      process.env.FIREBASE_PRIVATE_KEY && 
      process.env.FIREBASE_PRIVATE_KEY !== 'YOUR_PRIVATE_KEY' &&
      process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL) {
    
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      }),
    })
    firebaseInitialized = true
    console.log('✅ Firebase Admin initialized successfully')
  } else {
    console.log('⚠️  Firebase Admin not configured, using mock authentication')
  }
} catch (error) {
  console.warn('❌ Firebase Admin initialization failed:', error.message)
  firebaseInitialized = false
}

const authenticateToken = async (req, res, next) => {
  try {
    // Handle mock authentication for development
    const isMockAuth = req.headers['x-mock-auth'] === 'true' || !firebaseInitialized
    
    if (isMockAuth) {
      const userEmail = req.headers['x-user-email'] || 'dev@example.com'
      const userName = req.headers['x-user-name'] || 'Development User'
      const firebaseUid = `mock-user-${Buffer.from(userEmail).toString('base64').slice(0, 10)}`

      try {
        // Find or create mock user
        let user = await User.findOne({ email: userEmail })
        if (!user) {
          user = new User({
            firebaseUid,
            email: userEmail,
            name: userName,
            subscription: 'free',
            usageStats: {
              resumesUploaded: 0,
              analysesPerformed: 0,
              jobMatches: 0
            }
          })
          await user.save()
        }
        
        req.user = user
        req.isMockAuth = true
        return next()
      } catch (dbError) {
        console.warn('Database error in mock auth, proceeding with temporary user:', dbError.message)
        req.user = {
          _id: 'temp-user',
          firebaseUid,
          email: userEmail,
          name: userName,
          subscription: 'free',
          usageStats: { resumesUploaded: 0, analysesPerformed: 0, jobMatches: 0 }
        }
        req.isMockAuth = true
        return next()
      }
    }

    // Real Firebase authentication
    const authHeader = req.headers.authorization
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'No valid token provided',
        code: 'NO_TOKEN'
      })
    }

    const token = authHeader.substring(7)

    try {
      // Verify Firebase token
      const decodedToken = await admin.auth().verifyIdToken(token, true)
      
      // Find or create user in database
      let user = await User.findOne({ firebaseUid: decodedToken.uid })
      if (!user) {
        user = new User({
          firebaseUid: decodedToken.uid,
          email: decodedToken.email,
          name: decodedToken.name || decodedToken.email?.split('@')[0] || 'User',
          profilePicture: decodedToken.picture,
          subscription: 'free',
          usageStats: {
            resumesUploaded: 0,
            analysesPerformed: 0,
            jobMatches: 0
          }
        })
        await user.save()
      } else {
        // Update user info if changed
        let updated = false
        if (user.email !== decodedToken.email) {
          user.email = decodedToken.email
          updated = true
        }
        if (decodedToken.name && user.name !== decodedToken.name) {
          user.name = decodedToken.name
          updated = true
        }
        if (decodedToken.picture && user.profilePicture !== decodedToken.picture) {
          user.profilePicture = decodedToken.picture
          updated = true
        }
        if (updated) {
          await user.save()
        }
      }

      req.user = user
      req.firebaseUser = decodedToken
      req.isMockAuth = false
      
      next()
    } catch (tokenError) {
      console.error('Token verification error:', tokenError.message)
      
      if (tokenError.code === 'auth/id-token-expired') {
        return res.status(401).json({
          error: 'Token Expired',
          message: 'Please sign in again',
          code: 'TOKEN_EXPIRED'
        })
      }
      
      if (tokenError.code === 'auth/id-token-revoked') {
        return res.status(401).json({
          error: 'Token Revoked',
          message: 'Please sign in again',
          code: 'TOKEN_REVOKED'
        })
      }
      
      return res.status(401).json({
        error: 'Invalid Token',
        message: 'Authentication failed',
        code: 'INVALID_TOKEN'
      })
    }
  } catch (error) {
    console.error('Authentication middleware error:', error)
    return res.status(500).json({
      error: 'Authentication Error',
      message: 'Internal authentication error',
      code: 'AUTH_ERROR'
    })
  }
}

const requireSubscription = (requiredLevel = 'free') => {
  return (req, res, next) => {
    const subscriptionLevels = {
      'free': 0,
      'premium': 1,
      'enterprise': 2
    }
    
    const userLevel = subscriptionLevels[req.user?.subscription] || 0
    const requiredLevelNum = subscriptionLevels[requiredLevel] || 0
    
    if (userLevel < requiredLevelNum) {
      return res.status(403).json({
        error: 'Subscription Required',
        message: `This feature requires ${requiredLevel} subscription`,
        currentSubscription: req.user?.subscription || 'free',
        requiredSubscription: requiredLevel,
        code: 'SUBSCRIPTION_REQUIRED'
      })
    }
    
    next()
  }
}

const checkUsageLimits = (feature) => {
  return async (req, res, next) => {
    try {
      // For now, skip usage limits (free service)
      return next()
      
      const limits = {
        free: {
          resumesUploaded: 10,
          analysesPerformed: 20,
          jobMatches: 50
        },
        premium: {
          resumesUploaded: 100,
          analysesPerformed: 200,
          jobMatches: 500
        },
        enterprise: {
          resumesUploaded: Infinity,
          analysesPerformed: Infinity,
          jobMatches: Infinity
        }
      }
      
      const userLimits = limits[req.user?.subscription] || limits.free
      const currentUsage = req.user?.usageStats?.[feature] || 0
      
      if (currentUsage >= userLimits[feature]) {
        return res.status(429).json({
          error: 'Usage Limit Exceeded',
          message: `You have reached your ${feature} limit for ${req.user?.subscription || 'free'} plan`,
          currentUsage,
          limit: userLimits[feature],
          upgradeRequired: (req.user?.subscription || 'free') === 'free',
          code: 'USAGE_LIMIT_EXCEEDED'
        })
      }
      
      next()
    } catch (error) {
      console.error('Usage limit check error:', error)
      next() // Continue on error to avoid blocking users
    }
  }
}

// Middleware to increment usage stats
const incrementUsage = (feature) => {
  return async (req, res, next) => {
    try {
      if (req.user && req.user._id && !req.isMockAuth) {
        await User.findByIdAndUpdate(
          req.user._id,
          { $inc: { [`usageStats.${feature}`]: 1 } },
          { new: true }
        )
      }
    } catch (error) {
      console.warn('Failed to increment usage stats:', error.message)
    }
    next()
  }
}

module.exports = {
  authenticateToken,
  requireSubscription,
  checkUsageLimits,
  incrementUsage,
  firebaseInitialized
}