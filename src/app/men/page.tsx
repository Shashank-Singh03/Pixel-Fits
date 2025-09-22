'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import ProductGrid from '@/components/products/ProductGrid'
import FilterButton from '@/components/filters/FilterButton'
import FilterPanel from '@/components/filters/FilterPanel'
import { Product, FilterOptions } from '@/types'
import { getRecommendedProducts } from '@/lib/recommendations'
import { getProducts } from '@/lib/products'

export default function MenPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [filters, setFilters] = useState<FilterOptions>({ category: 'Men' })
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const allProducts = await getProducts()
        // Filter for Men's products only
        const mensProducts = allProducts.filter(product => product.category === 'Men')
        console.log('Loaded men\'s products:', mensProducts.length)
        setProducts(mensProducts)
        setFilteredProducts(mensProducts)
      } catch (error) {
        console.error('Error fetching products:', error)
        setProducts([])
        setFilteredProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  useEffect(() => {
    if (products.length > 0) {
      const recommended = getRecommendedProducts(products, filters)
      setFilteredProducts(recommended)
    }
  }, [products, filters])

  const handleFiltersChange = (newFilters: FilterOptions) => {
    // Ensure category stays as 'Men'
    setFilters({ ...newFilters, category: 'Men' })
  }

  const getActiveFiltersCount = () => {
    return Object.values(filters).filter(value => value !== undefined && value !== '').length - 1 // Subtract 1 for category
  }

  return (
    <Layout>
      <div className="py-8 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Men's Collection</h1>
              <p className="text-gray-600 mt-2">Discover our curated collection of men's fashion</p>
            </div>
            <FilterButton
              isOpen={isFilterOpen}
              onToggle={() => setIsFilterOpen(!isFilterOpen)}
              activeFiltersCount={getActiveFiltersCount()}
            />
          </div>
          
          <ProductGrid 
            products={filteredProducts} 
            title=""
            isLoading={loading}
          />
        </div>
      </div>

      <FilterPanel
        filters={filters}
        onFiltersChange={handleFiltersChange}
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
    </Layout>
  )
}
