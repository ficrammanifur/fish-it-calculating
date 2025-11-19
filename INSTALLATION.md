# Installation Guide

## Prerequisites

- Node.js 18+ (https://nodejs.org/)
- Python 3.11+ (https://www.python.org/)
- Git (https://git-scm.com/)

## Quick Installation

### Step 1: Clone Repository
\`\`\`bash
git clone https://github.com/yourusername/fish-it-rng-calculator.git
cd fish-it-rng-calculator
\`\`\`

### Step 2: Run Setup Script
\`\`\`bash
chmod +x scripts/setup.sh
./scripts/setup.sh
\`\`\`

This script will:
- Create Python virtual environment
- Install Python dependencies
- Install Node.js dependencies
- Set up required directories

### Step 3: Configure Environment

Create `.env.local` in frontend/:
\`\`\`bash
cp frontend/.env.example frontend/.env.local
# Edit with your API URL
\`\`\`

Create `.env` in backend/:
\`\`\`bash
cp backend/.env.example backend/.env
# Edit with your API keys
\`\`\`

### Step 4: Start Development Servers

**Terminal 1 - Backend:**
\`\`\`bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
./run.sh
\`\`\`

**Terminal 2 - Frontend:**
\`\`\`bash
cd frontend
npm run dev
\`\`\`

Access:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## Manual Installation

### Backend Setup
\`\`\`bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
chmod +x run.sh
./run.sh
\`\`\`

### Frontend Setup
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

---

## Troubleshooting

### Python Module Not Found
\`\`\`bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
\`\`\`

### Port Already in Use
- Change ports in `run.sh` scripts
- Or kill existing process: `lsof -i :8000`

### Node Modules Issues
\`\`\`bash
cd frontend
rm -rf node_modules package-lock.json
npm install
\`\`\`

### API Connection Failed
- Ensure backend is running on port 8000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS settings in backend

---

For more help, see [DEPLOYMENT.md](DEPLOYMENT.md)
