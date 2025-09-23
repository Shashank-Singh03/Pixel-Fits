import { render, screen, fireEvent } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import Navbar from '../layout/Navbar'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}))

// Mock next/link
jest.mock('next/link', () => {
  return function MockLink({ children, href, ...props }: any) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }
})

const mockPush = jest.fn()

describe('HeaderButtons', () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    })
    mockPush.mockClear()
  })

  it('should render all header icons', () => {
    const mockOnMenuToggle = jest.fn()
    render(<Navbar onMenuToggle={mockOnMenuToggle} />)
    
    expect(screen.getByLabelText('AI Style Analyzer')).toBeInTheDocument()
    expect(screen.getByLabelText('Wishlist')).toBeInTheDocument()
    expect(screen.getByLabelText('Shopping cart')).toBeInTheDocument()
    expect(screen.getByLabelText('Profile')).toBeInTheDocument()
  })

  it('should navigate to correct pages when header icons are clicked', () => {
    const mockOnMenuToggle = jest.fn()
    render(<Navbar onMenuToggle={mockOnMenuToggle} />)
    
    // Test AI Style Analyzer (Sparkles)
    const aiButton = screen.getByLabelText('AI Style Analyzer')
    expect(aiButton).toHaveAttribute('href', '/style-analyzer')
    
    // Test Wishlist (Heart)
    const wishlistButton = screen.getByLabelText('Wishlist')
    expect(wishlistButton).toHaveAttribute('href', '/favorites')
    
    // Test Cart (ShoppingCart)
    const cartButton = screen.getByLabelText('Shopping cart')
    expect(cartButton).toHaveAttribute('href', '/cart')
    
    // Test Profile (User)
    const profileButton = screen.getByLabelText('Profile')
    expect(profileButton).toHaveAttribute('href', '/profile')
  })

  it('should handle search form submission', () => {
    const mockOnMenuToggle = jest.fn()
    render(<Navbar onMenuToggle={mockOnMenuToggle} />)
    
    const searchInput = screen.getByLabelText('Search products')
    const searchButton = screen.getByLabelText('Search')
    
    // Type in search input
    fireEvent.change(searchInput, { target: { value: 'jeans' } })
    
    // Submit form
    fireEvent.click(searchButton)
    
    expect(mockPush).toHaveBeenCalledWith('/search?q=jeans')
  })

  it('should handle search on Enter key press', () => {
    const mockOnMenuToggle = jest.fn()
    render(<Navbar onMenuToggle={mockOnMenuToggle} />)
    
    const searchInput = screen.getByLabelText('Search products')
    
    // Type in search input and press Enter
    fireEvent.change(searchInput, { target: { value: 'shirt' } })
    fireEvent.keyDown(searchInput, { key: 'Enter', code: 'Enter' })
    
    expect(mockPush).toHaveBeenCalledWith('/search?q=shirt')
  })

  it('should not submit empty search', () => {
    const mockOnMenuToggle = jest.fn()
    render(<Navbar onMenuToggle={mockOnMenuToggle} />)
    
    const searchInput = screen.getByLabelText('Search products')
    const searchButton = screen.getByLabelText('Search')
    
    // Try to submit empty search
    fireEvent.click(searchButton)
    
    expect(mockPush).not.toHaveBeenCalled()
  })
})
