'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, X, RotateCcw } from 'lucide-react'
import { FilterOptions, SkinTone, Height, Weather, Category } from '@/types'
import WeatherWidget from '../weather/WeatherWidget'

interface FilterPanelProps {
  filters: FilterOptions
  onFiltersChange: (filters: FilterOptions) => void
  isOpen: boolean
  onClose: () => void
}

export default function FilterPanel({ filters, onFiltersChange, isOpen, onClose }: FilterPanelProps) {
  const [localFilters, setLocalFilters] = useState<FilterOptions>(filters)

  const skinTones: SkinTone[] = ['Fair', 'Wheatish', 'Brown', 'Dark']
  const heights: Height[] = ['Short', 'Medium', 'Tall']
  const weathers: Weather[] = ['Hot', 'Mild', 'Cold']
  const categories: Category[] = ['Men', 'Women', 'Kids']

  const handleFilterChange = (key: keyof FilterOptions, value: string | boolean) => {
    const newFilters = { ...localFilters, [key]: value }
    setLocalFilters(newFilters)
  }

  const applyFilters = () => {
    onFiltersChange(localFilters)
    onClose()
  }

  const resetFilters = () => {
    const resetFilters: FilterOptions = {}
    setLocalFilters(resetFilters)
    onFiltersChange(resetFilters)
  }

  const getActiveFiltersCount = () => {
    return Object.values(localFilters).filter(value => value !== undefined && value !== '').length
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />

          {/* Filter Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Filter className="h-6 w-6 text-indigo-600" />
                  <h2 className="text-xl font-semibold text-gray-900">
                    Filters
                    {getActiveFiltersCount() > 0 && (
                      <span className="ml-2 bg-indigo-600 text-white text-xs px-2 py-1 rounded-full">
                        {getActiveFiltersCount()}
                      </span>
                    )}
                  </h2>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              {/* Weather Widget */}
              <div className="mb-6">
                <WeatherWidget />
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={localFilters.category === category}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                      />
                      <span className="text-gray-700">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Skin Tone Filter */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Skin Tone</h3>
                <div className="space-y-2">
                  {skinTones.map((tone) => (
                    <label key={tone} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="skinTone"
                        value={tone}
                        checked={localFilters.skinTone === tone}
                        onChange={(e) => handleFilterChange('skinTone', e.target.value)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                      />
                      <span className="text-gray-700">{tone}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Height Filter */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Height</h3>
                <div className="space-y-2">
                  {heights.map((height) => (
                    <label key={height} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="height"
                        value={height}
                        checked={localFilters.height === height}
                        onChange={(e) => handleFilterChange('height', e.target.value)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                      />
                      <span className="text-gray-700">{height}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Weather Filter */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Weather</h3>
                <div className="space-y-2">
                  {weathers.map((weather) => (
                    <label key={weather} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="weather"
                        value={weather}
                        checked={localFilters.weather === weather}
                        onChange={(e) => handleFilterChange('weather', e.target.value)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                      />
                      <span className="text-gray-700">{weather}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Evergreen Filter */}
              <div className="mb-8">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={localFilters.evergreen || false}
                    onChange={(e) => handleFilterChange('evergreen', e.target.checked)}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <span className="text-gray-700 font-medium">Show only Evergreen items</span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={resetFilters}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={applyFilters}
                  className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Apply Filters
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
