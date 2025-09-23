#!/usr/bin/env python3
"""
Test script for the Weather Recommendations API
"""

import requests
import json

def test_weather_api():
    """Test the weather recommendations API endpoints"""
    
    base_url = "http://localhost:8002"
    
    print("🌤️  Testing Weather Recommendations API")
    print("=" * 50)
    
    # Test health endpoint
    try:
        print("1. Testing health endpoint...")
        response = requests.get(f"{base_url}/health")
        if response.status_code == 200:
            print("✅ Health check passed")
            print(f"   Response: {response.json()}")
        else:
            print(f"❌ Health check failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Health check error: {e}")
    
    print()
    
    # Test city-based recommendations
    try:
        print("2. Testing city-based recommendations...")
        response = requests.get(f"{base_url}/weather-recommendations?city=Delhi")
        if response.status_code == 200:
            data = response.json()
            print("✅ City recommendations working")
            print(f"   Weather State: {data.get('weather_state')}")
            print(f"   Temperature: {data.get('temperature')}°C")
            print(f"   Quote: \"{data.get('quote')}\"")
            print(f"   Recommendations: {len(data.get('recommendations', []))} items")
            
            # Show first recommendation
            if data.get('recommendations'):
                first_rec = data['recommendations'][0]
                print(f"   Sample: {first_rec['name']} - ₹{first_rec['price']}")
        else:
            print(f"❌ City recommendations failed: {response.status_code}")
    except Exception as e:
        print(f"❌ City recommendations error: {e}")
    
    print()
    
    # Test coordinate-based recommendations
    try:
        print("3. Testing coordinate-based recommendations...")
        response = requests.get(f"{base_url}/weather-recommendations/coords?lat=28.6139&lon=77.2090")  # Delhi coordinates
        if response.status_code == 200:
            data = response.json()
            print("✅ Coordinate recommendations working")
            print(f"   Weather State: {data.get('weather_state')}")
            print(f"   Temperature: {data.get('temperature')}°C")
        else:
            print(f"❌ Coordinate recommendations failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Coordinate recommendations error: {e}")
    
    print()
    
    # Test IP-based recommendations
    try:
        print("4. Testing IP-based recommendations...")
        response = requests.get(f"{base_url}/weather-recommendations/ip")
        if response.status_code == 200:
            data = response.json()
            print("✅ IP recommendations working")
            print(f"   Weather State: {data.get('weather_state')}")
            print(f"   Temperature: {data.get('temperature')}°C")
        else:
            print(f"❌ IP recommendations failed: {response.status_code}")
    except Exception as e:
        print(f"❌ IP recommendations error: {e}")
    
    print()
    print("🏁 Testing complete!")

if __name__ == "__main__":
    test_weather_api()