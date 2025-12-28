@echo off
echo ========================================
echo    AI RESUME - MOBILE ACCESS SETUP
echo ========================================
echo.

echo Finding your IP address...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    set "ip=%%a"
    set "ip=!ip: =!"
    if not "!ip!"=="" (
        echo.
        echo ✅ Your IP Address: !ip!
        echo.
        echo 📱 Mobile Access URLs:
        echo    Frontend: http://!ip!:3000
        echo    Backend:  http://!ip!:5000
        echo.
        echo 📋 Steps to access on mobile:
        echo    1. Connect mobile to same WiFi
        echo    2. Open browser on mobile
        echo    3. Go to: http://!ip!:3000
        echo.
        goto :found
    )
)

:found
echo Starting development servers...
echo.
npm run dev

pause