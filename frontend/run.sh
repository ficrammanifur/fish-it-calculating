#!/bin/bash

echo "🎣 Fish It RNG Calculator - Frontend Setup & Run"
echo "==============================================="

# Install dependencies
echo "📥 Installing dependencies..."
npm install

# Build next.js app
echo "🔨 Building application..."
npm run build

# Start development server
echo "🚀 Frontend running at: http://localhost:3000"
echo ""

npm run dev
