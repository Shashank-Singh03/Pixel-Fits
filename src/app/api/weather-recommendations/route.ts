import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get('city') || 'Delhi'
  
  try {
    // Try to get real weather data first
    const OPENWEATHER_API_KEY = "8a889dd61f8529981a8fbad0964beb60"
    const weatherUrl = `http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}&units=metric`
    
    try {
      const weatherResponse = await fetch(weatherUrl)
      if (weatherResponse.ok) {
        const weatherData = await weatherResponse.json()
        const temp = weatherData.main.temp
        const condition = weatherData.weather[0].main.toLowerCase()
        
        // Determine weather state based on real data
        let weather_state, quote, recommendations
        
        if (temp < 15 || condition.includes('snow') || condition.includes('cold')) {
          weather_state = 'cold'
          quote = 'tapman thanda hai'
          recommendations = [
            { name: 'Woolen Sweater', category: 'Men', price: 2500, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300' },
            { name: 'Winter Jacket', category: 'Women', price: 3500, image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300' },
            { name: 'Cashmere Shawl', category: 'Women', price: 4500, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300' },
            { name: 'Thermal Innerwear', category: 'Men', price: 1200, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300' },
            { name: 'Woolen Scarf', category: 'Unisex', price: 800, image: 'https://images.unsplash.com/photo-1601925260369-0a2a2b0b5a0b?w=300' }
          ]
        } else if (temp > 30 || condition.includes('clear') || condition.includes('sun')) {
          weather_state = 'hot'
          quote = 'tapman garm hai'
          recommendations = [
            { name: 'Cotton Kurta', category: 'Men', price: 1800, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300' },
            { name: 'Linen Shirt', category: 'Men', price: 2200, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300' },
            { name: 'Cotton Saree', category: 'Women', price: 3200, image: 'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=300' },
            { name: 'Summer Shorts', category: 'Men', price: 1500, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300' },
            { name: 'Light Chiffon Top', category: 'Women', price: 1200, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300' }
          ]
        } else {
          weather_state = 'rainy'
          quote = 'dekho baarish ho rhi hai'
          recommendations = [
            { name: 'Raincoat', category: 'Unisex', price: 2800, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300' },
            { name: 'Waterproof Jacket', category: 'Men', price: 4200, image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300' },
            { name: 'Rubber Boots', category: 'Unisex', price: 1800, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300' },
            { name: 'Quick-Dry Trousers', category: 'Men', price: 2500, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300' },
            { name: 'Waterproof Bag', category: 'Unisex', price: 1200, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300' }
          ]
        }
        
        const realWeatherData = {
          weather_state,
          temperature: Math.round(temp),
          condition: weatherData.weather[0].main,
          quote,
          recommendations
        }
        
        console.log(`Real weather data for ${city}: ${temp}°C, ${condition}`)
        return NextResponse.json(realWeatherData)
      }
    } catch (weatherError) {
      console.warn('Failed to fetch real weather data, using fallback:', weatherError)
    }
    
    // Fallback to mock data if real weather API fails
    const mockWeatherData = {
      weather_state: 'hot',
      temperature: 32,
      condition: 'clear',
      quote: 'tapman garm hai',
      recommendations: [
        {
          name: 'Cotton Kurta',
          category: 'Men',
          price: 1800,
          image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300'
        },
        {
          name: 'Linen Shirt',
          category: 'Men',
          price: 2200,
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300'
        },
        {
          name: 'Cotton Saree',
          category: 'Women',
          price: 3200,
          image: 'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=300'
        },
        {
          name: 'Summer Shorts',
          category: 'Men',
          price: 1500,
          image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300'
        },
        {
          name: 'Light Chiffon Top',
          category: 'Women',
          price: 1200,
          image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300'
        }
      ]
    }

    return NextResponse.json(mockWeatherData)
  } catch (error) {
    console.error('Error fetching weather recommendations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch weather recommendations' },
      { status: 500 }
    )
  }
}
