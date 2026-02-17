"""
Product routes.
"""
import json
from typing import Optional, List
from fastapi import APIRouter, Query
from .models import ProductResponse
from .database import get_db

router = APIRouter()


def row_to_product(row) -> dict:
    """Convert a database row to a product dict."""
    return {
        "id": row["id"],
        "name": row["name"],
        "category": row["category"],
        "price": row["price"],
        "imageUrl": row["image_url"],
        "description": row["description"] or "",
        "tags": json.loads(row["tags"]) if row["tags"] else [],
        "cityAvailability": json.loads(row["city_availability"]) if row["city_availability"] else [],
        "skinTones": json.loads(row["skin_tones"]) if row["skin_tones"] else [],
        "heights": json.loads(row["heights"]) if row["heights"] else [],
        "evergreen": bool(row["evergreen"]),
    }


@router.get("/products", response_model=List[ProductResponse])
async def get_products(
    profile_id: Optional[str] = Query(None, description="Style profile ID for personalization"),
    category: Optional[str] = Query(None, description="Filter by category"),
    city: Optional[str] = Query(None, description="Filter by city availability"),
):
    """Return products, optionally personalized by style profile."""
    db = await get_db()

    # If profile given, fetch for filtering
    profile = None
    if profile_id:
        cursor = await db.execute(
            "SELECT * FROM style_profiles WHERE id = ?", (profile_id,)
        )
        profile = await cursor.fetchone()

    cursor = await db.execute("SELECT * FROM products ORDER BY id DESC")
    rows = await cursor.fetchall()

    products = [row_to_product(row) for row in rows]

    # Filter by category
    if category:
        products = [p for p in products if p["category"].lower() == category.lower()]

    # Filter by city
    if city:
        products = [p for p in products if city in p["cityAvailability"]]

    # If profile, score and sort by relevance
    if profile:
        products = _score_and_sort(products, profile)

    return products


@router.get("/products/{product_id}", response_model=ProductResponse)
async def get_product(product_id: int):
    """Return a single product by ID."""
    db = await get_db()
    cursor = await db.execute("SELECT * FROM products WHERE id = ?", (product_id,))
    row = await cursor.fetchone()

    if not row:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Product not found")

    return row_to_product(row)


def _score_and_sort(products: list, profile) -> list:
    """Score products by relevance to user profile."""
    scored = []
    for p in products:
        score = 0
        # Gender match
        if profile["gender"] and profile["gender"] == p["category"]:
            score += 3
        # Skin tone match
        if profile["skin_tone"] and profile["skin_tone"] in p["skinTones"]:
            score += 2
        # Height match
        if profile["height"] and profile["height"] in p["heights"]:
            score += 1
        # City match
        if profile["city"] and profile["city"] in p["cityAvailability"]:
            score += 2
        # Evergreen bonus
        if p["evergreen"]:
            score += 1
        scored.append((score, p))

    scored.sort(key=lambda x: x[0], reverse=True)
    return [p for _, p in scored]
