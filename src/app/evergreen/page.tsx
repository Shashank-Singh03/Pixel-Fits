'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import ProductGrid from '@/components/products/ProductGrid'
import FilterButton from '@/components/filters/FilterButton'
import FilterPanel from '@/components/filters/FilterPanel'
import { Product, FilterOptions } from '@/types'
import { getRecommendedProducts } from '@/lib/recommendations'
import { getProducts } from '@/lib/products'

export default function EvergreenPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [filters, setFilters] = useState<FilterOptions>({ evergreen: true })
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const allProducts = await getProducts()
        // Filter for evergreen products only
        const evergreenProducts = allProducts.filter(product => product.evergreen === true)
        console.log('Loaded evergreen products:', evergreenProducts.length)
        setProducts(evergreenProducts)
        setFilteredProducts(evergreenProducts)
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
    // Ensure evergreen stays true
    setFilters({ ...newFilters, evergreen: true })
  }

  const getActiveFiltersCount = () => {
    return Object.values(filters).filter(value => value !== undefined && value !== '').length - 1 // Subtract 1 for evergreen
  }

  return (
    <Layout>
      <div className="py-8 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Evergreen Collection</h1>
              <p className="text-gray-600 mt-2">Timeless pieces that never go out of style</p>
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
