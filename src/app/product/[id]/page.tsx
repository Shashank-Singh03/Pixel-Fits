'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, MapPin, Tag } from 'lucide-react'
import type { Product } from '@/types'
import { getProductById } from '@/lib/api'

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const router = useRouter()
    const [product, setProduct] = useState<Product | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const load = async () => {
            try {
                const p = await getProductById(parseInt(id))
                setProduct(p)
            } catch {
                setError('Product not found')
            } finally {
                setIsLoading(false)
            }
        }
        load()
    }, [id])

    const formatPrice = (price: number) => `₹${price.toLocaleString()}`

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
                <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    if (error || !product) {
        return (
            <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-500 text-lg mb-4">{error || 'Product not found'}</p>
                    <button onClick={() => router.back()} className="text-indigo-600 hover:underline">Go back</button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
                {/* Back */}
                <button
                    onClick={() => router.back()}
                    className="text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-6 text-sm"
                >
                    <ArrowLeft className="h-4 w-4" /> Back to feed
                </button>

                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        {/* Image */}
                        <div className="aspect-square md:aspect-auto bg-gray-100">
                            <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Details */}
                        <div className="p-6 md:p-8 flex flex-col">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                                        {product.category}
                                    </span>
                                    {product.evergreen && (
                                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                                            ★ Evergreen
                                        </span>
                                    )}
                                </div>

                                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                                <p className="text-3xl font-bold text-indigo-600 mb-4">{formatPrice(product.price)}</p>

                                {product.description && (
                                    <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                                )}

                                {/* Tags */}
                                {product.tags.length > 0 && (
                                    <div className="mb-4">
                                        <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                                            <Tag className="h-4 w-4" /> Tags
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {product.tags.map((tag) => (
                                                <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* City Availability */}
                                {product.cityAvailability.length > 0 && (
                                    <div className="mb-6">
                                        <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                                            <MapPin className="h-4 w-4" /> Available in
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {product.cityAvailability.map((c) => (
                                                <span key={c} className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm">
                                                    {c}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* CTA */}
                            <button
                                onClick={() => router.push(`/request?product_id=${product.id}`)}
                                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-colors"
                            >
                                Request This Item →
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
