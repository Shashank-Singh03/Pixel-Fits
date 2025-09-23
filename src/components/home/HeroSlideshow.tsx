'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface SlideData {
  id: number
  type: "video"
  src: string
  title: string
}

const slides: SlideData[] = [
  {
    id: 1,
    type: "video",
    src: "/videos/slide1.mp4",
    title: "Men's Fashion"
  },
  {
    id: 2,
    type: "video",
    src: "/videos/slide2.mp4",
    title: "Women's Fashion"
  },
  {
    id: 3,
    type: "video",
    src: "/videos/slide3.mp4",
    title: "Kids' Fashion"
  }
]

export default function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (slides.length === 0) return
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % slides.length
        return next
      })
    }, 6000)

    return () => {
      clearInterval(timer)
    }
  }, [])

  if (slides.length === 0) {
    return null
  }

  return (
    <div className="absolute inset-0 z-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="relative w-full h-full"
        >
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            style={{ 
              width: '100%', 
              height: '100%',
              display: 'block',
              objectFit: 'cover'
            }}
            src={slides[currentSlide]?.src || ''}
            preload="auto"
          >
            <source src={slides[currentSlide]?.src || ''} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
