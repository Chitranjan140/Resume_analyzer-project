#!/bin/bash

echo "🚀 Starting AI Resume Analyzer..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check if a port is in use
port_in_use() {
    lsof -i :$1 >/dev/null 2>&1
}

echo -e "${BLUE}Checking prerequisites...${NC}"

# Check Node.js
if command_exists node; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js not found. Please install Node.js 18+${NC}"
    exit 1
fi

# Check npm
if command_exists npm; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm: $NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm not found${NC}"
    exit 1
fi

# Check if ports are available
if port_in_use 3000; then
    echo -e "${YELLOW}⚠ Port 3000 is in use. Frontend may not start properly.${NC}"
fi

if port_in_use 5000; then
    echo -e "${YELLOW}⚠ Port 5000 is in use. Backend may not start properly.${NC}"
fi

echo -e "${BLUE}Installing dependencies...${NC}"

# Install root dependencies
if [ -f "package.json" ]; then
    echo -e "${BLUE}Installing root dependencies...${NC}"
    npm install
fi

# Install backend dependencies
if [ -d "backend" ]; then
    echo -e "${BLUE}Installing backend dependencies...${NC}"
    cd backend
    npm install
    cd ..
else
    echo -e "${RED}✗ Backend directory not found${NC}"
    exit 1
fi

# Install frontend dependencies
if [ -d "frontend" ]; then
    echo -e "${BLUE}Installing frontend dependencies...${NC}"
    cd frontend
    npm install
    cd ..
else
    echo -e "${RED}✗ Frontend directory not found${NC}"
    exit 1
fi

echo -e "${BLUE}Checking environment files...${NC}"

# Check backend .env
if [ -f "backend/.env" ]; then
    echo -e "${GREEN}✓ Backend .env file found${NC}"
else
    echo -e "${YELLOW}⚠ Backend .env file not found. Copying from example...${NC}"
    if [ -f "backend/.env.example" ]; then
        cp backend/.env.example backend/.env
        echo -e "${YELLOW}Please configure backend/.env with your settings${NC}"
    fi
fi

# Check frontend .env.local
if [ -f "frontend/.env.local" ]; then
    echo -e "${GREEN}✓ Frontend .env.local file found${NC}"
else
    echo -e "${YELLOW}⚠ Frontend .env.local file not found. Creating default...${NC}"
    cat > frontend/.env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
EOF
    echo -e "${YELLOW}Please configure frontend/.env.local with your Firebase settings${NC}"
fi

echo -e "${GREEN}✅ Setup complete!${NC}"
echo -e "${BLUE}Starting services...${NC}"

# Function to handle cleanup
cleanup() {
    echo -e "\n${YELLOW}Shutting down services...${NC}"
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Start backend
echo -e "${BLUE}Starting backend server...${NC}"
cd backend
npm run dev &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 3

# Start frontend
echo -e "${BLUE}Starting frontend server...${NC}"
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo -e "${GREEN}🎉 AI Resume Analyzer is starting up!${NC}"
echo -e "${BLUE}Frontend: http://localhost:3000${NC}"
echo -e "${BLUE}Backend: http://localhost:5000${NC}"
echo -e "${YELLOW}Press Ctrl+C to stop all services${NC}"

# Wait for processes
wait $BACKEND_PID $FRONTEND_PID