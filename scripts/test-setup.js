const axios = require('axios')

async function testSetup() {
  console.log('🧪 Testing AI Resume Analyzer Setup...\n')
  
  let allPassed = true
  
  // Test 1: Backend Health
  try {
    console.log('1. Testing backend health...')
    const response = await axios.get('http://localhost:5000/health', { timeout: 5000 })
    if (response.status === 200) {
      console.log('   ✅ Backend is healthy')
    } else {
      console.log('   ❌ Backend returned unexpected status:', response.status)
      allPassed = false
    }
  } catch (error) {
    console.log('   ❌ Backend is not responding:', error.message)
    console.log('   💡 Make sure to run "npm run dev" first')
    allPassed = false
  }
  
  // Test 2: API Status
  try {
    console.log('2. Testing API status...')
    const response = await axios.get('http://localhost:5000/api/status', { timeout: 5000 })
    if (response.status === 200 && response.data.api) {
      console.log('   ✅ API is operational')
    } else {
      console.log('   ❌ API returned unexpected response')
      allPassed = false
    }
  } catch (error) {
    console.log('   ❌ API is not responding:', error.message)
    allPassed = false
  }
  
  // Test 3: Frontend
  try {
    console.log('3. Testing frontend...')
    const response = await axios.get('http://localhost:3000', { timeout: 10000 })
    if (response.status === 200) {
      console.log('   ✅ Frontend is accessible')
    } else {
      console.log('   ❌ Frontend returned unexpected status:', response.status)
      allPassed = false
    }
  } catch (error) {
    console.log('   ❌ Frontend is not responding:', error.message)
    console.log('   💡 Make sure both backend and frontend are running')
    allPassed = false
  }
  
  // Test 4: Mock Authentication
  try {
    console.log('4. Testing mock authentication...')
    const response = await axios.get('http://localhost:5000/api/auth/me', {
      headers: {
        'x-mock-auth': 'true',
        'x-user-email': 'test@example.com',
        'x-user-name': 'Test User'
      },
      timeout: 5000
    })
    if (response.status === 200) {
      console.log('   ✅ Mock authentication is working')
    } else {
      console.log('   ❌ Mock authentication failed')
      allPassed = false
    }
  } catch (error) {
    console.log('   ❌ Mock authentication error:', error.message)
    allPassed = false
  }
  
  console.log('\n' + '='.repeat(50))
  
  if (allPassed) {
    console.log('🎉 All tests passed! Your AI Resume Analyzer is ready to use.')
    console.log('\n📱 Next steps:')
    console.log('   1. Visit http://localhost:3000')
    console.log('   2. Sign up with any email/password')
    console.log('   3. Upload a resume and start analyzing!')
  } else {
    console.log('⚠️  Some tests failed. Please check the issues above.')
    console.log('\n🔧 Troubleshooting:')
    console.log('   1. Make sure both servers are running: npm run dev')
    console.log('   2. Check if ports 3000 and 5000 are available')
    console.log('   3. Run health check: npm run health')
  }
  
  process.exit(allPassed ? 0 : 1)
}

testSetup().catch(error => {
  console.error('💥 Test failed:', error.message)
  process.exit(1)
})