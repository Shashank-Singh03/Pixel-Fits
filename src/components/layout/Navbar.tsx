'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, Search, ShoppingCart, Heart, User, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import WeatherRecommendations from '../weather/WeatherRecommendations'
import styles from './Navbar.module.css'

interface NavbarProps {
  onMenuToggle: () => void
}

export default function Navbar({ onMenuToggle }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      // Try to get hero element height, fallback to viewport height
      const heroElement = document.querySelector('section[class*="h-screen"]') || 
                         document.querySelector('.hero') ||
                         document.querySelector('main > section:first-child')
      
      const heroHeight = heroElement ? (heroElement as HTMLElement).offsetHeight : window.innerHeight
      const scrolled = window.scrollY > heroHeight - 80
      setIsScrolled(scrolled)
    }

    // Initial check
    handleScroll()
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleSearchClick = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}
    >
      <div className="max-w-7xl mx-auto px-0">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Menu button and Logo */}
          <div className="flex items-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onMenuToggle}
                  className="p-2 rounded-md text-white hover:text-gray-200 hover:bg-white hover:bg-opacity-20 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-all duration-200"
                  aria-label="Toggle menu"
                >
                  <Menu className="h-6 w-6" />
                </motion.button>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-2xl font-bold text-white cursor-pointer hover:text-gray-200 transition-colors duration-200"
                  onClick={() => window.location.href = '/'}
                >
                  Pixel Fits
                </motion.div>
          </div>

          {/* Center - Search */}
          <div className="flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
                  <input
                    type="text"
                    placeholder="Search for products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSearchSubmit(e)
                      }
                    }}
                    className={`${styles.searchInput} block w-full pl-10 pr-12 py-2 rounded-md leading-5 sm:text-sm`}
                    aria-label="Search products"
                  />
                  <button
                    type="button"
                    onClick={handleSearchClick}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-600 hover:text-gray-800 focus:outline-none transition-colors duration-200"
                    aria-label="Search"
                  >
                    <Search className="h-5 w-5" />
                  </button>
            </form>
          </div>

              {/* Right side - Icons */}
              <div className="flex items-center space-x-4">
                {/* Weather Recommendations */}
                <WeatherRecommendations />
                
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/style-analyzer"
                  className="p-2 rounded-md text-white hover:text-gray-200 hover:bg-white hover:bg-opacity-20 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-all duration-200"
                  aria-label="AI Style Analyzer"
                >
                  <Sparkles className="h-6 w-6" />
                </motion.a>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/favorites"
                    className="p-2 rounded-md text-white hover:text-gray-200 hover:bg-white hover:bg-opacity-20 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white block transition-all duration-200"
                    aria-label="Wishlist"
                  >
                    <Heart className="h-6 w-6" />
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/cart"
                    className="p-2 rounded-md text-white hover:text-gray-200 hover:bg-white hover:bg-opacity-20 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white block transition-all duration-200"
                    aria-label="Shopping cart"
                  >
                    <ShoppingCart className="h-6 w-6" />
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/profile"
                    className="p-2 rounded-md text-white hover:text-gray-200 hover:bg-white hover:bg-opacity-20 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white block transition-all duration-200"
                    aria-label="Profile"
                  >
                    <User className="h-6 w-6" />
                  </Link>
                </motion.div>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
