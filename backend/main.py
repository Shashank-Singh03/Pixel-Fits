from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import cv2
import numpy as np
from PIL import Image
import io
import json
from typing import Dict, List
import random

app = FastAPI(title="Pixel Fits Style Analyzer", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def analyze_skin_tone(image: np.ndarray) -> str:
    """Analyze skin tone using OpenCV HaarCascade"""
    try:
        # Load Haar cascade for face detection
        face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        
        # Convert to grayscale for face detection
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        
        # Detect faces
        faces = face_cascade.detectMultiScale(gray, 1.1, 4)
        
        if len(faces) == 0:
            return "Wheatish"  # Default fallback
        
        # Get the first detected face
        x, y, w, h = faces[0]
        face_region = image[y:y+h, x:x+w]
        
        if face_region.size == 0:
            return "Wheatish"
        
        # Convert to HSV for better skin tone analysis
        hsv_face = cv2.cvtColor(face_region, cv2.COLOR_BGR2HSV)
        
        # Calculate average skin tone
        avg_hue = np.mean(hsv_face[:, :, 0])
        avg_saturation = np.mean(hsv_face[:, :, 1])
        avg_value = np.mean(hsv_face[:, :, 2])
        
        # Simple rule-based classification
        if avg_value > 200 and avg_saturation < 30:
            return "Fair"
        elif avg_value > 150 and avg_saturation < 50:
            return "Wheatish"
        elif avg_value > 100 and avg_saturation < 80:
            return "Brown"
        else:
            return "Dark"
            
    except Exception as e:
        print(f"Error in skin tone analysis: {e}")
        return "Wheatish"

def analyze_body_proportions(image: np.ndarray) -> tuple[str, str]:
    """Analyze body proportions using image dimensions and basic computer vision"""
    try:
        h, w, _ = image.shape
        
        # Simple height classification based on image aspect ratio
        aspect_ratio = h / w
        
        if aspect_ratio > 1.5:
            height_category = "Tall"
        elif aspect_ratio > 1.2:
            height_category = "Medium"
        else:
            height_category = "Short"
        
        # Simple body type classification based on image analysis
        # Convert to grayscale for analysis
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        
        # Calculate image variance (rough indicator of body shape complexity)
        variance = np.var(gray)
        
        # Calculate edge density (another indicator)
        edges = cv2.Canny(gray, 50, 150)
        edge_density = np.sum(edges > 0) / (h * w)
        
        # Simple rule-based classification
        if variance > 5000 and edge_density > 0.1:
            body_type = "Heavyset"
        elif variance > 3000 and edge_density > 0.05:
            body_type = "Average"
        else:
            body_type = "Slim"
        
        return height_category, body_type
        
    except Exception as e:
        print(f"Error in body analysis: {e}")
        return "Medium", "Average"

def generate_style_suggestions(skin_tone: str, height: str, body_type: str) -> List[str]:
    """Generate style suggestions based on analysis"""
    suggestions = []
    
    # Skin tone based suggestions
    if skin_tone == "Fair":
        suggestions.extend(["Light colored shirts", "Pastel colors", "Soft blues and pinks"])
    elif skin_tone == "Wheatish":
        suggestions.extend(["Earth tones", "Warm colors", "Creams and beiges"])
    elif skin_tone == "Brown":
        suggestions.extend(["Rich colors", "Deep blues and greens", "Bold patterns"])
    else:  # Dark
        suggestions.extend(["Bright colors", "White and light colors", "Vibrant patterns"])
    
    # Height based suggestions
    if height == "Short":
        suggestions.extend(["Vertical stripes", "High-waisted pants", "Monochrome outfits"])
    elif height == "Tall":
        suggestions.extend(["Horizontal patterns", "Layered looks", "Bold accessories"])
    else:  # Medium
        suggestions.extend(["Balanced proportions", "Classic fits", "Versatile styles"])
    
    # Body type based suggestions
    if body_type == "Slim":
        suggestions.extend(["Layered clothing", "Textured fabrics", "Belted styles"])
    elif body_type == "Heavyset":
        suggestions.extend(["Dark colors", "Vertical lines", "Fitted but not tight"])
    else:  # Average
        suggestions.extend(["Classic cuts", "Well-fitted clothes", "Timeless styles"])
    
    # Remove duplicates and return top suggestions
    unique_suggestions = list(dict.fromkeys(suggestions))
    return unique_suggestions[:5]

@app.post("/analyze-style")
async def analyze_style(file: UploadFile = File(...)):
    """Analyze uploaded image for style recommendations"""
    try:
        # Read and process the uploaded image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents))
        image = image.convert('RGB')
        image_array = np.array(image)
        
        # Convert RGB to BGR for OpenCV
        image_bgr = cv2.cvtColor(image_array, cv2.COLOR_RGB2BGR)
        
        # Analyze skin tone
        skin_tone = analyze_skin_tone(image_bgr)
        
        # Analyze body proportions
        height, body_type = analyze_body_proportions(image_bgr)
        
        # Generate style suggestions
        suggestions = generate_style_suggestions(skin_tone, height, body_type)
        
        # Return results
        result = {
            "skinTone": skin_tone,
            "height": height,
            "bodyType": body_type,
            "suggestions": suggestions
        }
        
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing image: {str(e)}")

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "Pixel Fits Style Analyzer"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
