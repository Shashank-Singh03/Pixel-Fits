"""
PixelFit Backend — FastAPI Entry Point
"""
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import get_db, close_db, init_tables, seed_products
from .routes_style import router as style_router
from .routes_products import router as products_router
from .routes_orders import router as orders_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan: startup and shutdown."""
    # Startup
    await get_db()
    await init_tables()
    await seed_products()
    print("Database connected, tables initialized, products seeded.")
    yield
    # Shutdown
    await close_db()
    print("Database closed.")


app = FastAPI(
    title="PixelFit Commerce API",
    version="1.0.0",
    description="Demand-capture commerce API for PixelFit",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(style_router, tags=["Style"])
app.include_router(products_router, tags=["Products"])
app.include_router(orders_router, tags=["Orders"])


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "PixelFit Commerce API"}
