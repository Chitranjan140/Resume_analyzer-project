const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

function log(message, color = 'reset') {
  const colors = {
    reset: '\x1b[0m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
  }
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function runCommand(command, cwd = process.cwd()) {
  try {
    log(`Running: ${command}`, 'cyan')
    execSync(command, { cwd, stdio: 'inherit' })
    return true
  } catch (error) {
    log(`Error: ${error.message}`, 'red')
    return false
  }
}

function main() {
  log('🔧 Installing Missing Dependencies', 'blue')
  
  // Install root dependencies
  log('\n📦 Installing root dependencies...', 'yellow')
  if (!runCommand('npm install')) {
    log('Failed to install root dependencies', 'red')
    process.exit(1)
  }
  
  // Install backend dependencies
  log('\n🔙 Installing backend dependencies...', 'yellow')
  if (!runCommand('npm install', 'backend')) {
    log('Failed to install backend dependencies', 'red')
    process.exit(1)
  }
  
  // Install frontend dependencies
  log('\n🎨 Installing frontend dependencies...', 'yellow')
  if (!runCommand('npm install', 'frontend')) {
    log('Failed to install frontend dependencies', 'red')
    process.exit(1)
  }
  
  log('\n✅ All dependencies installed successfully!', 'green')
  log('\n💡 Next steps:', 'blue')
  log('1. Run "npm run dev" to start development servers', 'cyan')
  log('2. Visit http://localhost:3000 to use the app', 'cyan')
}

main()