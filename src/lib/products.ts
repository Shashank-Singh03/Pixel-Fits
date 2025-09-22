import { Product } from '@/types'
import productsData from '../../data/products-demo.json'

export async function getProductsFromDatabase(): Promise<Product[]> {
  try {
    const response = await fetch('/api/products')
    if (!response.ok) {
      console.warn(`API error: ${response.status}, falling back to JSON data`)
      return []
    }
    const data = await response.json()
    return Array.isArray(data) ? data : []
  } catch (error) {
    console.warn('Error fetching from database, falling back to JSON data:', error)
    return []
  }
}

export function getProductsFromJSON(): Product[] {
  try {
    return productsData.map(product => ({
      ...product,
      createdAt: new Date(),
      updatedAt: new Date()
    }))
  } catch (error) {
    console.error('Error loading products from JSON:', error)
    return []
  }
}

export async function getProducts(): Promise<Product[]> {
  // Try database first
  const dbProducts = await getProductsFromDatabase()
  if (dbProducts.length > 0) {
    return dbProducts
  }
  
  // Fallback to JSON
  console.log('Falling back to JSON data')
  return getProductsFromJSON()
}
