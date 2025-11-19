import random
from typing import Tuple, Dict

# Location factors for secret probability boost
LOCATION_FACTORS = {
    "Ocean": 1.0,
    "Fisherman Island": 1.05,
    "Kohana Island": 1.08,
    "Kohana Volcano": 1.02,
    "Coral Reefs": 1.10,
    "Esoteric Depths": 1.12,
    "Tropical Grove": 1.15,
    "Crater Island": 1.03,
    "Lost Isle": 1.15,
    "Ancient Jungle": 1.20,
    "Underground Cellar": 1.08,
}

def detect_phase(total_fish: int) -> int:
    """Detect current phase based on total fish caught."""
    if total_fish <= 500:
        return 1
    elif total_fish <= 1500:
        return 2
    else:
        return 3

def get_location_factor(location: str) -> float:
    """Get location multiplier factor for secret chance."""
    return LOCATION_FACTORS.get(location, 1.0)

def calculate_secret_chance(
    total_fish: int,
    legendary_fish: int,
    mythic_fish: int,
    phase: int,
    luck_bonus: float = 0,
    location_factor: float = 1.0
) -> float:
    """
    Calculate secret fish chance percentage.
    Uses phase-based scoring with location adjustments.
    """
    
    # Validate inputs
    total_fish = max(0, total_fish)
    legendary_fish = max(0, min(legendary_fish, total_fish))
    mythic_fish = max(0, min(mythic_fish, total_fish))
    
    # Calculate ratios
    legendary_ratio = legendary_fish / total_fish if total_fish > 0 else 0
    mythic_ratio = mythic_fish / total_fish if total_fish > 0 else 0
    
    # Phase scores (location-adjusted)
    if phase == 1:
        phase1_score = 1.0 if 1 <= legendary_fish <= 2 else 0.3 * location_factor
        phase2_score = 0.2 * location_factor
        phase3_score = 0.1 * location_factor
    elif phase == 2:
        phase1_score = 1.0 if 1 <= legendary_fish <= 2 else 0.5 * location_factor
        phase2_score = 1.0 if mythic_fish >= 1 else 0.2 * location_factor
        phase3_score = 0.15 * location_factor
    else:  # Phase 3
        phase1_score = 1.0 if legendary_fish >= 2 else 0.7 * location_factor
        phase2_score = 1.0 if mythic_fish >= 1 else 0.5 * location_factor
        phase3_score = (mythic_ratio * 0.7 + legendary_ratio * 0.3) * location_factor
    
    # Calculate secret chance score
    secret_chance_score = (
        0.35 * phase1_score +
        0.45 * phase2_score +
        0.20 * phase3_score
    )
    
    # Convert to percentage with luck bonus
    secret_chance = secret_chance_score * 100 * (1 + luck_bonus / 100)
    
    # Cap at reasonable maximum
    return min(secret_chance, 20.0)

def simulate_monte_carlo(
    total_fish: int,
    legendary_fish: int,
    mythic_fish: int,
    luck_bonus: float = 0,
    location_factor: float = 1.0,
    iterations: int = 10000
) -> Tuple[float, Dict]:
    """
    Run Monte Carlo simulation for secret fish probability.
    Returns success rate and chart data.
    """
    
    successes = 0
    phase_dist = [0, 0, 0]  # Distribution by phase
    
    for _ in range(iterations):
        current_fish = total_fish
        current_phase = detect_phase(current_fish)
        
        # Simulate fishing until 4500 or secret found
        while current_fish < 4500:
            phase = detect_phase(current_fish)
            phase_dist[phase - 1] += 1
            
            # Calculate base chance for this phase
            base_chance = calculate_secret_chance(
                current_fish, legendary_fish, mythic_fish,
                phase, luck_bonus, location_factor
            )
            
            # Random check (with phase variance)
            if random.random() < (base_chance / 100):
                successes += 1
                break
            
            current_fish += 1
    
    success_rate = (successes / iterations) * 100 if iterations > 0 else 0
    
    # Normalize phase distribution
    total = sum(phase_dist)
    phase_dist = [x / total * 100 if total > 0 else 0 for x in phase_dist]
    
    chart_data = {
        "success_rate": success_rate,
        "phase_distribution": {
            "phase_1": phase_dist[0],
            "phase_2": phase_dist[1],
            "phase_3": phase_dist[2]
        }
    }
    
    return success_rate, chart_data
