export interface Product {
  id: number
  title: string
  category: string
  evergreen: boolean
  skinTones: string[]
  heights: string[]
  weatherTags: string[]
  imageUrl: string
  price?: number
  description?: string
  createdAt: Date
  updatedAt: Date
}

export interface FilterOptions {
  category?: string
  skinTone?: string
  height?: string
  weather?: string
  evergreen?: boolean
}

export interface WeatherData {
  temperature: number
  condition: string
  description: string
}

export type SkinTone = 'Fair' | 'Wheatish' | 'Brown' | 'Dark'
export type Height = 'Short' | 'Medium' | 'Tall'
export type Weather = 'Hot' | 'Mild' | 'Cold'
export type Category = 'Men' | 'Women' | 'Kids'
