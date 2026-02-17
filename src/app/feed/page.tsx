'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Sparkles, ArrowLeft } from 'lucide-react'
import type { Product, StyleProfile } from '@/types'
import { getProducts } from '@/lib/api'

export default function FeedPage() {
    const router = useRouter()
    const [products, setProducts] = useState<Product[]>([])
    const [profile, setProfile] = useState<StyleProfile | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const loadData = async () => {
            try {
                // Get profile from session
                const profileData = sessionStorage.getItem('styleProfile')
                const profileId = sessionStorage.getItem('profileId')

                if (profileData) {
                    setProfile(JSON.parse(profileData))
                }

                const items = await getProducts(profileId || undefined)
                setProducts(items)
            } catch {
                setError('Failed to load products')
            } finally {
                setIsLoading(false)
            }
        }
        loadData()
    }, [])

    const formatPrice = (price: number) => `₹${price.toLocaleString()}`

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-600">Loading your personalized feed...</p>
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
                        <button
                            onClick={() => router.back()}
                            className="text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-2 text-sm"
                        >
                            <ArrowLeft className="h-4 w-4" /> Back
                        </button>
                        <h1 className="text-3xl font-bold text-gray-900">Your Recommendations</h1>
                        {profile && (
                            <p className="text-gray-600 mt-1">
                                Personalized for{' '}
                                <span className="font-medium">{profile.gender}</span> •{' '}
                                <span className="font-medium">{profile.skinTone}</span> •{' '}
                                <span className="font-medium">{profile.city}</span>
                            </p>
                        )}
                    </div>
                    {profile && (
                        <div className="hidden md:flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full">
                            <Sparkles className="h-4 w-4" />
                            <span className="text-sm font-medium">AI Personalized</span>
                        </div>
                    )}
                </div>

                {/* Suggestions */}
                {profile?.suggestions && profile.suggestions.length > 0 && (
                    <div className="bg-white rounded-xl shadow-sm border p-5 mb-8">
                        <h3 className="font-semibold text-gray-900 mb-3">Style Tips for You</h3>
                        <div className="flex flex-wrap gap-2">
                            {profile.suggestions.map((s, i) => (
                                <span key={i} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm">
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {/* Product Grid */}
                {products.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">No products available yet.</p>
                        <Link href="/style" className="text-indigo-600 hover:underline mt-2 inline-block">
                            Try a different style profile
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <Link
                                key={product.id}
                                href={`/product/${product.id}`}
                                className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow group"
                            >
                                <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
                                    <img
                                        src={product.imageUrl}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                    {product.evergreen && (
                                        <span className="absolute top-3 left-3 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                                            ★ Evergreen
                                        </span>
                                    )}
                                    <span className="absolute top-3 right-3 bg-white/90 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
                                        {product.category}
                                    </span>
                                </div>
                                <div className="p-4">
                                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{product.name}</h3>
                                    {product.description && (
                                        <p className="text-gray-500 text-sm mb-2 line-clamp-2">{product.description}</p>
                                    )}
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>
                                        <span className="text-indigo-600 text-sm font-medium group-hover:underline">
                                            View →
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
