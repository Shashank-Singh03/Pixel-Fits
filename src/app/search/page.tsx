'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Search, Filter } from 'lucide-react'
import { Product } from '@/types'
import ProductGrid from '@/components/products/ProductGrid'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (query) {
      searchProducts(query)
    } else {
      setProducts([])
      setLoading(false)
    }
  }, [query])

  const searchProducts = async (searchQuery: string) => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch(`/api/products?q=${encodeURIComponent(searchQuery)}`)
      if (!response.ok) {
        console.warn('API failed, trying fallback search...')
        // Fallback to client-side search using JSON data
        await searchProductsFallback(searchQuery)
        return
      }
      
      const data = await response.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Search error:', err)
      // Try fallback search before showing error
      try {
        await searchProductsFallback(searchQuery)
      } catch (fallbackErr) {
        console.error('Fallback search also failed:', fallbackErr)
        setError('Failed to search products. Please try again.')
        setProducts([])
      }
    } finally {
      setLoading(false)
    }
  }

  const searchProductsFallback = async (searchQuery: string) => {
    try {
      // Import the JSON data directly
      const productsData = await import('../../../../data/products-demo.json')
      const allProducts = productsData.default || []
      
      // Filter products based on search query
      const filteredProducts = allProducts.filter((product: Product) => {
        const query = searchQuery.toLowerCase()
        return (
          product.title.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          (product.description && product.description.toLowerCase().includes(query))
        )
      })
      
      setProducts(filteredProducts)
      console.log(`Fallback search found ${filteredProducts.length} products for "${searchQuery}"`)
    } catch (err) {
      console.error('Fallback search failed:', err)
      throw err
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Search className="h-8 w-8 text-orange-500" />
            <h1 className="text-3xl font-bold text-gray-900">
              Search Results
            </h1>
          </div>
          
          {query && (
            <p className="text-lg text-gray-600">
              Showing results for: <span className="font-semibold text-orange-600">&ldquo;{query}&rdquo;</span>
            </p>
          )}
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <LoadingSpinner />
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="text-red-600 mb-4">
                <Search className="h-12 w-12 mx-auto mb-4" />
                <p className="text-lg font-medium">{error}</p>
              </div>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500">
                <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium mb-2">
                  {query ? 'No products found' : 'Enter a search term to find products'}
                </p>
                <p className="text-sm">
                  {query 
                    ? `No products match "${query}". Try a different search term.`
                    : 'Use the search bar above to find products.'
                  }
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-600">
                  Found {products.length} product{products.length !== 1 ? 's' : ''}
                </p>
                <button className="flex items-center space-x-2 text-orange-600 hover:text-orange-700">
                  <Filter className="h-4 w-4" />
                  <span>Filter</span>
                </button>
              </div>
              
              <ProductGrid products={products} />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
