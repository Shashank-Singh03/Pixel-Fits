"""
Pydantic models for request/response validation.
"""
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum


class OrderStatus(str, Enum):
    pending = "pending"
    contacted = "contacted"
    fulfilled = "fulfilled"
    cancelled = "cancelled"


# --- Style Analysis ---

class StyleAnalysisRequest(BaseModel):
    skinTone: str = Field(..., description="Detected or selected skin tone")
    bodyType: str = Field(..., description="Detected or selected body type")
    height: str = Field(..., description="Detected or selected height")
    gender: str = Field(..., description="Gender: Men, Women, Kids")
    city: str = Field(..., description="City for hyperlocal availability")
    styleVector: Optional[str] = Field(None, description="JSON style vector from AI analysis")


class StyleAnalysisResponse(BaseModel):
    profileId: str
    skinTone: str
    bodyType: str
    height: str
    gender: str
    city: str
    suggestions: List[str]


# --- Products ---

class ProductResponse(BaseModel):
    id: int
    name: str
    category: str
    price: float
    imageUrl: str
    description: Optional[str] = None
    tags: List[str] = []
    cityAvailability: List[str] = []
    skinTones: List[str] = []
    heights: List[str] = []
    evergreen: bool = False


# --- Orders ---

class OrderRequest(BaseModel):
    productId: int = Field(..., description="Product being requested")
    customerName: str = Field(..., min_length=1, description="Customer full name")
    phone: str = Field(..., min_length=10, description="Customer phone number")
    address: str = Field(..., min_length=5, description="Delivery address")
    city: str = Field(..., min_length=1, description="City")
    budget: str = Field(..., description="Budget range e.g. '2000-5000'")
    userId: Optional[str] = Field(None, description="Optional user ID if logged in")


class OrderResponse(BaseModel):
    id: str
    productId: int
    productName: str
    customerName: str
    phone: str
    address: str
    city: str
    budget: str
    status: str
    createdAt: str


class OrderStatusUpdate(BaseModel):
    status: OrderStatus
