'use client'

import { motion } from 'framer-motion'
import { Star, ArrowRight } from 'lucide-react'
import { Product } from '@/types'
import ProductCard from '../products/ProductCard'

interface EvergreenSectionProps {
  products: Product[]
}

export default function EvergreenSection({ products }: EvergreenSectionProps) {
  const evergreenProducts = Array.isArray(products) ? products.filter(product => product.evergreen) : []

  return (
    <section className="py-16 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-full mb-6"
          >
            <Star className="h-5 w-5 fill-current" />
            <span className="font-semibold">Evergreen Collection</span>
          </motion.div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Timeless Pieces for Every Wardrobe
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our curated collection of evergreen fashion pieces that never go out of style. 
            These versatile items are perfect for any occasion and any season.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
        >
          {evergreenProducts.slice(0, 8).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold text-lg flex items-center space-x-2 mx-auto transition-colors shadow-lg"
          >
            <span>View All Evergreen Items</span>
            <ArrowRight className="h-5 w-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
