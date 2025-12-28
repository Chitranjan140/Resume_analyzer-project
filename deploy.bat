@echo off
echo 🚀 AI Resume Analyzer - Production Deployment
echo ==============================================

echo.
echo 📦 Installing dependencies...
call npm run install:all

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo 🔨 Building for production...
cd frontend
call npm run build

if %errorlevel% neq 0 (
    echo ❌ Frontend build failed
    pause
    exit /b 1
)

cd ..

echo.
echo ✅ Build completed successfully!
echo.
echo 🌐 Deployment Options:
echo 1. Vercel (Recommended for frontend)
echo 2. Railway (Full-stack deployment)
echo 3. Netlify (Frontend only)
echo 4. Manual deployment
echo.

set /p choice="Choose deployment option (1-4): "

if "%choice%"=="1" (
    echo.
    echo 🚀 Deploying to Vercel...
    echo Please run: npx vercel --prod
    echo.
    echo 📋 Required Environment Variables for Vercel:
    echo NEXT_PUBLIC_API_URL
    echo NEXT_PUBLIC_FIREBASE_API_KEY
    echo NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
    echo NEXT_PUBLIC_FIREBASE_PROJECT_ID
    echo MONGODB_URI
    echo FIREBASE_PRIVATE_KEY
    echo OPENAI_API_KEY
    echo.
) else if "%choice%"=="2" (
    echo.
    echo 🚂 Deploying to Railway...
    echo Please install Railway CLI and run: railway deploy
    echo.
) else if "%choice%"=="3" (
    echo.
    echo 🌐 Deploying to Netlify...
    echo Please run: npx netlify deploy --prod --dir=frontend/out
    echo.
) else (
    echo.
    echo 📁 Manual deployment ready
    echo Frontend build: frontend/.next
    echo Backend: backend/
    echo.
)

echo.
echo ✅ Deployment preparation completed!
echo.
echo 📋 Post-deployment checklist:
echo ✓ Set environment variables
echo ✓ Configure MongoDB Atlas
echo ✓ Set up Firebase project
echo ✓ Configure Cloudinary
echo ✓ Add OpenAI API key
echo ✓ Test all features
echo.

pause