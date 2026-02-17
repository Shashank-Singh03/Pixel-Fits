'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { CheckCircle, ArrowLeft } from 'lucide-react'
import type { Product } from '@/types'
import { getProductById, submitOrder } from '@/lib/api'

function RequestForm() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const productId = searchParams.get('product_id')

    const [product, setProduct] = useState<Product | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [error, setError] = useState('')

    // Form fields
    const [customerName, setCustomerName] = useState('')
    const [phone, setPhone] = useState('')
    const [address, setAddress] = useState('')
    const [city, setCity] = useState('')
    const [budget, setBudget] = useState('')

    useEffect(() => {
        if (!productId) {
            setError('No product selected')
            setIsLoading(false)
            return
        }
        const load = async () => {
            try {
                const p = await getProductById(parseInt(productId))
                setProduct(p)
                // Pre-fill city from session if available
                const profileData = sessionStorage.getItem('styleProfile')
                if (profileData) {
                    const profile = JSON.parse(profileData)
                    setCity(profile.city || '')
                }
            } catch {
                setError('Product not found')
            } finally {
                setIsLoading(false)
            }
        }
        load()
    }, [productId])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!product) return

        if (!customerName || !phone || !address || !city || !budget) {
            setError('Please fill all fields')
            return
        }

        if (phone.length < 10) {
            setError('Please enter a valid phone number')
            return
        }

        try {
            setIsSubmitting(true)
            setError('')
            await submitOrder({
                productId: product.id,
                customerName,
                phone,
                address,
                city,
                budget,
            })
            setSubmitted(true)
        } catch {
            setError('Failed to submit order. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
                <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    // Success state
    if (submitted) {
        return (
            <div className="min-h-screen bg-gray-50 pt-24 pb-12">
                <div className="max-w-lg mx-auto px-4 text-center">
                    <div className="bg-white rounded-xl shadow-sm border p-8">
                        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Request Submitted!</h1>
                        <p className="text-gray-600 mb-6">
                            We&apos;ve received your request for <strong>{product?.name}</strong>.
                            Our team will contact you at <strong>{phone}</strong> shortly to confirm availability and delivery.
                        </p>
                        <div className="space-y-3">
                            <button
                                onClick={() => router.push('/feed')}
                                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                            >
                                Browse More Products
                            </button>
                            <button
                                onClick={() => router.push('/')}
                                className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                            >
                                Back to Home
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="max-w-2xl mx-auto px-4">
                <button
                    onClick={() => router.back()}
                    className="text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-6 text-sm"
                >
                    <ArrowLeft className="h-4 w-4" /> Back
                </button>

                <h1 className="text-3xl font-bold text-gray-900 mb-2">Request This Item</h1>
                <p className="text-gray-600 mb-6">Fill in your details and we&apos;ll source this for you</p>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {/* Product Summary */}
                {product && (
                    <div className="bg-white rounded-xl shadow-sm border p-4 mb-6 flex gap-4">
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div>
                            <h3 className="font-semibold text-gray-900">{product.name}</h3>
                            <p className="text-indigo-600 font-bold">₹{product.price.toLocaleString()}</p>
                            <p className="text-sm text-gray-500">{product.category}</p>
                        </div>
                    </div>
                )}

                {/* Order Form */}
                <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-6 space-y-5">
                    <div>
                        <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input
                            id="customerName"
                            type="text"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="Your full name"
                            className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                        <input
                            id="phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="10-digit phone number"
                            className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Delivery Address *</label>
                        <textarea
                            id="address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Complete delivery address"
                            rows={3}
                            className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                        <input
                            id="city"
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Your city"
                            className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">Budget Range *</label>
                        <select
                            id="budget"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            required
                        >
                            <option value="">Select budget range</option>
                            <option value="Under ₹1,000">Under ₹1,000</option>
                            <option value="₹1,000 - ₹3,000">₹1,000 - ₹3,000</option>
                            <option value="₹3,000 - ₹5,000">₹3,000 - ₹5,000</option>
                            <option value="₹5,000 - ₹10,000">₹5,000 - ₹10,000</option>
                            <option value="₹10,000+">₹10,000+</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            'Submit Order Request'
                        )}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default function RequestPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
                <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
        }>
            <RequestForm />
        </Suspense>
    )
}
