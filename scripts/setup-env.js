const fs = require('fs')
const path = require('path')
const readline = require('readline')

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function question(prompt) {
  return new Promise(resolve => {
    rl.question(prompt, resolve)
  })
}

async function setupBackendEnv() {
  log('\n🔧 Setting up Backend Environment', 'blue')
  
  const envPath = path.join('backend', '.env')
  const examplePath = path.join('backend', '.env.example')
  
  if (fs.existsSync(envPath)) {
    const overwrite = await question('Backend .env already exists. Overwrite? (y/N): ')
    if (overwrite.toLowerCase() !== 'y') {
      log('Skipping backend environment setup', 'yellow')
      return
    }
  }
  
  let envContent = ''
  
  if (fs.existsSync(examplePath)) {
    envContent = fs.readFileSync(examplePath, 'utf8')
  } else {
    envContent = `# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/resume-analyzer

# Firebase Admin
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=

# OpenAI
OPENAI_API_KEY=

# Cloudinary (Optional)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Security
JWT_SECRET=your-jwt-secret-key-12345
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
`
  }
  
  log('\nConfiguring backend environment variables...', 'cyan')
  
  // MongoDB
  const mongoUri = await question('MongoDB URI (press Enter for default): ')
  if (mongoUri.trim()) {
    envContent = envContent.replace(/MONGODB_URI=.*/, `MONGODB_URI=${mongoUri}`)
  }
  
  // Firebase
  const useFirebase = await question('Configure Firebase? (y/N): ')
  if (useFirebase.toLowerCase() === 'y') {
    const projectId = await question('Firebase Project ID: ')
    const privateKey = await question('Firebase Private Key (paste the full key): ')
    const clientEmail = await question('Firebase Client Email: ')
    
    envContent = envContent.replace(/FIREBASE_PROJECT_ID=.*/, `FIREBASE_PROJECT_ID=${projectId}`)
    envContent = envContent.replace(/FIREBASE_PRIVATE_KEY=.*/, `FIREBASE_PRIVATE_KEY="${privateKey}"`)
    envContent = envContent.replace(/FIREBASE_CLIENT_EMAIL=.*/, `FIREBASE_CLIENT_EMAIL=${clientEmail}`)
  }
  
  // OpenAI
  const useOpenAI = await question('Configure OpenAI API? (y/N): ')
  if (useOpenAI.toLowerCase() === 'y') {
    const apiKey = await question('OpenAI API Key: ')
    envContent = envContent.replace(/OPENAI_API_KEY=.*/, `OPENAI_API_KEY=${apiKey}`)
  }
  
  fs.writeFileSync(envPath, envContent)
  log('✅ Backend environment configured', 'green')
}

async function setupFrontendEnv() {
  log('\n🎨 Setting up Frontend Environment', 'blue')
  
  const envPath = path.join('frontend', '.env.local')
  
  if (fs.existsSync(envPath)) {
    const overwrite = await question('Frontend .env.local already exists. Overwrite? (y/N): ')
    if (overwrite.toLowerCase() !== 'y') {
      log('Skipping frontend environment setup', 'yellow')
      return
    }
  }
  
  let envContent = `# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Performance Settings
NEXT_PUBLIC_ENABLE_ANALYTICS=false
NEXT_PUBLIC_ENABLE_PERFORMANCE_MONITORING=true
`
  
  log('\nConfiguring frontend environment variables...', 'cyan')
  
  // API URL
  const apiUrl = await question('API URL (press Enter for default): ')
  if (apiUrl.trim()) {
    envContent = envContent.replace(/NEXT_PUBLIC_API_URL=.*/, `NEXT_PUBLIC_API_URL=${apiUrl}`)
  }
  
  // Firebase
  const useFirebase = await question('Configure Firebase for frontend? (y/N): ')
  if (useFirebase.toLowerCase() === 'y') {
    const apiKey = await question('Firebase API Key: ')
    const authDomain = await question('Firebase Auth Domain: ')
    const projectId = await question('Firebase Project ID: ')
    const storageBucket = await question('Firebase Storage Bucket: ')
    const messagingSenderId = await question('Firebase Messaging Sender ID: ')
    const appId = await question('Firebase App ID: ')
    
    envContent = envContent.replace(/NEXT_PUBLIC_FIREBASE_API_KEY=.*/, `NEXT_PUBLIC_FIREBASE_API_KEY=${apiKey}`)
    envContent = envContent.replace(/NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=.*/, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=${authDomain}`)
    envContent = envContent.replace(/NEXT_PUBLIC_FIREBASE_PROJECT_ID=.*/, `NEXT_PUBLIC_FIREBASE_PROJECT_ID=${projectId}`)
    envContent = envContent.replace(/NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=.*/, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=${storageBucket}`)
    envContent = envContent.replace(/NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=.*/, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=${messagingSenderId}`)
    envContent = envContent.replace(/NEXT_PUBLIC_FIREBASE_APP_ID=.*/, `NEXT_PUBLIC_FIREBASE_APP_ID=${appId}`)
  }
  
  fs.writeFileSync(envPath, envContent)
  log('✅ Frontend environment configured', 'green')
}

async function main() {
  log('🚀 AI Resume Analyzer Environment Setup', 'cyan')
  log('='.repeat(50), 'blue')
  
  log('\nThis script will help you configure environment variables for both backend and frontend.', 'cyan')
  log('You can skip any section by pressing Enter or typing "N".\n', 'yellow')
  
  try {
    await setupBackendEnv()
    await setupFrontendEnv()
    
    log('\n🎉 Environment setup complete!', 'green')
    log('\n💡 Next steps:', 'blue')
    log('1. Run "npm run dev" to start the development servers', 'cyan')
    log('2. Visit http://localhost:3000 to use the application', 'cyan')
    log('3. Run "npm run health" to check if everything is working', 'cyan')
    
  } catch (error) {
    log(`\n❌ Setup failed: ${error.message}`, 'red')
    process.exit(1)
  } finally {
    rl.close()
  }
}

main()