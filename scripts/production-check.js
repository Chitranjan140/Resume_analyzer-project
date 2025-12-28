const fs = require('fs')
const path = require('path')

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function checkProductionReadiness() {
  log('🔍 Production Readiness Check', 'cyan')
  log('=' * 40, 'blue')
  
  let allGood = true
  let warnings = 0
  
  // Check required files
  const requiredFiles = [
    'frontend/package.json',
    'backend/package.json',
    'frontend/.env.local',
    'backend/.env',
    'vercel.json',
    'Dockerfile'
  ]
  
  log('\n📁 Required Files:', 'blue')
  requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
      log(`✅ ${file}`, 'green')
    } else {
      log(`❌ ${file} - Missing`, 'red')
      allGood = false
    }
  })
  
  // Check environment variables
  log('\n🔧 Environment Variables:', 'blue')
  
  // Frontend env check
  const frontendEnvPath = 'frontend/.env.local'
  if (fs.existsSync(frontendEnvPath)) {
    const frontendEnv = fs.readFileSync(frontendEnvPath, 'utf8')
    const requiredFrontendVars = [
      'NEXT_PUBLIC_API_URL',
      'NEXT_PUBLIC_FIREBASE_API_KEY',
      'NEXT_PUBLIC_FIREBASE_PROJECT_ID'
    ]
    
    requiredFrontendVars.forEach(varName => {
      if (frontendEnv.includes(varName) && !frontendEnv.includes(`${varName}=`)) {
        log(`✅ Frontend: ${varName}`, 'green')
      } else {
        log(`⚠️  Frontend: ${varName} - Not configured`, 'yellow')
        warnings++
      }
    })
  }
  
  // Backend env check
  const backendEnvPath = 'backend/.env'
  if (fs.existsSync(backendEnvPath)) {
    const backendEnv = fs.readFileSync(backendEnvPath, 'utf8')
    const requiredBackendVars = [
      'MONGODB_URI',
      'NODE_ENV',
      'JWT_SECRET'
    ]
    
    requiredBackendVars.forEach(varName => {
      if (backendEnv.includes(varName) && !backendEnv.includes(`${varName}=`)) {
        log(`✅ Backend: ${varName}`, 'green')
      } else {
        log(`⚠️  Backend: ${varName} - Not configured`, 'yellow')
        warnings++
      }
    })
  }
  
  // Check package.json scripts
  log('\n📦 Package Scripts:', 'blue')
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  const requiredScripts = ['build', 'start', 'deploy:vercel']
  
  requiredScripts.forEach(script => {
    if (packageJson.scripts[script]) {
      log(`✅ Script: ${script}`, 'green')
    } else {
      log(`❌ Script: ${script} - Missing`, 'red')
      allGood = false
    }
  })
  
  // Check dependencies
  log('\n🔗 Dependencies:', 'blue')
  try {
    const frontendPackage = JSON.parse(fs.readFileSync('frontend/package.json', 'utf8'))
    const backendPackage = JSON.parse(fs.readFileSync('backend/package.json', 'utf8'))
    
    log(`✅ Frontend dependencies: ${Object.keys(frontendPackage.dependencies || {}).length}`, 'green')
    log(`✅ Backend dependencies: ${Object.keys(backendPackage.dependencies || {}).length}`, 'green')
  } catch (error) {
    log(`❌ Error reading package.json files`, 'red')
    allGood = false
  }
  
  // Security check
  log('\n🔒 Security Check:', 'blue')
  const securityChecks = [
    { file: '.gitignore', desc: 'Git ignore file' },
    { file: 'frontend/.env.local', desc: 'Frontend env file' },
    { file: 'backend/.env', desc: 'Backend env file' }
  ]
  
  securityChecks.forEach(check => {
    if (fs.existsSync(check.file)) {
      log(`✅ ${check.desc}`, 'green')
    } else {
      log(`⚠️  ${check.desc} - Missing`, 'yellow')
      warnings++
    }
  })
  
  // Final summary
  log('\n📊 Summary:', 'blue')
  log('=' * 20, 'blue')
  
  if (allGood && warnings === 0) {
    log('🎉 Ready for production deployment!', 'green')
    log('Run: npm run deploy:vercel or deploy.bat', 'cyan')
  } else if (allGood && warnings > 0) {
    log(`⚠️  Ready with ${warnings} warnings`, 'yellow')
    log('Consider fixing warnings before deployment', 'yellow')
  } else {
    log('❌ Not ready for production', 'red')
    log('Please fix the errors above', 'red')
  }
  
  log('\n🚀 Deployment Commands:', 'blue')
  log('• Vercel: npm run deploy:vercel', 'cyan')
  log('• Railway: npm run deploy:railway', 'cyan')
  log('• Docker: npm run deploy:docker', 'cyan')
  log('• Manual: deploy.bat (Windows) or ./deploy.sh (Linux/Mac)', 'cyan')
  
  return allGood && warnings === 0
}

if (require.main === module) {
  checkProductionReadiness()
}

module.exports = { checkProductionReadiness }