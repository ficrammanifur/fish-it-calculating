from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import json
import os
from rng_logic import (
    detect_phase,
    calculate_secret_chance,
    simulate_monte_carlo,
    get_location_factor
)

app = FastAPI(title="Fish It RNG Calculator API", version="1.0.0")

# CORS configuration
origins = [
    "http://localhost:3000",
    "http://localhost:8000",
    os.getenv("FRONTEND_URL", "http://localhost:3000"),
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class RNGInput(BaseModel):
    total_fish: int
    legendary_fish: int
    mythic_fish: int
    luck_bonus: float = 0
    location: str = "Ocean"

class RNGResponse(BaseModel):
    phase: int
    secret_chance: float
    probability_before_4500: float
    recommendation: str
    location_tip: str
    location_factor: float

class SimulationRequest(BaseModel):
    total_fish: int
    legendary_fish: int
    mythic_fish: int
    luck_bonus: float = 0
    location: str = "Ocean"
    iterations: int = 10000

class SimulationResponse(BaseModel):
    success_rate: float
    estimated_time_minutes: float
    chart_data: dict
    location_variance: str

# Load data
def load_data(filename: str):
    with open(f"backend/data/{filename}") as f:
        return json.load(f)

FISH_DATA = load_data("fish_list.json")
LOCATIONS_DATA = load_data("locations.json")
CODES_DATA = load_data("codes.json")
TIERS_DATA = load_data("tiers.json")

# Endpoints
@app.get("/")
async def root():
    return {"message": "Fish It RNG Calculator API", "version": "1.0.0"}

@app.post("/api/calculate_rng", response_model=RNGResponse)
async def calculate_rng(input_data: RNGInput):
    try:
        phase = detect_phase(input_data.total_fish)
        location_factor = get_location_factor(input_data.location)
        
        secret_chance = calculate_secret_chance(
            total_fish=input_data.total_fish,
            legendary_fish=input_data.legendary_fish,
            mythic_fish=input_data.mythic_fish,
            phase=phase,
            luck_bonus=input_data.luck_bonus,
            location_factor=location_factor
        )
        
        # Calculate probability before 4500
        fish_remaining = max(0, 4500 - input_data.total_fish)
        prob_before_4500 = 1 - ((1 - secret_chance / 100) ** fish_remaining) if secret_chance > 0 else 0
        
        # Generate recommendation
        if phase == 1:
            recommendation = f"Aim for 1-2 legendary fish in Phase 1"
            if input_data.legendary_fish < 2:
                recommendation += f" (Currently: {input_data.legendary_fish})"
        elif phase == 2:
            recommendation = f"Hunt for at least 1 mythic in Phase 2"
            if input_data.mythic_fish < 1:
                recommendation += f" (Currently: {input_data.mythic_fish})"
        else:
            if secret_chance > 5:
                recommendation = f"Good progress! Continue fishing at {input_data.location}"
            else:
                recommendation = f"Consider switching locations to increase secret chance"
        
        location_tip = LOCATIONS_DATA.get(input_data.location, {}).get("description", "")
        
        return RNGResponse(
            phase=phase,
            secret_chance=round(secret_chance, 2),
            probability_before_4500=round(prob_before_4500 * 100, 2),
            recommendation=recommendation,
            location_tip=location_tip,
            location_factor=location_factor
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/simulate", response_model=SimulationResponse)
async def simulate(request: SimulationRequest):
    try:
        location_factor = get_location_factor(request.location)
        phase = detect_phase(request.total_fish)
        
        success_rate, chart_data = simulate_monte_carlo(
            total_fish=request.total_fish,
            legendary_fish=request.legendary_fish,
            mythic_fish=request.mythic_fish,
            luck_bonus=request.luck_bonus,
            location_factor=location_factor,
            iterations=request.iterations
        )
        
        est_time = (4500 - request.total_fish) * 0.5 / 60  # 30s per fish
        
        location_variance = "High" if location_factor > 1.1 else "Medium" if location_factor > 1.0 else "Low"
        
        return SimulationResponse(
            success_rate=round(success_rate, 2),
            estimated_time_minutes=round(est_time, 1),
            chart_data=chart_data,
            location_variance=location_variance
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/locations")
async def get_locations():
    return LOCATIONS_DATA

@app.get("/api/fish")
async def get_fish(location: Optional[str] = None):
    if location:
        return [f for f in FISH_DATA if location.lower() in f.get("locations", [])]
    return FISH_DATA

@app.get("/api/codes")
async def get_codes():
    return CODES_DATA

@app.get("/api/tiers")
async def get_tiers():
    return TIERS_DATA

@app.get("/api/enchants")
async def get_enchants():
    return TIERS_DATA.get("enchants", [])

@app.post("/api/chat")
async def chat_assistant(message: str, current_location: Optional[str] = None):
    location_context = f" (Current location: {current_location})" if current_location else ""
    return {
        "response": f"Hello! I'm analyzing your fishing strategy{location_context}. {message}",
        "suggestions": ["Try switching locations", "Check current phase", "Optimize rod choice"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
