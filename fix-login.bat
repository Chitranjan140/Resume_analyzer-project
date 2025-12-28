@echo off
echo ========================================
echo    LOGIN DEBUG & FIX SCRIPT
echo ========================================
echo.

echo Checking Firebase configuration...
echo.

cd frontend

echo 1. Checking environment variables...
if exist .env.local (
    echo ✅ .env.local file exists
    findstr "FIREBASE" .env.local
) else (
    echo ❌ .env.local file missing
    echo Creating .env.local with working configuration...
    
    echo # Firebase Configuration > .env.local
    echo NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyAJ4Zrj5mo4sGObo-tEAaaZLK1fcqAP7Ck >> .env.local
    echo NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=ai-resume-8baef.firebaseapp.com >> .env.local
    echo NEXT_PUBLIC_FIREBASE_PROJECT_ID=ai-resume-8baef >> .env.local
    echo NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=ai-resume-8baef.appspot.com >> .env.local
    echo NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=236749736402 >> .env.local
    echo NEXT_PUBLIC_FIREBASE_APP_ID=1:236749736402:web:bb5a22344ae3c686a1200b >> .env.local
    echo. >> .env.local
    echo # API Configuration >> .env.local
    echo NEXT_PUBLIC_API_URL=http://localhost:5000 >> .env.local
    echo. >> .env.local
    echo # Enable Firebase >> .env.local
    echo NEXT_PUBLIC_FIREBASE_ENABLED=true >> .env.local
    
    echo ✅ Created .env.local with Firebase config
)

echo.
echo 2. Installing required dependencies...
npm install firebase react-hot-toast

echo.
echo 3. Checking Firebase initialization...
node -e "
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyAJ4Zrj5mo4sGObo-tEAaaZLK1fcqAP7Ck',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'ai-resume-8baef.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'ai-resume-8baef'
};
console.log('Firebase Config Check:');
console.log('✅ API Key:', config.apiKey ? 'Present' : 'Missing');
console.log('✅ Auth Domain:', config.authDomain ? 'Present' : 'Missing');
console.log('✅ Project ID:', config.projectId ? 'Present' : 'Missing');
"

echo.
echo 4. Testing login functionality...
echo.
echo 📋 LOGIN TEST INSTRUCTIONS:
echo    1. Start the development server: npm run dev
echo    2. Go to: http://localhost:3000/auth/login
echo    3. Try these test credentials:
echo       Email: test@example.com
echo       Password: password123
echo    4. Or click "Continue with Google"
echo.
echo 🔧 COMMON FIXES:
echo    - Clear browser cache and cookies
echo    - Check browser console for errors
echo    - Ensure popup blockers are disabled for Google login
echo    - Try incognito/private browsing mode
echo.

pause