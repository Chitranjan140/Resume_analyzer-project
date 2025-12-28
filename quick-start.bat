@echo off
echo 🔧 AI Resume Analyzer - Quick Fix and Start
echo ==========================================

echo.
echo 📦 Installing dependencies...
call npm run install:deps

echo.
echo 🚀 Starting development servers...
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo.

call npm run dev

pause