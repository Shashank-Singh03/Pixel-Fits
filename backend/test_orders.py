"""
Backend API tests using httpx + pytest.
"""
import pytest
import asyncio
from httpx import AsyncClient, ASGITransport
from unittest.mock import patch, AsyncMock, MagicMock

# We test the app routes via httpx against the FastAPI app
# In a real setup, you'd use a test database. For V1, we mock the DB calls.


@pytest.fixture
def anyio_backend():
    return "asyncio"


def make_mock_pool():
    """Create a mock connection pool."""
    mock_conn = AsyncMock()
    mock_conn.__aenter__ = AsyncMock(return_value=mock_conn)
    mock_conn.__aexit__ = AsyncMock(return_value=False)

    mock_pool = AsyncMock()
    mock_pool.acquire = MagicMock(return_value=mock_conn)

    return mock_pool, mock_conn


@pytest.mark.asyncio
async def test_health_check():
    """Test health endpoint returns healthy."""
    with patch("backend.database.get_pool", new_callable=AsyncMock) as mock_get_pool, \
         patch("backend.database.init_tables", new_callable=AsyncMock):
        mock_pool, _ = make_mock_pool()
        mock_get_pool.return_value = mock_pool

        from backend.main import app
        transport = ASGITransport(app=app)
        async with AsyncClient(transport=transport, base_url="http://test") as client:
            response = await client.get("/health")
            assert response.status_code == 200
            data = response.json()
            assert data["status"] == "healthy"


@pytest.mark.asyncio
async def test_create_order_missing_fields():
    """Test order creation with missing fields returns 422."""
    with patch("backend.database.get_pool", new_callable=AsyncMock) as mock_get_pool, \
         patch("backend.database.init_tables", new_callable=AsyncMock):
        mock_pool, _ = make_mock_pool()
        mock_get_pool.return_value = mock_pool

        from backend.main import app
        transport = ASGITransport(app=app)
        async with AsyncClient(transport=transport, base_url="http://test") as client:
            response = await client.post("/order-request", json={})
            assert response.status_code == 422


@pytest.mark.asyncio
async def test_admin_orders_unauthorized():
    """Test admin orders endpoint without auth returns 401."""
    with patch("backend.database.get_pool", new_callable=AsyncMock) as mock_get_pool, \
         patch("backend.database.init_tables", new_callable=AsyncMock):
        mock_pool, _ = make_mock_pool()
        mock_get_pool.return_value = mock_pool

        from backend.main import app
        transport = ASGITransport(app=app)
        async with AsyncClient(transport=transport, base_url="http://test") as client:
            response = await client.get("/admin/orders")
            assert response.status_code == 401


@pytest.mark.asyncio
async def test_create_order_success():
    """Test successful order creation."""
    with patch("backend.database.get_pool", new_callable=AsyncMock) as mock_get_pool, \
         patch("backend.database.init_tables", new_callable=AsyncMock):
        mock_pool, mock_conn = make_mock_pool()
        mock_get_pool.return_value = mock_pool

        # Mock product lookup
        mock_conn.fetchrow = AsyncMock(side_effect=[
            {"id": 1, "name": "Test Product"},  # product exists check
            {  # created order fetch
                "id": "test-order-123",
                "productId": 1,
                "productName": "Test Product",
                "customerName": "Test User",
                "phone": "9876543210",
                "address": "123 Test Street",
                "city": "Mumbai",
                "budget": "2000-5000",
                "status": "pending",
                "createdAt": "2024-01-01 00:00:00",
            }
        ])
        mock_conn.execute = AsyncMock()

        from backend.main import app
        transport = ASGITransport(app=app)
        async with AsyncClient(transport=transport, base_url="http://test") as client:
            response = await client.post("/order-request", json={
                "productId": 1,
                "customerName": "Test User",
                "phone": "9876543210",
                "address": "123 Test Street",
                "city": "Mumbai",
                "budget": "2000-5000",
            })
            assert response.status_code == 201
            data = response.json()
            assert data["customerName"] == "Test User"
            assert data["status"] == "pending"


@pytest.mark.asyncio
async def test_admin_orders_with_auth():
    """Test admin orders endpoint with valid auth."""
    with patch("backend.database.get_pool", new_callable=AsyncMock) as mock_get_pool, \
         patch("backend.database.init_tables", new_callable=AsyncMock):
        mock_pool, mock_conn = make_mock_pool()
        mock_get_pool.return_value = mock_pool

        mock_conn.fetch = AsyncMock(return_value=[])

        from backend.main import app
        transport = ASGITransport(app=app)
        async with AsyncClient(transport=transport, base_url="http://test") as client:
            response = await client.get(
                "/admin/orders",
                headers={"Authorization": "Bearer pixelfit-admin-2024"}
            )
            assert response.status_code == 200
            assert response.json() == []


@pytest.mark.asyncio
async def test_update_order_status():
    """Test updating order status."""
    with patch("backend.database.get_pool", new_callable=AsyncMock) as mock_get_pool, \
         patch("backend.database.init_tables", new_callable=AsyncMock):
        mock_pool, mock_conn = make_mock_pool()
        mock_get_pool.return_value = mock_pool

        mock_conn.execute = AsyncMock(return_value="UPDATE 1")
        mock_conn.fetchrow = AsyncMock(return_value={
            "id": "test-order-123",
            "productId": 1,
            "productName": "Test Product",
            "customerName": "Test User",
            "phone": "9876543210",
            "address": "123 Test Street",
            "city": "Mumbai",
            "budget": "2000-5000",
            "status": "contacted",
            "createdAt": "2024-01-01 00:00:00",
        })

        from backend.main import app
        transport = ASGITransport(app=app)
        async with AsyncClient(transport=transport, base_url="http://test") as client:
            response = await client.patch(
                "/admin/orders/test-order-123",
                json={"status": "contacted"},
                headers={"Authorization": "Bearer pixelfit-admin-2024"}
            )
            assert response.status_code == 200
            data = response.json()
            assert data["status"] == "contacted"
