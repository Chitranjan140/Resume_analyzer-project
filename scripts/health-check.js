const axios = require('axios')
const fs = require('fs')
const path = require('path')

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

async function checkService(name, url, timeout = 5000) {
  try {
    const start = Date.now()
    const response = await axios.get(url, { timeout })
    const latency = Date.now() - start
    
    if (response.status === 200) {
      log(`✅ ${name}: OK (${latency}ms)`, 'green')
      return { status: 'ok', latency, error: null }
    } else {
      log(`⚠️  ${name}: Unexpected status ${response.status}`, 'yellow')
      return { status: 'warning', latency, error: `Status ${response.status}` }
    }
  } catch (error) {
    log(`❌ ${name}: ${error.message}`, 'red')
    return { status: 'error', latency: null, error: error.message }
  }
}

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    log(`✅ ${description}: Found`, 'green')
    return true
  } else {
    log(`❌ ${description}: Missing`, 'red')
    return false
  }
}

function checkEnvVar(varName, description, required = true) {
  const value = process.env[varName]
  if (value && value !== 'your-api-key' && value !== 'sk-placeholder-key-for-development') {
    log(`✅ ${description}: Configured`, 'green')
    return true
  } else if (required) {
    log(`❌ ${description}: Not configured`, 'red')
    return false
  } else {
    log(`⚠️  ${description}: Not configured (optional)`, 'yellow')
    return true
  }
}

async function main() {
  log('🔍 AI Resume Analyzer Health Check', 'cyan')
  log('='.repeat(50), 'blue')
  
  let allGood = true
  
  // Check files
  log('\n📁 File System Check:', 'blue')
  const files = [
    ['backend/package.json', 'Backend package.json'],
    ['frontend/package.json', 'Frontend package.json'],
    ['backend/.env', 'Backend environment file'],
    ['frontend/.env.local', 'Frontend environment file'],
    ['backend/server.js', 'Backend server file'],
    ['frontend/app/layout.tsx', 'Frontend layout file']
  ]
  
  files.forEach(([filePath, description]) => {
    if (!checkFile(filePath, description)) {
      allGood = false
    }
  })
  
  // Load environment variables
  if (fs.existsSync('backend/.env')) {
    require('dotenv').config({ path: 'backend/.env' })
  }
  
  // Check environment variables
  log('\n🔧 Environment Variables:', 'blue')
  const envVars = [
    ['MONGODB_URI', 'MongoDB Connection', true],
    ['FIREBASE_PROJECT_ID', 'Firebase Project ID', false],
    ['FIREBASE_PRIVATE_KEY', 'Firebase Private Key', false],
    ['OPENAI_API_KEY', 'OpenAI API Key', false],
    ['CLOUDINARY_CLOUD_NAME', 'Cloudinary Cloud Name', false]
  ]
  
  envVars.forEach(([varName, description, required]) => {
    if (!checkEnvVar(varName, description, required)) {
      if (required) allGood = false
    }
  })
  
  // Check services
  log('\n🌐 Service Health Check:', 'blue')
  const services = [
    ['Backend API', 'http://localhost:5000/health'],
    ['Backend Status', 'http://localhost:5000/api/status'],
    ['Frontend', 'http://localhost:3000']
  ]
  
  const serviceResults = []
  for (const [name, url] of services) {
    const result = await checkService(name, url)
    serviceResults.push({ name, ...result })
    if (result.status === 'error') {
      allGood = false
    }
  }
  
  // Summary
  log('\n📊 Health Check Summary:', 'blue')
  log('='.repeat(30), 'blue')
  
  if (allGood) {
    log('🎉 All systems operational!', 'green')
  } else {
    log('⚠️  Some issues detected. Please check the details above.', 'yellow')
  }
  
  // Performance summary
  const workingServices = serviceResults.filter(s => s.status === 'ok')
  if (workingServices.length > 0) {
    const avgLatency = workingServices.reduce((sum, s) => sum + s.latency, 0) / workingServices.length
    log(`📈 Average response time: ${Math.round(avgLatency)}ms`, 'cyan')
  }
  
  log('\n💡 Tips:', 'blue')
  log('- Run "npm run dev" to start both services', 'cyan')
  log('- Check backend/.env for configuration', 'cyan')
  log('- Visit http://localhost:3000 to use the app', 'cyan')
  
  process.exit(allGood ? 0 : 1)
}

main().catch(error => {
  log(`💥 Health check failed: ${error.message}`, 'red')
  process.exit(1)
})