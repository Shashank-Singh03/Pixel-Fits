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
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    if (slides.length === 0) return
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % slides.length
        setVideoLoaded(false) // Reset video loaded state on slide change
        return next
      })
    }, 10000)

    return () => {
      clearInterval(timer)
    }
  }, [])

  // Auto-set video as loaded after 3 seconds as fallback
  useEffect(() => {
    if (!videoLoaded) {
      const fallbackTimer = setTimeout(() => {
        setVideoLoaded(true)
      }, 3000)

      return () => clearTimeout(fallbackTimer)
    }
  }, [videoLoaded, currentSlide])

  const handleVideoLoad = () => {
    setVideoLoaded(true)
  }

  const handleVideoError = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    setVideoLoaded(false)
  }

  if (slides.length === 0) {
    return <div className="absolute inset-0 z-0 bg-gray-900" />
  }

  return (
    <div className="absolute inset-0 z-0 bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="relative w-full h-full"
        >
          <div className="relative w-full h-full">
            <video
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              controls={false}
              onLoadedData={handleVideoLoad}
              onError={handleVideoError}
              onCanPlay={() => setVideoLoaded(true)}
              onPlay={() => setVideoLoaded(true)}
              onLoadStart={() => setVideoLoaded(false)}
              onLoadedMetadata={() => setVideoLoaded(true)}
              onCanPlayThrough={() => setVideoLoaded(true)}
              style={{ 
                width: '100%', 
                height: '100%',
                backgroundColor: '#000',
                display: 'block',
                objectFit: 'cover'
              }}
              src={slides[currentSlide]?.src || ''}
              preload="auto"
            >
              <source src={slides[currentSlide]?.src || ''} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Video error fallback - only show if video actually fails to load */}
            {!videoLoaded && (
              <div className="absolute inset-0 bg-gray-900 flex items-center justify-center z-10">
                <div className="text-white text-center">
                  <div className="text-2xl mb-4">🎬</div>
                  <div className="text-lg">Loading video...</div>
                </div>
              </div>
            )}
            
            {/* Subtle overlay for text readability */}
            <div className="absolute inset-0 bg-black bg-opacity-20" />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
