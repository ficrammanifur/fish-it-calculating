#!/bin/bash

set -e

echo "🎣 Fish It RNG Calculator - Build Script"
echo "========================================"

echo ""
echo "Building Backend..."
cd backend

# Check if venv exists
if [ ! -d "venv" ]; then
  echo "Creating virtual environment..."
  python3 -m venv venv
fi

source venv/bin/activate
pip install -r requirements.txt

cd ..

echo ""
echo "Building Frontend..."
cd frontend

npm install
npm run build

cd ..

echo ""
echo "✅ Build complete!"
echo ""
echo "Frontend build output: frontend/.next"
echo "Backend ready: backend/main.py"
