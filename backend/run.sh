#!/bin/bash

echo "🎣 Starting Fish It RNG Calculator API..."
echo "========================================="

# Activate virtual environment
source venv/bin/activate

# Set environment variables
export PYTHONUNBUFFERED=1

# Run FastAPI server
echo "🚀 API running at: http://0.0.0.0:8000"
echo "📚 Documentation: http://localhost:8000/docs"
echo ""

uvicorn main:app --host 0.0.0.0 --port 8000 --reload
