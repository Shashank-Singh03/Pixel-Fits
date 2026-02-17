/* ===== Types for PixelFit V1 Commerce ===== */

export interface Product {
  id: number
  name: string
  category: string
  price: number
  imageUrl: string
  description?: string
  tags: string[]
  cityAvailability: string[]
  skinTones: string[]
  heights: string[]
  evergreen: boolean
}

export type OrderStatus = 'pending' | 'contacted' | 'fulfilled' | 'cancelled'

export interface Order {
  id: string
  productId: number
  productName: string
  customerName: string
  phone: string
  address: string
  city: string
  budget: string
  status: OrderStatus
  createdAt: string
}

export interface OrderRequest {
  productId: number
  customerName: string
  phone: string
  address: string
  city: string
  budget: string
  userId?: string
}

export interface StyleProfile {
  profileId: string
  skinTone: string
  bodyType: string
  height: string
  gender: string
  city: string
  suggestions: string[]
}

export interface StyleAnalysisInput {
  skinTone: string
  bodyType: string
  height: string
  gender: string
  city: string
}

export type SkinTone = 'Fair' | 'Wheatish' | 'Brown' | 'Dark'
export type Height = 'Short' | 'Medium' | 'Tall'
export type BodyType = 'Slim' | 'Average' | 'Heavyset'
export type Gender = 'Men' | 'Women' | 'Kids'
