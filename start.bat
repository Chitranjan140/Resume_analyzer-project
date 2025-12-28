@echo off
echo 🚀 Starting AI Resume Analyzer...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found. Please install Node.js 18+
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm not found
    pause
    exit /b 1
)

echo ✅ Node.js and npm found

echo 📦 Installing dependencies...

REM Install root dependencies
if exist package.json (
    echo Installing root dependencies...
    npm install
)

REM Install backend dependencies
if exist backend (
    echo Installing backend dependencies...
    cd backend
    npm install
    cd ..
) else (
    echo ❌ Backend directory not found
    pause
    exit /b 1
)

REM Install frontend dependencies
if exist frontend (
    echo Installing frontend dependencies...
    cd frontend
    npm install
    cd ..
) else (
    echo ❌ Frontend directory not found
    pause
    exit /b 1
)

echo 🔧 Checking environment files...

REM Check backend .env
if exist backend\.env (
    echo ✅ Backend .env file found
) else (
    echo ⚠️ Backend .env file not found
    if exist backend\.env.example (
        copy backend\.env.example backend\.env
        echo Please configure backend\.env with your settings
    )
)

REM Check frontend .env.local
if exist frontend\.env.local (
    echo ✅ Frontend .env.local file found
) else (
    echo ⚠️ Frontend .env.local file not found. Creating default...
    (
        echo NEXT_PUBLIC_API_URL=http://localhost:5000
        echo NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
        echo NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
        echo NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
        echo NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
        echo NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
        echo NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
    ) > frontend\.env.local
    echo Please configure frontend\.env.local with your Firebase settings
)

echo ✅ Setup complete!
echo 🚀 Starting services...

REM Start backend in new window
echo Starting backend server...
start "AI Resume Backend" cmd /k "cd backend && npm run dev"

REM Wait a moment
timeout /t 3 /nobreak >nul

REM Start frontend in new window
echo Starting frontend server...
start "AI Resume Frontend" cmd /k "cd frontend && npm run dev"

echo 🎉 AI Resume Analyzer is starting up!
echo 🌐 Frontend: http://localhost:3000
echo 🔧 Backend: http://localhost:5000
echo.
echo Press any key to exit...
pause >nul