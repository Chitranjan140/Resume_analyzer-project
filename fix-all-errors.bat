@echo off
echo Fixing all errors...

cd frontend

echo Clearing cache...
if exist .next rmdir /s /q .next
if exist node_modules\.cache rmdir /s /q node_modules\.cache

echo Installing dependencies...
npm install

echo Starting server...
npm run dev

pause