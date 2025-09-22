'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Thermometer, Cloud, Sun, CloudRain } from 'lucide-react'
import { getWeatherSuggestions, getStateFromLocation } from '@/lib/weather-india'

interface WeatherData {
  location: string
  temperature: number
  description: string
  state: string
  suggestions: string[]
  traditionalOutfits: string[]
  modernOutfits: string[]
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Mock weather data for demonstration
        const mockWeather = {
          location: 'Mumbai',
          temperature: 32,
          description: 'Partly Cloudy',
          state: 'Maharashtra'
        }

        const weatherSuggestions = getWeatherSuggestions(mockWeather.state, mockWeather.temperature)
        
        setWeather({
          ...mockWeather,
          suggestions: weatherSuggestions.suggestions,
          traditionalOutfits: weatherSuggestions.traditionalOutfits,
          modernOutfits: weatherSuggestions.modernOutfits
        })
      } catch (err) {
        setError('Unable to fetch weather data')
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [])

  const getWeatherIcon = (description: string) => {
    if (description.toLowerCase().includes('rain')) return <CloudRain className="h-6 w-6" />
    if (description.toLowerCase().includes('cloud')) return <Cloud className="h-6 w-6" />
    return <Sun className="h-6 w-6" />
  }

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-lg p-6 mb-8"
      >
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </motion.div>
    )
  }

  if (error || !weather) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8"
      >
        <p className="text-red-600">Unable to load weather information</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-lg p-6 mb-8"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <MapPin className="h-5 w-5 text-blue-600" />
          <span className="text-lg font-semibold text-gray-900">{weather.location}, {weather.state}</span>
        </div>
        <div className="flex items-center space-x-2">
          {getWeatherIcon(weather.description)}
          <span className="text-sm text-gray-600">{weather.description}</span>
        </div>
      </div>

      <div className="flex items-center space-x-4 mb-6">
        <div className="flex items-center space-x-2">
          <Thermometer className="h-6 w-6 text-orange-500" />
          <span className="text-3xl font-bold text-gray-900">{weather.temperature}°C</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* General Suggestions */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Weather-Appropriate Wear</h4>
          <ul className="space-y-2">
            {weather.suggestions.map((suggestion, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-2"
              >
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-sm text-gray-700">{suggestion}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Traditional Outfits */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Traditional Indian Wear</h4>
          <ul className="space-y-2">
            {weather.traditionalOutfits.map((outfit, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-2"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-sm text-gray-700">{outfit}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Modern Outfits */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Modern Fusion Wear</h4>
          <ul className="space-y-2">
            {weather.modernOutfits.map((outfit, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-2"
              >
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-sm text-gray-700">{outfit}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}