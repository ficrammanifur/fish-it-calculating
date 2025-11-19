# Deployment Guide - Fish It RNG Calculator

## Quick Start

### Local Development
\`\`\`bash
./scripts/setup.sh
make dev
# Backend: http://localhost:8000
# Frontend: http://localhost:3000
\`\`\`

### Production Deployment

## Option 1: Vercel + Render (Recommended)

### Frontend - Deploy to Vercel

1. **Push to GitHub**
\`\`\`bash
git add .
git commit -m "Initial commit"
git push origin main
\`\`\`

2. **Connect to Vercel**
- Visit https://vercel.com/new
- Select your repository
- Framework: Next.js
- Root Directory: `frontend`
- Click Deploy

3. **Set Environment Variables**
In Vercel Dashboard → Settings → Environment Variables:
\`\`\`
NEXT_PUBLIC_API_URL=https://your-backend.render.com
\`\`\`

4. **Deploy**
\`\`\`bash
vercel --prod
\`\`\`

### Backend - Deploy to Render

1. **Create Render Web Service**
- Visit https://render.com
- Click "New +"
- Select "Web Service"
- Connect your GitHub repository

2. **Configure Service**
- Name: `fish-it-rng-backend`
- Environment: Python 3
- Root Directory: `backend`
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

3. **Add Environment Variables**
In Render → Environment:
\`\`\`
GEMINI_API_KEY=your_api_key_here
FRONTEND_URL=https://your-app.vercel.app
DATABASE_URL=sqlite:///./app.db
\`\`\`

4. **Deploy**
- Click "Create Web Service"
- Render auto-deploys on push

5. **Update Frontend**
Copy your Render URL and update `NEXT_PUBLIC_API_URL` in Vercel

---

## Option 2: Docker Compose (Local/VPS)

### Build and Run with Docker

\`\`\`bash
cd scripts
docker-compose up -d
\`\`\`

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
