import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Product } from '@/types'
import productsData from '../../../../data/products-demo.json'

export async function GET() {
  try {
    console.log('API: Attempting to fetch products from database...')
    
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' }
    })
    
    console.log(`API: Found ${products.length} products from database`)
    
    if (products.length === 0) {
      console.log('API: No products in database, returning JSON data')
      return NextResponse.json(productsData)
    }
    
    const formattedProducts: Product[] = products.map(product => {
      try {
        return {
          ...product,
          price: product.price ?? undefined,
          description: product.description ?? undefined,
          skinTones: JSON.parse(product.skinTones),
          heights: JSON.parse(product.heights),
          weatherTags: JSON.parse(product.weatherTags)
        }
      } catch (parseError) {
        console.error('Error parsing product data:', parseError, product)
        return {
          ...product,
          price: product.price ?? undefined,
          description: product.description ?? undefined,
          skinTones: [],
          heights: [],
          weatherTags: []
        }
      }
    })
    
    console.log('API: Successfully formatted products from database')
    return NextResponse.json(formattedProducts)
  } catch (error) {
    console.warn('API: Database error, falling back to JSON data:', error)
    
    // Fallback to JSON data
    try {
      const jsonProducts: Product[] = productsData.map(product => ({
        ...product,
        createdAt: new Date(),
        updatedAt: new Date()
      }))
      
      console.log(`API: Returning ${jsonProducts.length} products from JSON fallback`)
      return NextResponse.json(jsonProducts)
    } catch (jsonError) {
      console.error('API: JSON fallback also failed:', jsonError)
      return NextResponse.json(
        { error: 'Failed to fetch products from both database and JSON' },
        { status: 500 }
      )
    }
  }
}
