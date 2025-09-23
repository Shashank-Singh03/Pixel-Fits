import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Product } from '@/types'
import productsData from '../../../../data/products-demo.json'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const searchQuery = searchParams.get('q')
  try {
    console.log('API: Attempting to fetch products from database...')
    
    // Check if Prisma client is properly initialized
    if (!prisma) {
      throw new Error('Prisma client not initialized')
    }
    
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
    
    // Apply search filter if query provided
    let filteredProducts = formattedProducts
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filteredProducts = formattedProducts.filter(product => 
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.description && product.description.toLowerCase().includes(query))
      )
      console.log(`API: Filtered ${filteredProducts.length} products for query: ${searchQuery}`)
    }
    
    return NextResponse.json(filteredProducts)
  } catch (error) {
    console.warn('API: Database error, falling back to JSON data:', error)
    
    // Check if it's a Prisma client initialization error
    if (error instanceof Error && error.message.includes('PrismaClient')) {
      console.warn('API: Prisma client initialization error, using JSON fallback')
    }
    
    // Fallback to JSON data
    try {
      const jsonProducts: Product[] = productsData.map(product => ({
        ...product,
        createdAt: new Date(),
        updatedAt: new Date()
      }))
      
      console.log(`API: Returning ${jsonProducts.length} products from JSON fallback`)
      
      // Apply search filter to JSON data as well
      let filteredJsonProducts = jsonProducts
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        filteredJsonProducts = jsonProducts.filter(product => 
          product.title.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          (product.description && product.description.toLowerCase().includes(query))
        )
        console.log(`API: Filtered ${filteredJsonProducts.length} JSON products for query: ${searchQuery}`)
      }
      
      return NextResponse.json(filteredJsonProducts)
    } catch (jsonError) {
      console.error('API: JSON fallback also failed:', jsonError)
      return NextResponse.json(
        { error: 'Failed to fetch products from both database and JSON' },
        { status: 500 }
      )
    }
  }
}
