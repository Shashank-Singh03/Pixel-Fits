import { WeatherData } from '@/types'

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY

export async function getWeatherData(city: string = 'Mumbai'): Promise<WeatherData | null> {
  if (!OPENWEATHER_API_KEY) {
    // Return mock data if no API key is provided
    return {
      temperature: 28,
      condition: 'Clear',
      description: 'Sunny with clear skies'
    }
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}&units=metric`
    )
    
    if (!response.ok) {
      throw new Error('Weather API request failed')
    }
    
    const data = await response.json()
    
    return {
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description
    }
  } catch (error) {
    console.error('Error fetching weather data:', error)
    // Return mock data as fallback
    return {
      temperature: 25,
      condition: 'Clear',
      description: 'Sunny with clear skies'
    }
  }
}

export function getWeatherCategory(temperature: number): string {
  if (temperature < 15) return 'Cold'
  if (temperature < 25) return 'Mild'
  return 'Hot'
}

export function getWeatherIcon(condition: string): string {
  const iconMap: { [key: string]: string } = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Snow': '❄️',
    'Thunderstorm': '⛈️',
    'Drizzle': '🌦️',
    'Mist': '🌫️',
    'Fog': '🌫️',
    'Haze': '🌫️'
  }
  
  return iconMap[condition] || '🌤️'
}
