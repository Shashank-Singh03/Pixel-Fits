'use client'

import { motion } from 'framer-motion'
import { Filter, X } from 'lucide-react'

interface FilterButtonProps {
  isOpen: boolean
  onToggle: () => void
  activeFiltersCount: number
}

export default function FilterButton({ isOpen, onToggle, activeFiltersCount }: FilterButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
        isOpen || activeFiltersCount > 0
          ? 'bg-indigo-600 text-white'
          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
      }`}
    >
      {isOpen ? (
        <X className="h-5 w-5" />
      ) : (
        <Filter className="h-5 w-5" />
      )}
      <span>Filters</span>
      {activeFiltersCount > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-white text-indigo-600 text-xs px-2 py-1 rounded-full font-semibold"
        >
          {activeFiltersCount}
        </motion.span>
      )}
    </motion.button>
  )
}
