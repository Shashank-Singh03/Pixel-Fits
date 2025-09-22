'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import HeroSlideshow from './HeroSlideshow'

export default function HeroSection() {
  const router = useRouter()

  const handleAIRecommendations = () => {
    // For now, navigate to style analyzer since we don't have chat bubble context
    router.push('/style-analyzer')
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Slideshow Background */}
      <HeroSlideshow />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center space-x-2 bg-indigo-600 bg-opacity-90 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
          >
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium">AI-Powered Fashion</span>
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
        >
          Pixel Fits – Celebrating Indian Heritage Through AI-Powered Style
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto"
        >
          Discover the perfect blend of traditional Indian heritage and modern fashion with our AI-powered recommendations. 
          Get personalized suggestions based on weather, skin tone, and your unique style preferences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/evergreen"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 transition-colors shadow-lg inline-block"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAIRecommendations}
            className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            Get AI Recommendations
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-400">20+</div>
            <div className="text-sm text-gray-300">Categories</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-400">AI</div>
            <div className="text-sm text-gray-300">Powered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-400">100%</div>
            <div className="text-sm text-gray-300">Personalized</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-3 bg-white rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
