"""
Order routes — create, list (admin), update status (admin).
"""
import os
import uuid
from typing import List
from fastapi import APIRouter, HTTPException, Header
from .models import OrderRequest, OrderResponse, OrderStatusUpdate
from .database import get_db

router = APIRouter()

ADMIN_SECRET = os.getenv("ADMIN_SECRET", "pixelfit-admin-2024")


def _check_admin(authorization: str = Header(None)):
    """Validate admin auth."""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid authorization header")
    token = authorization.split(" ", 1)[1]
    if token != ADMIN_SECRET:
        raise HTTPException(status_code=401, detail="Invalid admin key")


@router.post("/order-request", response_model=OrderResponse, status_code=201)
async def create_order(order: OrderRequest):
    """Create a new order request."""
    db = await get_db()
    order_id = str(uuid.uuid4())[:25]

    # Verify product exists
    cursor = await db.execute(
        "SELECT id, name FROM products WHERE id = ?", (order.productId,)
    )
    product = await cursor.fetchone()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    # Insert order
    await db.execute(
        """INSERT INTO orders (id, user_id, product_id, customer_name, phone, address, city, budget, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')""",
        (order_id, order.userId, order.productId, order.customerName,
         order.phone, order.address, order.city, order.budget)
    )
    await db.commit()

    return OrderResponse(
        id=order_id,
        productId=order.productId,
        productName=product["name"],
        customerName=order.customerName,
        phone=order.phone,
        address=order.address,
        city=order.city,
        budget=order.budget,
        status="pending",
        createdAt=str(uuid.uuid4())[:10],  # placeholder, will be from DB
    )


@router.get("/admin/orders", response_model=List[OrderResponse])
async def list_orders(authorization: str = Header(None)):
    """List all orders (admin only)."""
    _check_admin(authorization)
    db = await get_db()

    cursor = await db.execute(
        """SELECT o.*, p.name as product_name
           FROM orders o
           LEFT JOIN products p ON o.product_id = p.id
           ORDER BY o.created_at DESC"""
    )
    rows = await cursor.fetchall()

    return [
        OrderResponse(
            id=row["id"],
            productId=row["product_id"],
            productName=row["product_name"] or "Unknown",
            customerName=row["customer_name"],
            phone=row["phone"],
            address=row["address"],
            city=row["city"],
            budget=row["budget"],
            status=row["status"],
            createdAt=str(row["created_at"]),
        )
        for row in rows
    ]


@router.patch("/admin/orders/{order_id}", response_model=OrderResponse)
async def update_order_status(
    order_id: str,
    body: OrderStatusUpdate,
    authorization: str = Header(None)
):
    """Update an order's status (admin only)."""
    _check_admin(authorization)
    db = await get_db()

    # Update
    await db.execute(
        "UPDATE orders SET status = ? WHERE id = ?",
        (body.status, order_id)
    )
    await db.commit()

    # Fetch updated
    cursor = await db.execute(
        """SELECT o.*, p.name as product_name
           FROM orders o
           LEFT JOIN products p ON o.product_id = p.id
           WHERE o.id = ?""",
        (order_id,)
    )
    row = await cursor.fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Order not found")

    return OrderResponse(
        id=row["id"],
        productId=row["product_id"],
        productName=row["product_name"] or "Unknown",
        customerName=row["customer_name"],
        phone=row["phone"],
        address=row["address"],
        city=row["city"],
        budget=row["budget"],
        status=row["status"],
        createdAt=str(row["created_at"]),
    )
