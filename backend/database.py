"""
Database connection module using aiosqlite for local development.
Swap to asyncpg for production PostgreSQL.
"""
import os
import aiosqlite
from typing import Optional

DB_PATH = os.getenv("DATABASE_PATH", os.path.join(os.path.dirname(__file__), "..", "pixelfit.db"))

_db: Optional[aiosqlite.Connection] = None


async def get_db() -> aiosqlite.Connection:
    """Get or create the database connection."""
    global _db
    if _db is None:
        _db = await aiosqlite.connect(DB_PATH)
        _db.row_factory = aiosqlite.Row
    return _db


async def close_db():
    """Close the database connection."""
    global _db
    if _db is not None:
        await _db.close()
        _db = None


async def init_tables():
    """Create tables if they don't exist."""
    db = await get_db()
    await db.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS style_profiles (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            skin_tone TEXT NOT NULL,
            body_type TEXT NOT NULL,
            height TEXT NOT NULL,
            gender TEXT NOT NULL,
            city TEXT NOT NULL,
            style_vector TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            price REAL NOT NULL,
            image_url TEXT NOT NULL,
            description TEXT,
            tags TEXT DEFAULT '[]',
            city_availability TEXT DEFAULT '[]',
            skin_tones TEXT DEFAULT '[]',
            heights TEXT DEFAULT '[]',
            evergreen INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS orders (
            id TEXT PRIMARY KEY,
            user_id TEXT,
            product_id INTEGER NOT NULL,
            customer_name TEXT NOT NULL,
            phone TEXT NOT NULL,
            address TEXT NOT NULL,
            city TEXT NOT NULL,
            budget TEXT NOT NULL,
            status TEXT DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (product_id) REFERENCES products(id)
        );
    """)
    await db.commit()


async def seed_products():
    """Seed products if table is empty."""
    db = await get_db()
    cursor = await db.execute("SELECT COUNT(*) FROM products")
    row = await cursor.fetchone()
    if row[0] > 0:
        return  # Already seeded

    import json
    products = [
        ("Royal Blue Kurta with Churidar", "Men", 2999, "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop", "Traditional Indian kurta with modern fit", json.dumps(["kurta", "traditional", "formal"]), json.dumps(["Delhi", "Mumbai", "Bangalore", "Hyderabad"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium", "Tall"]), 1),
        ("White Cotton Kurta", "Men", 1999, "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop", "Crisp white cotton kurta perfect for summer", json.dumps(["kurta", "cotton", "summer"]), json.dumps(["Delhi", "Mumbai", "Pune", "Chennai"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium", "Tall"]), 0),
        ("Black Nehru Jacket", "Men", 8999, "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop", "Elegant black Nehru jacket for a sophisticated look", json.dumps(["jacket", "formal", "western"]), json.dumps(["Delhi", "Mumbai", "Bangalore"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium", "Tall"]), 1),
        ("Floral Anarkali Dress", "Women", 3999, "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop", "Beautiful floral Anarkali dress for festive occasions", json.dumps(["anarkali", "festive", "floral"]), json.dumps(["Delhi", "Mumbai", "Jaipur", "Lucknow"]), json.dumps(["Fair", "Wheatish"]), json.dumps(["Short", "Medium"]), 0),
        ("Red Silk Saree", "Women", 5999, "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop", "Elegant red silk saree with golden border", json.dumps(["saree", "silk", "wedding"]), json.dumps(["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium", "Tall"]), 1),
        ("Cotton Kurti with Palazzo", "Women", 2499, "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop", "Comfortable cotton kurti with palazzo pants", json.dumps(["kurti", "casual", "cotton"]), json.dumps(["Delhi", "Mumbai", "Pune", "Hyderabad"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium", "Tall"]), 0),
        ("Colorful Kids Kurta Set", "Kids", 1299, "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop", "Vibrant kurta set for kids", json.dumps(["kurta", "kids", "festive"]), json.dumps(["Delhi", "Mumbai", "Bangalore"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium"]), 0),
        ("Kids Denim Jacket", "Kids", 1999, "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop", "Stylish denim jacket for kids", json.dumps(["denim", "jacket", "casual"]), json.dumps(["Delhi", "Mumbai", "Pune"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium"]), 1),
        ("Indo-Western Fusion Dress", "Women", 3499, "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop", "Modern Indo-Western fusion dress", json.dumps(["fusion", "indo-western", "modern"]), json.dumps(["Delhi", "Mumbai", "Bangalore", "Hyderabad"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium", "Tall"]), 0),
        ("Cotton Pathani Suit", "Men", 2799, "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop", "Comfortable cotton Pathani suit", json.dumps(["pathani", "cotton", "traditional"]), json.dumps(["Delhi", "Lucknow", "Hyderabad"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium", "Tall"]), 0),
        ("Silk Lehenga Choli", "Women", 7999, "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop", "Stunning silk lehenga choli for weddings", json.dumps(["lehenga", "silk", "wedding"]), json.dumps(["Delhi", "Mumbai", "Jaipur", "Kolkata"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium", "Tall"]), 1),
        ("Kids Sherwani", "Kids", 2299, "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop", "Elegant sherwani for boys", json.dumps(["sherwani", "festive", "formal"]), json.dumps(["Delhi", "Mumbai", "Lucknow"]), json.dumps(["Fair", "Wheatish", "Brown", "Dark"]), json.dumps(["Short", "Medium"]), 0),
        ("Printed Palazzo Set", "Women", 1899, "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop", "Trendy printed palazzo set for everyday comfort", json.dumps(["palazzo", "casual", "printed"]), json.dumps(["Delhi", "Mumbai", "Pune", "Chennai"]), json.dumps(["Fair", "Wheatish", "Brown"]), json.dumps(["Medium", "Tall"]), 0),
        ("Linen Mandarin Shirt", "Men", 2199, "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop", "Premium linen mandarin collar shirt", json.dumps(["shirt", "linen", "smart-casual"]), json.dumps(["Mumbai", "Bangalore", "Goa"]), json.dumps(["Wheatish", "Brown", "Dark"]), json.dumps(["Medium", "Tall"]), 1),
        ("Girls Party Frock", "Kids", 1599, "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop", "Beautiful embroidered party frock", json.dumps(["frock", "party", "embroidery"]), json.dumps(["Delhi", "Mumbai", "Bangalore"]), json.dumps(["Fair", "Wheatish"]), json.dumps(["Short", "Medium"]), 0),
    ]

    await db.executemany(
        """INSERT INTO products (name, category, price, image_url, description, tags, city_availability, skin_tones, heights, evergreen)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        products
    )
    await db.commit()
    print(f"Seeded {len(products)} products")
