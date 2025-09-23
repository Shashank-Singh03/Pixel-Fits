import { render, screen, waitFor } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import SearchPage from '../../app/search/page'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useSearchParams: jest.fn(),
}))

// Mock ProductGrid
jest.mock('../products/ProductGrid', () => {
  return function MockProductGrid({ products }: { products: Array<{ title: string; [key: string]: any }> }) {
    return (
      <div data-testid="product-grid">
        {products.map((product, index) => (
          <div key={index} data-testid="product-card">
            {product.title}
          </div>
        ))}
      </div>
    )
  }
})

// Mock LoadingSpinner
jest.mock('../ui/LoadingSpinner', () => {
  return function MockLoadingSpinner() {
    return <div data-testid="loading-spinner">Loading...</div>
  }
})

// Mock fetch
global.fetch = jest.fn()

const mockUseSearchParams = jest.fn()

describe('Search', () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({
      push: jest.fn(),
    })
    mockUseSearchParams.mockClear()
    ;(global.fetch as jest.Mock).mockClear()
  })

  it('should render search page with query', () => {
    mockUseSearchParams.mockReturnValue(new URLSearchParams('q=jeans'))
    
    render(<SearchPage />)
    
    expect(screen.getByText('Search Results')).toBeInTheDocument()
    expect(screen.getByText('Showing results for: "jeans"')).toBeInTheDocument()
  })

  it('should show loading state while fetching', async () => {
    mockUseSearchParams.mockReturnValue(new URLSearchParams('q=jeans'))
    ;(global.fetch as jest.Mock).mockImplementation(() => 
      new Promise(resolve => setTimeout(() => resolve({
        ok: true,
        json: () => Promise.resolve([])
      }), 100))
    )
    
    render(<SearchPage />)
    
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
  })

  it('should display products when search returns results', async () => {
    const mockProducts = [
      { id: 1, title: 'Blue Jeans', category: 'Men', price: 50 },
      { id: 2, title: 'Denim Jacket', category: 'Men', price: 80 }
    ]
    
    mockUseSearchParams.mockReturnValue(new URLSearchParams('q=jeans'))
    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockProducts)
    })
    
    render(<SearchPage />)
    
    await waitFor(() => {
      expect(screen.getByTestId('product-grid')).toBeInTheDocument()
      expect(screen.getByText('Blue Jeans')).toBeInTheDocument()
      expect(screen.getByText('Denim Jacket')).toBeInTheDocument()
    })
  })

  it('should show no results message when search returns empty', async () => {
    mockUseSearchParams.mockReturnValue(new URLSearchParams('q=nonexistent'))
    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([])
    })
    
    render(<SearchPage />)
    
    await waitFor(() => {
      expect(screen.getByText('No products found')).toBeInTheDocument()
      expect(screen.getByText('No products match "nonexistent". Try a different search term.')).toBeInTheDocument()
    })
  })

  it('should show error message when search fails', async () => {
    mockUseSearchParams.mockReturnValue(new URLSearchParams('q=jeans'))
    ;(global.fetch as jest.Mock).mockRejectedValue(new Error('Search failed'))
    
    render(<SearchPage />)
    
    await waitFor(() => {
      expect(screen.getByText('Failed to search products. Please try again.')).toBeInTheDocument()
    })
  })

  it('should show prompt when no query provided', () => {
    mockUseSearchParams.mockReturnValue(new URLSearchParams(''))
    
    render(<SearchPage />)
    
    expect(screen.getByText('Enter a search term to find products')).toBeInTheDocument()
    expect(screen.getByText('Use the search bar above to find products.')).toBeInTheDocument()
  })
})
