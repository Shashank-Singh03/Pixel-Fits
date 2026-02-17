"""
Style analysis routes.
"""
import uuid
import json
from fastapi import APIRouter, UploadFile, File
from .models import StyleAnalysisRequest, StyleAnalysisResponse
from .database import get_db

router = APIRouter()


@router.post("/analyze-style", response_model=StyleAnalysisResponse)
async def analyze_style(data: StyleAnalysisRequest):
    """Save style profile and return suggestions."""
    db = await get_db()
    profile_id = str(uuid.uuid4())[:25]
    user_id = str(uuid.uuid4())[:25]

    # Create user
    await db.execute("INSERT INTO users (id) VALUES (?)", (user_id,))

    # Create style profile
    await db.execute(
        """INSERT INTO style_profiles (id, user_id, skin_tone, body_type, height, gender, city, style_vector)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
        (profile_id, user_id, data.skinTone, data.bodyType,
         data.height, data.gender, data.city, data.styleVector or "")
    )
    await db.commit()

    # Generate suggestions based on input
    suggestions = _generate_suggestions(data.skinTone, data.bodyType, data.gender)

    return StyleAnalysisResponse(
        profileId=profile_id,
        skinTone=data.skinTone,
        bodyType=data.bodyType,
        height=data.height,
        gender=data.gender,
        city=data.city,
        suggestions=suggestions,
    )


@router.post("/analyze-style/image")
async def analyze_style_image(file: UploadFile = File(...)):
    """Analyze uploaded image and return detected attributes."""
    # For V1, return reasonable defaults — real CV model coming later
    return {
        "skinTone": "Wheatish",
        "bodyType": "Average",
        "height": "Medium",
        "suggestions": [
            "Earth-tone colors would suit you well",
            "Try structured fits for a polished look",
            "Pastels and muted shades will complement your tone",
        ],
    }


def _generate_suggestions(skin_tone: str, body_type: str, gender: str) -> list:
    """Generate style suggestions based on profile attributes."""
    suggestions = []

    tone_map = {
        "Fair": ["Pastels and jewel tones suit you beautifully", "Try navy, emerald, and rose shades"],
        "Wheatish": ["Earth tones and warm colors are perfect for you", "Mustard, terracotta, olive green work great"],
        "Brown": ["Bold colors and rich fabrics look stunning", "Try deep reds, royal blues, and golds"],
        "Dark": ["Bright colors and high-contrast outfits pop amazingly", "Try coral, turquoise, and off-white"],
    }
    suggestions.extend(tone_map.get(skin_tone, ["Try versatile neutrals"]))

    body_map = {
        "Slim": ["Layered outfits add dimension", "Try textured fabrics and patterns"],
        "Average": ["Most silhouettes work for you", "Experiment with both fitted and relaxed styles"],
        "Heavyset": ["Vertical patterns elongate your frame", "Dark, solid colors create a sleek look"],
    }
    suggestions.extend(body_map.get(body_type, ["Choose comfortable fits"]))

    if gender == "Women":
        suggestions.append("A-line silhouettes are universally flattering")
    elif gender == "Men":
        suggestions.append("Well-fitted kurtas make a strong statement")
    elif gender == "Kids":
        suggestions.append("Bright, playful patterns are great for kids")

    return suggestions
