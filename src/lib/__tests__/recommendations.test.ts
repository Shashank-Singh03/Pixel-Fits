import { calculateRecommendationScore, getRecommendedProducts, getWeatherCategory } from '../recommendations'
import { Product, FilterOptions } from '@/types'

describe('Recommendation Algorithm', () => {
  const mockProduct: Product = {
    id: 1,
    title: 'Test Product',
    category: 'Men',
    evergreen: true,
    skinTones: ['Fair', 'Wheatish'],
    heights: ['Medium', 'Tall'],
    weatherTags: ['Mild', 'Cold'],
    imageUrl: 'test.jpg',
    price: 1000,
    description: 'Test product',
    createdAt: new Date(),
    updatedAt: new Date()
  }

  describe('calculateRecommendationScore', () => {
    it('should calculate correct score for perfect match', () => {
      const filters: FilterOptions = {
        skinTone: 'Fair',
        height: 'Medium',
        weather: 'Mild',
        category: 'Men',
        evergreen: true
      }

      const score = calculateRecommendationScore(mockProduct, filters)
      expect(score).toBe(10) // 3 + 2 + 3 + 1 + 1
    })

    it('should calculate correct score for partial match', () => {
      const filters: FilterOptions = {
        skinTone: 'Fair',
        height: 'Short', // Not matching
        weather: 'Mild',
        category: 'Women', // Not matching
        evergreen: true
      }

      const score = calculateRecommendationScore(mockProduct, filters)
      expect(score).toBe(7) // 3 + 0 + 3 + 1 + 0 (evergreen bonus from product, not filter)
    })

    it('should calculate correct score for no matches', () => {
      const filters: FilterOptions = {
        skinTone: 'Dark',
        height: 'Short',
        weather: 'Hot',
        category: 'Women',
        evergreen: false
      }

      const score = calculateRecommendationScore(mockProduct, filters)
      expect(score).toBe(1) // Only evergreen bonus
    })

    it('should handle empty filters', () => {
      const filters: FilterOptions = {}
      const score = calculateRecommendationScore(mockProduct, filters)
      expect(score).toBe(1) // Only evergreen bonus
    })
  })

  describe('getRecommendedProducts', () => {
    const products: Product[] = [
      {
        ...mockProduct,
        id: 1,
        title: 'Product 1',
        evergreen: true,
        skinTones: ['Fair'],
        heights: ['Medium'],
        weatherTags: ['Mild']
      },
      {
        ...mockProduct,
        id: 2,
        title: 'Product 2',
        evergreen: false,
        skinTones: ['Dark'],
        heights: ['Short'],
        weatherTags: ['Hot']
      },
      {
        ...mockProduct,
        id: 3,
        title: 'Product 3',
        evergreen: true,
        skinTones: ['Fair', 'Wheatish'],
        heights: ['Medium', 'Tall'],
        weatherTags: ['Mild', 'Cold']
      }
    ]

    it('should sort products by recommendation score', () => {
      const filters: FilterOptions = {
        skinTone: 'Fair',
        height: 'Medium',
        weather: 'Mild'
      }

      const recommended = getRecommendedProducts(products, filters)
      // Product 1: skinTone: Fair ✓, height: Medium ✓, weather: Mild ✓, evergreen: true = 3+2+3+1 = 9
      // Product 3: skinTone: Fair ✓, height: Medium ✓, weather: Mild ✓, evergreen: true = 3+2+3+1 = 9
      // Product 2: skinTone: Dark ✗, height: Short ✗, weather: Hot ✗, evergreen: false = 0+0+0+0 = 0
      expect(recommended[0].id).toBe(1) // Highest score (tie with product 3, but comes first due to array order)
      expect(recommended[1].id).toBe(3) // Same score as product 1
      expect(recommended[2].id).toBe(2) // Lowest score
    })

    it('should return all products when no filters applied', () => {
      const filters: FilterOptions = {}
      const recommended = getRecommendedProducts(products, filters)
      expect(recommended).toHaveLength(3)
    })
  })

  describe('getWeatherCategory', () => {
    it('should return Hot for high temperatures', () => {
      expect(getWeatherCategory(30)).toBe('Hot')
      expect(getWeatherCategory(35)).toBe('Hot')
    })

    it('should return Mild for medium temperatures', () => {
      expect(getWeatherCategory(20)).toBe('Mild')
      expect(getWeatherCategory(24)).toBe('Mild')
    })

    it('should return Cold for low temperatures', () => {
      expect(getWeatherCategory(10)).toBe('Cold')
      expect(getWeatherCategory(5)).toBe('Cold')
    })
  })
})
