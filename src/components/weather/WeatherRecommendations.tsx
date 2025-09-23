'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cloud, CloudRain, Sun, Thermometer, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

interface WeatherRecommendation {
  name: string
  category: string
  price: number
  image: string
}

interface WeatherData {
  weather_state: string
  temperature: number
  condition: string
  quote: string
  recommendations: WeatherRecommendation[]
}

export default function WeatherRecommendations() {
  const [isOpen, setIsOpen] = useState(false)
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load weather recommendations on component mount
    fetchWeatherRecommendations()
  }, [])

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const fetchWeatherRecommendations = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Try to get user's location first
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords
            await fetchByCoords(latitude, longitude)
          },
          async () => {
            // Fallback to IP-based location
            await fetchByIP()
          }
        )
      } else {
        // Fallback to IP-based location
        await fetchByIP()
      }
    } catch (err) {
      console.error('Error fetching weather recommendations:', err)
      setError('Failed to load weather recommendations')
    } finally {
      setLoading(false)
    }
  }

  const fetchByCoords = async (lat: number, lon: number) => {
    const response = await fetch(`/api/weather-recommendations?city=Delhi`)
    if (!response.ok) throw new Error('Failed to fetch weather data')
    const data = await response.json()
    setWeatherData(data)
  }

  const fetchByIP = async () => {
    const response = await fetch('/api/weather-recommendations?city=Delhi')
    if (!response.ok) throw new Error('Failed to fetch weather data')
    const data = await response.json()
    setWeatherData(data)
  }

  const getWeatherIcon = (state: string) => {
    switch (state) {
      case 'cold':
        return <Cloud className="h-5 w-5" />
      case 'hot':
        return <Sun className="h-5 w-5" />
      case 'rainy':
        return <CloudRain className="h-5 w-5" />
      default:
        return <Thermometer className="h-5 w-5" />
    }
  }

  const getWeatherColor = (state: string) => {
    switch (state) {
      case 'cold':
        return 'text-blue-500'
      case 'hot':
        return 'text-orange-500'
      case 'rainy':
        return 'text-gray-500'
      default:
        return 'text-gray-500'
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-md text-white hover:text-orange-200 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white flex items-center space-x-2"
        aria-label="Weather Recommendations"
      >
        {weatherData ? (
          <div className="flex items-center space-x-1">
            <span className={getWeatherColor(weatherData.weather_state)}>
              {getWeatherIcon(weatherData.weather_state)}
            </span>
            <span className="text-sm font-medium">
              {Math.round(weatherData.temperature)}°C
            </span>
          </div>
        ) : (
          <div className="flex items-center space-x-1">
            <Thermometer className="h-5 w-5" />
            <span className="text-sm">Weather</span>
          </div>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50"
          >
            <div className="p-4">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                </div>
              ) : error ? (
                <div className="text-center py-4">
                  <p className="text-red-600 text-sm">{error}</p>
                  <button
                    onClick={fetchWeatherRecommendations}
                    className="mt-2 text-orange-600 hover:text-orange-700 text-sm font-medium"
                  >
                    Try Again
                  </button>
                </div>
              ) : weatherData ? (
                <div>
                  {/* Weather Quote */}
                  <div className="text-center mb-4">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className={getWeatherColor(weatherData.weather_state)}>
                        {getWeatherIcon(weatherData.weather_state)}
                      </span>
                      <span className="text-lg font-semibold text-gray-900">
                        {Math.round(weatherData.temperature)}°C
                      </span>
                    </div>
                    <p className="text-gray-700 italic text-sm">
                      "{weatherData.quote}"
                    </p>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">
                      Recommended for you:
                    </h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {weatherData.recommendations.map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {item.category} • ₹{item.price}
                            </p>
                          </div>
                          <Link
                            href={`/search?q=${encodeURIComponent(item.name)}`}
                            className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 text-xs font-medium"
                          >
                            <ShoppingBag className="h-3 w-3" />
                            <span>Shop</span>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Refresh Button */}
                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <button
                      onClick={fetchWeatherRecommendations}
                      className="w-full text-center text-orange-600 hover:text-orange-700 text-sm font-medium"
                    >
                      Refresh Recommendations
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-600 text-sm">No weather data available</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
