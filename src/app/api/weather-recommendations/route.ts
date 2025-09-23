import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get('city') || 'Delhi'
  
  try {
    // Mock weather data for testing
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
