'use client'

import { useState, useEffect, useCallback } from 'react'
import { Lock, RefreshCw } from 'lucide-react'
import type { Order, OrderStatus } from '@/types'
import { getOrders, updateOrderStatus } from '@/lib/api'

const STATUS_COLORS: Record<OrderStatus, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    contacted: 'bg-blue-100 text-blue-800',
    fulfilled: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
}

const STATUS_OPTIONS: OrderStatus[] = ['pending', 'contacted', 'fulfilled', 'cancelled']

export default function AdminPage() {
    const [adminKey, setAdminKey] = useState('')
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [orders, setOrders] = useState<Order[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [updatingId, setUpdatingId] = useState<string | null>(null)

    const fetchOrders = useCallback(async () => {
        try {
            setIsLoading(true)
            setError('')
            const data = await getOrders(adminKey)
            setOrders(data)
        } catch {
            setError('Failed to fetch orders')
        } finally {
            setIsLoading(false)
        }
    }, [adminKey])

    // Auto-refresh every 30s
    useEffect(() => {
        if (!isAuthenticated) return
        fetchOrders()
        const interval = setInterval(fetchOrders, 30000)
        return () => clearInterval(interval)
    }, [isAuthenticated, fetchOrders])

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            setIsLoading(true)
            setError('')
            await getOrders(adminKey) // Test auth
            setIsAuthenticated(true)
        } catch {
            setError('Invalid admin key')
        } finally {
            setIsLoading(false)
        }
    }

    const handleStatusUpdate = async (orderId: string, newStatus: OrderStatus) => {
        try {
            setUpdatingId(orderId)
            const updated = await updateOrderStatus(orderId, newStatus, adminKey)
            setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)))
        } catch {
            setError('Failed to update status')
        } finally {
            setUpdatingId(null)
        }
    }

    // Login gate
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
                <div className="max-w-sm w-full mx-4">
                    <div className="bg-white rounded-xl shadow-sm border p-8">
                        <div className="text-center mb-6">
                            <Lock className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                            <h1 className="text-2xl font-bold text-gray-900">Admin Access</h1>
                            <p className="text-gray-500 text-sm mt-1">Enter admin key to view orders</p>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg mb-4 text-sm">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin}>
                            <input
                                type="password"
                                value={adminKey}
                                onChange={(e) => setAdminKey(e.target.value)}
                                placeholder="Admin secret key"
                                className="w-full py-3 px-4 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                autoFocus
                            />
                            <button
                                type="submit"
                                disabled={isLoading || !adminKey}
                                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                            >
                                {isLoading ? 'Verifying...' : 'Enter Dashboard'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Order Dashboard</h1>
                        <p className="text-gray-600">{orders.length} total orders</p>
                    </div>
                    <button
                        onClick={fetchOrders}
                        disabled={isLoading}
                        className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                    >
                        <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {STATUS_OPTIONS.map((s) => {
                        const count = orders.filter((o) => o.status === s).length
                        return (
                            <div key={s} className="bg-white rounded-xl border p-4">
                                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[s]}`}>
                                    {s}
                                </span>
                                <p className="text-2xl font-bold text-gray-900 mt-2">{count}</p>
                            </div>
                        )
                    })}
                </div>

                {/* Orders Table */}
                {orders.length === 0 ? (
                    <div className="bg-white rounded-xl border p-12 text-center">
                        <p className="text-gray-500 text-lg">No orders yet</p>
                        <p className="text-gray-400 text-sm mt-1">Orders will appear here when customers submit requests</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-xl border overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50 border-b">
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Customer</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Product</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Phone</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">City</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Budget</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order.id} className="border-b last:border-b-0 hover:bg-gray-50">
                                            <td className="py-3 px-4">
                                                <div className="font-medium text-gray-900">{order.customerName}</div>
                                                <div className="text-xs text-gray-400 truncate max-w-[150px]">{order.address}</div>
                                            </td>
                                            <td className="py-3 px-4 text-sm text-gray-700">{order.productName}</td>
                                            <td className="py-3 px-4 text-sm text-gray-700">{order.phone}</td>
                                            <td className="py-3 px-4 text-sm text-gray-700">{order.city}</td>
                                            <td className="py-3 px-4 text-sm text-gray-700">{order.budget}</td>
                                            <td className="py-3 px-4 text-sm text-gray-500">
                                                {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    year: 'numeric',
                                                })}
                                            </td>
                                            <td className="py-3 px-4">
                                                <select
                                                    value={order.status}
                                                    onChange={(e) => handleStatusUpdate(order.id, e.target.value as OrderStatus)}
                                                    disabled={updatingId === order.id}
                                                    className={`px-3 py-1 rounded-full text-xs font-medium border-0 cursor-pointer ${STATUS_COLORS[order.status]} ${updatingId === order.id ? 'opacity-50' : ''
                                                        }`}
                                                >
                                                    {STATUS_OPTIONS.map((s) => (
                                                        <option key={s} value={s}>
                                                            {s}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
