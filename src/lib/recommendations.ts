import { Product, FilterOptions } from '@/types'

export function calculateRecommendationScore(
  product: Product,
  filters: FilterOptions
): number {
  let score = 0

  // +3 if skinTone matches
  if (filters.skinTone && product.skinTones.includes(filters.skinTone)) {
    score += 3
  }

  // +2 if height matches
  if (filters.height && product.heights.includes(filters.height)) {
    score += 2
  }

  // +3 if weather matches
  if (filters.weather && product.weatherTags.includes(filters.weather)) {
    score += 3
  }

  // +1 if evergreen
  if (product.evergreen) {
    score += 1
  }

  // +1 if category matches
  if (filters.category && product.category === filters.category) {
    score += 1
  }

  return score
}

export function getRecommendedProducts(
  products: Product[],
  filters: FilterOptions
): Product[] {
  return products
    .map(product => ({
      product,
      score: calculateRecommendationScore(product, filters)
    }))
    .sort((a, b) => b.score - a.score)
    .map(item => item.product)
}

export function getWeatherCategory(temperature: number): string {
  if (temperature < 15) return 'Cold'
  if (temperature < 25) return 'Mild'
  return 'Hot'
}
