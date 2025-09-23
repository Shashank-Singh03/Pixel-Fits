from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests
import json
from typing import Dict, List
import os

app = FastAPI(title="Weather Recommendations API", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# OpenWeatherMap API configuration
OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "8a889dd61f8529981a8fbad0964beb60")
OPENWEATHER_BASE_URL = "http://api.openweathermap.org/data/2.5/weather"

def get_weather_by_city(city: str) -> Dict:
    """Get weather data for a specific city"""
    try:
        params = {
            "q": city,
            "appid": OPENWEATHER_API_KEY,
            "units": "metric"
        }
        response = requests.get(OPENWEATHER_BASE_URL, params=params)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=400, detail=f"Failed to fetch weather data: {str(e)}")

def get_weather_by_coords(lat: float, lon: float) -> Dict:
    """Get weather data by coordinates"""
    try:
        params = {
            "lat": lat,
            "lon": lon,
            "appid": OPENWEATHER_API_KEY,
            "units": "metric"
        }
        response = requests.get(OPENWEATHER_BASE_URL, params=params)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=400, detail=f"Failed to fetch weather data: {str(e)}")

def get_weather_recommendations(weather_data: Dict) -> Dict:
    """Generate weather-based recommendations"""
    temp = weather_data.get("main", {}).get("temp", 20)
    condition = weather_data.get("weather", [{}])[0].get("main", "").lower()
    
    # Determine weather state
    if temp < 15 or "snow" in condition or "cold" in condition:
        weather_state = "cold"
        quote = "tapman thanda hai"
        recommendations = [
            {"name": "Woolen Sweater", "category": "Men", "price": 2500, "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300"},
            {"name": "Winter Jacket", "category": "Women", "price": 3500, "image": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300"},
            {"name": "Cashmere Shawl", "category": "Women", "price": 4500, "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300"},
            {"name": "Thermal Innerwear", "category": "Men", "price": 1200, "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300"},
            {"name": "Woolen Scarf", "category": "Unisex", "price": 800, "image": "https://images.unsplash.com/photo-1601925260369-0a2a2b0b5a0b?w=300"}
        ]
    elif temp > 30 or "hot" in condition or "clear" in condition:
        weather_state = "hot"
        quote = "tapman garm hai"
        recommendations = [
            {"name": "Cotton Kurta", "category": "Men", "price": 1800, "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300"},
            {"name": "Linen Shirt", "category": "Men", "price": 2200, "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"},
            {"name": "Cotton Saree", "category": "Women", "price": 3200, "image": "https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=300"},
            {"name": "Summer Shorts", "category": "Men", "price": 1500, "image": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300"},
            {"name": "Light Chiffon Top", "category": "Women", "price": 1200, "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300"}
        ]
    else:  # Rainy or moderate weather
        weather_state = "rainy"
        quote = "dekho baarish ho rhi hai"
        recommendations = [
            {"name": "Raincoat", "category": "Unisex", "price": 2800, "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300"},
            {"name": "Waterproof Jacket", "category": "Men", "price": 4200, "image": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300"},
            {"name": "Rubber Boots", "category": "Unisex", "price": 1800, "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300"},
            {"name": "Quick-Dry Trousers", "category": "Men", "price": 2500, "image": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300"},
            {"name": "Waterproof Bag", "category": "Unisex", "price": 1200, "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300"}
        ]
    
    return {
        "weather_state": weather_state,
        "temperature": temp,
        "condition": condition,
        "quote": quote,
        "recommendations": recommendations
    }

@app.get("/weather-recommendations")
async def get_weather_recommendations_by_city(city: str = "Delhi"):
    """Get weather recommendations for a specific city"""
    try:
        weather_data = get_weather_by_city(city)
        recommendations = get_weather_recommendations(weather_data)
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/weather-recommendations/coords")
async def get_weather_recommendations_by_coords(lat: float, lon: float):
    """Get weather recommendations by coordinates"""
    try:
        weather_data = get_weather_by_coords(lat, lon)
        recommendations = get_weather_recommendations(weather_data)
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/weather-recommendations/ip")
async def get_weather_recommendations_by_ip():
    """Get weather recommendations by IP geolocation"""
    try:
        # For demo purposes, we'll use Delhi as default
        # In production, you'd use a service like ipapi.co or similar
        weather_data = get_weather_by_city("Delhi")
        recommendations = get_weather_recommendations(weather_data)
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "Weather Recommendations API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002)
