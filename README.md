# Fish It RNG Phase & Secret Calculator

🎣 A comprehensive full-stack web application for analyzing RNG phases, secret fish probability, and farming strategies for the Roblox game **Fish It**.

**Version:** 1.0.0 | **Last Updated:** November 2025

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Installation](#installation)
4. [Usage](#usage)
5. [API Endpoints](#api-endpoints)
6. [Fish Database](#fish-database)
7. [Rod Tier List](#rod-tier-list)
8. [RNG Phases](#rng-phases)
9. [Farming Strategies](#farming-strategies)
10. [Deployment](#deployment)
11. [Contributing](#contributing)
12. [License](#license)

---

## Features

### Core Features

#### 🎯 **RNG Phase Calculator**
- Real-time calculation of current RNG phase (1, 2, or 3)
- Secret fish probability calculation with luck bonus support
- Probability of secret spawn before 4500 total fish
- Location-aware intelligence with adaptive recommendations

#### 📍 **Location-Based System** (Breakthrough Feature)
- 11 interactive island locations with unique boost factors
- Dynamic probability adjustments based on selected location
- Visual mini-map for island selection
- Location-specific rod and enchant recommendations

**Available Locations:**
- Ocean (1.0x base)
- Fisherman Island (1.05x)
- Kohana Island (1.08x)
- Kohana Volcano (1.02x)
- **Coral Reefs (1.10x)** - High secret spawn
- **Esoteric Depths (1.12x)** - Underwater elite
- **Tropical Grove (1.15x)** - Premium farming
- Crater Island (1.03x)
- **Lost Isle (1.15x)** - Secret hotspot
- **Ancient Jungle (1.20x)** - Best mythic rates
- Underground Cellar (1.08x)

#### ⚡ **Monte Carlo Simulation**
- 10,000 iteration simulations for accurate probability forecasting
- Phase distribution analysis
- Estimated farming time calculation
- Location variance metrics

#### 📊 **Phase Monitoring**
- Progress visualization with phase badges
- Phase-specific goal tracking
- Legendary and Mythic ratio analysis
- Real-time calculations

#### 🎍 **Comprehensive Information Panels**
- **Fish Database:** Searchable list of 17+ fish species with rarity and catch rates (Nov 2025 updated)
- **Rod Tier List:** Secret, Mythic, Legendary, and Epic tier rods with stats
- **Active Redeem Codes:** Copy-to-clipboard widget with expiry tracking
- **Phase Guide:** Interactive guide for Phase 1, 2, 3 progression

#### 🤖 **AI Chat Assistant**
- Context-aware recommendations based on current location
- Strategy suggestions and tips
- Real-time farming advice
- Fallback static recommendations

---

## Tech Stack

### Frontend
- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + Custom Dark Theme
- **Components:** shadcn/ui
- **Charts:** Recharts / Chart.js compatible
- **Animations:** Framer Motion
- **State:** React Hooks + SWR for caching
- **Icons:** Lucide React

### Backend
- **Framework:** FastAPI (Python 3.11+)
- **Validation:** Pydantic v2
- **Server:** Uvicorn
- **Data Storage:** SQLite (static data), JSON config
- **AI:** Google Gemini API (optional)
- **CORS:** Configured for local & production

### Deployment
- **Frontend:** Vercel
- **Backend:** Render.com
- **Database:** SQLite (development), PostgreSQL (production)

---

## Installation

### Prerequisites
- Node.js 18+
- Python 3.11+
- Git

### Quick Start

\`\`\`bash
# Clone repository
git clone https://github.com/yourusername/fish-it-rng-calculator.git
cd fish-it-rng-calculator

# Run full setup
chmod +x scripts/setup.sh
./scripts/setup.sh
\`\`\`

### Manual Setup

#### Backend Setup
\`\`\`bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
\`\`\`

#### Frontend Setup
\`\`\`bash
cd frontend
npm install
\`\`\`

---

## Usage

### Running Locally

**Terminal 1 - Backend:**
\`\`\`bash
cd backend
source venv/bin/activate
./run.sh
# API runs at http://localhost:8000
\`\`\`

**Terminal 2 - Frontend:**
\`\`\`bash
cd frontend
npm run dev
# App runs at http://localhost:3000
\`\`\`

**Terminal 3 - Optional Chat (if using Gemini):**
Set `GEMINI_API_KEY` in `backend/.env`

### How to Use

1. **Input Your Stats:**
   - Enter total fish caught
   - Input legendary and mythic fish counts
   - Set luck bonus percentage
   - Select current location

2. **Calculate RNG:**
   - Click "Calculate RNG" to analyze phase
   - View secret chance percentage
   - See probability before 4500 total

3. **Run Simulation:**
   - Click "Run Simulation" for Monte Carlo analysis
   - View success rate and phase distribution
   - Get estimated farming time

4. **Reference Data:**
   - Browse fish database filtered by location
   - Check rod tiers and recommendations
   - Copy active redeem codes
   - Read phase progression guide

5. **Get AI Help:**
   - Ask questions about farming strategies
   - Get location-specific recommendations
   - Ask for phase tips and tricks

---

## API Endpoints

### RNG Calculation
\`\`\`
POST /api/calculate_rng
Content-Type: application/json

{
  "total_fish": 1400,
  "legendary_fish": 9,
  "mythic_fish": 3,
  "luck_bonus": 0,
  "location": "Ocean"
}

Response:
{
  "phase": 2,
  "secret_chance": 4.5,
  "probability_before_4500": 92.3,
  "recommendation": "Continue fishing at Ocean",
  "location_tip": "...",
  "location_factor": 1.0
}
\`\`\`

### Monte Carlo Simulation
\`\`\`
POST /api/simulate
{
  "total_fish": 1400,
  "legendary_fish": 9,
  "mythic_fish": 3,
  "luck_bonus": 0,
  "location": "Ocean",
  "iterations": 10000
}

Response:
{
  "success_rate": 92.0,
  "estimated_time_minutes": 45.2,
  "chart_data": {...},
  "location_variance": "Medium"
}
\`\`\`

### Data Endpoints
\`\`\`
GET /api/locations          # List all islands with factors
GET /api/fish              # All fish or filter by ?location=...
GET /api/codes             # Active redeem codes
GET /api/tiers             # Rod tiers and enchants
POST /api/chat             # AI chat with message + location
\`\`\`

---

## Fish Database

### Rarity Tiers
- **Common:** Basic fish, high spawn rate
- **Uncommon:** Moderately rare
- **Rare:** Lower spawn rates
- **Epic:** Challenging to catch
- **Legendary:** 8-9% spawn rate
- **Mythic:** 2-3% spawn rate
- **Secret:** < 1% spawn rate

### November 2025 Updates
- Added: Big Cryoshade Glider (Epic)
- Total Fish Count: 17+
- Phase system updated to 3-phase model

### Sample Fish
| Name | Rarity | Rate | Locations |
|------|--------|------|-----------|
| Goldfish | Common | 45% | Ocean, Fisherman Island |
| Legendary Goldfish | Legendary | 8.5% | Ocean, Coral Reefs, Lost Isle |
| Mythic Goldfish | Mythic | 2.1% | Lost Isle, Ancient Jungle |
| Secret Fish | Secret | 0.5% | All (Location dependent) |

---

## Rod Tier List

### Secret Tier
- **Element Rod:** 111.1% Luck, 130% Speed (Ancient Jungle)
- **Ares Rod:** 65% Luck, 56% Speed (Tropical Grove)

### Mythic Tier
- **Bamboo Rod:** 76% Luck, 82% Speed (Deep Sea)
- **Ghostfin Rod:** 61% Luck, 186% Speed (Deep Sea)

### Legendary Tier
- **Hazmat Rod:** 38% Luck, 32% Speed
- **Astral Rod:** 35% Luck, 43% Speed

### Epic Tier
- **Chrome Rod:** 22.9% Luck, 23% Speed

---

## RNG Phases

### Phase 1: Foundation (0-500 fish)
**Goal:** Catch 1-2 legendary fish
- Recommended Rod: Starter / Bamboo Rod
- Focus: Common fish and legendary spawns
- Difficulty: Easy

### Phase 2: Escalation (501-1500 fish)
**Goal:** Catch at least 1 mythic fish
- Recommended Rod: Angler / Astral Rod
- Focus: High-tier spawn locations
- Difficulty: Medium

### Phase 3: Secret Hunt (1501-4500+ fish)
**Goal:** High legendary & mythic ratios + secret spawn
- Recommended Rod: Ares / Element Rod
- Focus: Elite locations (Lost Isle, Ancient Jungle)
- Difficulty: Hard

### Secret Fish Mechanics
- Appears when conditions are met in Phase 3
- Overheat system: Respawn to reset
- Location affects spawn probability
- Private server farming recommended

---

## Farming Strategies

### Beginner Strategy
1. Farm Phase 1 in Ocean (easy, base rates)
2. Focus on gathering common fish first
3. Hunt for 1-2 legendary spawns
4. Move to Phase 2 once goal reached

### Intermediate Strategy
1. Use Angler Rod in Coral Reefs Phase 2
2. Target mythic spawns systematically
3. Track legendary ratio (aim for 1-3%)
4. Prep for Phase 3 with best rods

### Pro Strategy
1. Private server farming for efficiency
2. Ancient Jungle / Lost Isle for Phase 3
3. Use Element/Ares rods with enchants
4. Farm high-legend/high-myth ratio
5. Optimize respawn cycles for secret spawn

### Location-Based Tips
- **Coral Reefs:** Best for 10% secret boost + Astral Rod
- **Lost Isle:** Premium +15% secret boost, mythic focus
- **Ancient Jungle:** Highest rates (+20%), requires best rods
- **Tropical Grove:** Balanced farming with good boosts

---

## Deployment

### Deploy to Vercel (Frontend)

1. Push to GitHub:
   \`\`\`bash
   git push origin main
   \`\`\`

2. Connect to Vercel:
   - Visit https://vercel.com/new
   - Import repository
   - Set `NEXT_PUBLIC_API_URL` env var

3. Deploy:
   \`\`\`bash
   vercel --prod
   \`\`\`

### Deploy to Render (Backend)

1. Create Render service:
   - Select Python runtime
   - Point to `/backend` directory

2. Set environment variables:
   - `GEMINI_API_KEY` (if using AI)
   - `DATABASE_URL` (for production)
   - `FRONTEND_URL` (CORS whitelist)

3. Build command:
   \`\`\`
   pip install -r requirements.txt
   \`\`\`

4. Start command:
   \`\`\`
   uvicorn main:app --host 0.0.0.0 --port $PORT
   \`\`\`

### Environment Variables

**Frontend (.env.local):**
\`\`\`
NEXT_PUBLIC_API_URL=https://your-backend.render.com
\`\`\`

**Backend (.env):**
\`\`\`
GEMINI_API_KEY=your_api_key_here
FRONTEND_URL=https://your-app.vercel.app
DATABASE_URL=sqlite:///./app.db
\`\`\`

---

## Contributing

1. Fork repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

---

## FAQ

**Q: How do I get a Secret Fish?**  
A: Complete Phase 3 with high legendary (3%+) and mythic (1%+) ratios at elite locations like Lost Isle or Ancient Jungle.

**Q: What's the best location for farming?**  
A: Phase-dependent:
- Phase 1: Ocean (easy farming)
- Phase 2: Coral Reefs (10% boost)
- Phase 3: Ancient Jungle (20% boost, highest rates)

**Q: Can I use this in a public server?**  
A: Yes, but private servers are recommended for efficiency and consistency.

**Q: How accurate are the simulations?**  
A: 10,000 iterations provide 95%+ accuracy for probability estimates.

**Q: Is AI chat free?**  
A: The app includes free static recommendations; optional Gemini AI requires API key.

---

## License

MIT License - See [LICENSE](LICENSE) file for details.

---

## Support

- Issues: GitHub Issues
- Discussions: GitHub Discussions
- Discord: [Community Server Link]

---

**Made with 🎣 for Fish It players**  
*Last updated: November 2025*
