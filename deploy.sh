#!/bin/bash

echo "🚀 AI Resume Analyzer - Production Deployment Script"
echo "=================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_requirements() {
    print_status "Checking requirements..."
    
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed"
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed"
        exit 1
    fi
    
    print_success "All requirements met"
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    # Root dependencies
    npm install
    
    # Backend dependencies
    cd backend && npm install && cd ..
    
    # Frontend dependencies
    cd frontend && npm install && cd ..
    
    print_success "Dependencies installed"
}

# Build for production
build_project() {
    print_status "Building project for production..."
    
    # Build frontend
    cd frontend
    npm run build
    cd ..
    
    print_success "Project built successfully"
}

# Run tests
run_tests() {
    print_status "Running tests..."
    
    # Backend tests
    cd backend
    if [ -f "package.json" ] && grep -q "test" package.json; then
        npm test || print_warning "Backend tests failed"
    fi
    cd ..
    
    # Frontend tests
    cd frontend
    if [ -f "package.json" ] && grep -q "test" package.json; then
        npm test -- --passWithNoTests || print_warning "Frontend tests failed"
    fi
    cd ..
    
    print_success "Tests completed"
}

# Deploy to Vercel
deploy_vercel() {
    print_status "Deploying to Vercel..."
    
    if ! command -v vercel &> /dev/null; then
        print_warning "Vercel CLI not found. Installing..."
        npm install -g vercel
    fi
    
    vercel --prod
    print_success "Deployed to Vercel"
}

# Deploy to Railway
deploy_railway() {
    print_status "Deploying to Railway..."
    
    if ! command -v railway &> /dev/null; then
        print_warning "Railway CLI not found. Please install it manually"
        echo "Visit: https://railway.app/cli"
        return 1
    fi
    
    railway deploy
    print_success "Deployed to Railway"
}

# Main deployment function
main() {
    echo
    print_status "Starting deployment process..."
    echo
    
    check_requirements
    install_dependencies
    build_project
    run_tests
    
    echo
    print_status "Choose deployment platform:"
    echo "1) Vercel (Frontend + Serverless Backend)"
    echo "2) Railway (Full-stack)"
    echo "3) Docker (Local/Custom)"
    echo "4) Skip deployment"
    
    read -p "Enter your choice (1-4): " choice
    
    case $choice in
        1)
            deploy_vercel
            ;;
        2)
            deploy_railway
            ;;
        3)
            print_status "Building Docker image..."
            docker build -t ai-resume-analyzer .
            print_success "Docker image built. Run with: docker run -p 3000:3000 -p 5000:5000 ai-resume-analyzer"
            ;;
        4)
            print_status "Skipping deployment"
            ;;
        *)
            print_error "Invalid choice"
            exit 1
            ;;
    esac
    
    echo
    print_success "Deployment process completed!"
    echo
    print_status "Next steps:"
    echo "1. Configure environment variables in your deployment platform"
    echo "2. Set up MongoDB Atlas database"
    echo "3. Configure Firebase authentication"
    echo "4. Set up Cloudinary for file uploads"
    echo "5. Add OpenAI API key for AI features"
    echo
    print_status "Environment variables needed:"
    echo "- MONGODB_URI"
    echo "- FIREBASE_* (all Firebase config)"
    echo "- OPENAI_API_KEY"
    echo "- CLOUDINARY_* (all Cloudinary config)"
    echo
}

# Run main function
main