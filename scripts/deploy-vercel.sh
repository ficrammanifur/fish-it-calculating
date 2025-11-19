#!/bin/bash

set -e

echo "🎣 Deploying Fish It RNG Calculator to Vercel"
echo "============================================="

cd frontend

echo "Installing Vercel CLI..."
npm install -g vercel

echo ""
echo "Deploying to Vercel..."
echo "Make sure to set NEXT_PUBLIC_API_URL environment variable in Vercel dashboard"

vercel --prod

echo ""
echo "✅ Frontend deployed to Vercel!"
