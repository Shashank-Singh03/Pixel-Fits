import requests
import time
import os
from PIL import Image
import numpy as np

def test_backend():
    """Test the backend API"""
    base_url = "http://localhost:8000"
    
    # Test health endpoint
    try:
        response = requests.get(f"{base_url}/health")
        print(f"Health check: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Health check failed: {e}")
        return False
    
    # Create a test image
    test_image = np.random.randint(0, 255, (400, 300, 3), dtype=np.uint8)
    test_image_pil = Image.fromarray(test_image)
    
    # Save test image
    test_image_pil.save("test_image.jpg")
    
    # Test analyze-style endpoint
    try:
        with open("test_image.jpg", "rb") as f:
            files = {"file": ("test_image.jpg", f, "image/jpeg")}
            response = requests.post(f"{base_url}/analyze-style", files=files)
        
        print(f"Analyze style: {response.status_code}")
        print(f"Response: {response.json()}")
        
        # Clean up
        os.remove("test_image.jpg")
        return True
        
    except Exception as e:
        print(f"Analyze style failed: {e}")
        return False

if __name__ == "__main__":
    print("Testing backend API...")
    time.sleep(2)  # Wait for server to start
    test_backend()
