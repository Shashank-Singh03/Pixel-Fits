'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import HeroSection from '@/components/home/HeroSection'
import EvergreenSection from '@/components/home/EvergreenSection'
import ProductGrid from '@/components/products/ProductGrid'
import FilterButton from '@/components/filters/FilterButton'
import FilterPanel from '@/components/filters/FilterPanel'
import WeatherWidget from '@/components/weather/WeatherWidget'
import { Product, FilterOptions } from '@/types'
import { getRecommendedProducts } from '@/lib/recommendations'
import { getProducts } from '@/lib/products'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [filters, setFilters] = useState<FilterOptions>({})
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsData = await getProducts()
        console.log('Loaded products:', productsData.length)
        setProducts(productsData)
        setFilteredProducts(productsData)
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
    setFilters(newFilters)
  }

  const getActiveFiltersCount = () => {
    return Object.values(filters).filter(value => value !== undefined && value !== '').length
  }

  return (
        <Layout>
          <HeroSection />
          {!loading && <EvergreenSection products={products} />}

          {/* Weather Widget */}
          <div className="py-8 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <WeatherWidget />
            </div>
          </div>

          {/* Filter Section */}
          <div className="py-8 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
              <p className="text-gray-600 mt-1">Discover our complete collection</p>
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