@echo off
echo 🚀 AI Resume Builder - Enhanced Templates Setup
echo ================================================

echo.
echo 📦 Installing dependencies...
call npm run install:deps

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies installed successfully!
echo.
echo 🎨 New Modern Templates Added:
echo   • Ultra Modern (Glassmorphism Dark Theme)
echo   • Creative Portfolio (Colorful Design)
echo   • Minimalist Luxury (Elegant Typography)
echo   • Enhanced Modern Professional
echo   • ATS Friendly (Optimized)
echo   • Tech Developer (Code-Focused)
echo.
echo 🌟 New Features:
echo   • Interactive Template Showcase
echo   • Real-time Preview
echo   • AI-Powered Suggestions
echo   • Modern Animations
echo   • Responsive Design
echo.
echo 🚀 Starting development servers...
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo Templates: http://localhost:3000/templates
echo Resume Builder: http://localhost:3000/resume-maker
echo.

start http://localhost:3000/templates
call npm run dev

pause