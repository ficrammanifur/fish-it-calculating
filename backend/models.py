from pydantic import BaseModel, Field
from typing import Optional, List

class Location(BaseModel):
    name: str
    description: str
    secret_boost: float
    recommended_rods: List[str] = []
    difficulty: str = "Medium"

class Fish(BaseModel):
    name: str
    rarity: str  # Common, Uncommon, Rare, Epic, Legendary, Mythic, Secret
    catch_rate: float
    locations: List[str]
    added_date: Optional[str] = None

class Rod(BaseModel):
    name: str
    tier: str  # Common, Uncommon, Rare, Epic, Legendary, Mythic, Secret
    luck_bonus: float
    speed: float
    price: int
    locations: List[str] = []

class Enchant(BaseModel):
    name: str
    bonus_type: str
    value: float
    compatible_rods: List[str]

class RedeemCode(BaseModel):
    code: str
    reward: str
    expiry_date: Optional[str] = None
    status: str = "active"
