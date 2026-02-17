/**
 * API client for PixelFit FastAPI backend.
 */
import type { Product, Order, OrderRequest, StyleProfile, StyleAnalysisInput, OrderStatus } from '@/types'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

/* ===== Style ===== */

export async function analyzeStyle(input: StyleAnalysisInput): Promise<StyleProfile> {
    const res = await fetch(`${API_BASE}/analyze-style`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
    })
    if (!res.ok) throw new Error(`Style analysis failed: ${res.status}`)
    return res.json()
}

export async function analyzeStyleImage(file: File): Promise<{
    skinTone: string
    bodyType: string
    height: string
    suggestions: string[]
}> {
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch(`${API_BASE}/analyze-style/image`, {
        method: 'POST',
        body: formData,
    })
    if (!res.ok) throw new Error(`Image analysis failed: ${res.status}`)
    return res.json()
}

/* ===== Products ===== */

export async function getProducts(profileId?: string): Promise<Product[]> {
    const params = new URLSearchParams()
    if (profileId) params.set('profile_id', profileId)
    const res = await fetch(`${API_BASE}/products?${params.toString()}`)
    if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`)
    return res.json()
}

export async function getProductById(id: number): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/${id}`)
    if (!res.ok) throw new Error(`Product not found: ${res.status}`)
    return res.json()
}

/* ===== Orders ===== */

export async function submitOrder(order: OrderRequest): Promise<Order> {
    const res = await fetch(`${API_BASE}/order-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
    })
    if (!res.ok) {
        const err = await res.text()
        throw new Error(`Order failed: ${err}`)
    }
    return res.json()
}

export async function getOrders(adminKey: string): Promise<Order[]> {
    const res = await fetch(`${API_BASE}/admin/orders`, {
        headers: { Authorization: `Bearer ${adminKey}` },
    })
    if (!res.ok) throw new Error(`Failed to fetch orders: ${res.status}`)
    return res.json()
}

export async function updateOrderStatus(
    orderId: string,
    status: OrderStatus,
    adminKey: string
): Promise<Order> {
    const res = await fetch(`${API_BASE}/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminKey}`,
        },
        body: JSON.stringify({ status }),
    })
    if (!res.ok) throw new Error(`Status update failed: ${res.status}`)
    return res.json()
}
