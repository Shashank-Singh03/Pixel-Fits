'use client'

import { motion } from 'framer-motion'
import HeroSlideshow from './HeroSlideshow'

export default function HeroSection() {
  return (
    <section id="hero" className="hero relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Fullscreen Video Background */}
      <HeroSlideshow />

      {/* Centered Text Content */}
      <div className="relative z-20 text-center text-white px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-center justify-center min-h-screen"
        >
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-white tracking-wider leading-none mb-4"
            style={{ 
              fontFamily: 'var(--font-playfair), Georgia, serif',
              letterSpacing: '0.05em',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
            }}
          >
            Pixel Fits × India
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            className="text-lg sm:text-xl md:text-2xl text-white font-light tracking-wide"
            style={{ 
              fontFamily: 'Georgia, serif',
              letterSpacing: '0.02em',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
            }}
          >
            specially made for the brown
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
