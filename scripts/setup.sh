#!/bin/bash

set -e

echo "🎣 Fish It RNG Calculator - Full Stack Setup"
echo "============================================"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}[1/4]${NC} Setting up Backend..."
cd backend
chmod +x setup.sh run.sh
./setup.sh
cd ..

echo ""
echo -e "${BLUE}[2/4]${NC} Setting up Frontend..."
cd frontend
chmod +x run.sh
npm install
cd ..

echo ""
echo -e "${BLUE}[3/4]${NC} Creating necessary directories..."
mkdir -p backend/data
mkdir -p frontend/public

echo ""
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo ""
echo "To run the application:"
echo "1. Backend:  cd backend && ./run.sh"
echo "2. Frontend: cd frontend && npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
