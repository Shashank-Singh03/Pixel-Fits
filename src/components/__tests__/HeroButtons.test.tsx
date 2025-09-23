import { render, screen, fireEvent } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import HeroSection from '../home/HeroSection'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}))

// Mock next/link
jest.mock('next/link', () => {
  return function MockLink({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: any }) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }
})

// Mock HeroSlideshow
jest.mock('../home/HeroSlideshow', () => {
  return function MockHeroSlideshow() {
    return <div data-testid="hero-slideshow">Hero Slideshow</div>
  }
})

const mockPush = jest.fn()

describe('HeroButtons', () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    })
    mockPush.mockClear()
  })

  it('should render both CTA buttons', () => {
    render(<HeroSection />)
    
    expect(screen.getByText('Explore Collection')).toBeInTheDocument()
    expect(screen.getByText('Get AI Recommendations')).toBeInTheDocument()
  })

  it('should navigate to evergreen page when Explore Collection is clicked', () => {
    render(<HeroSection />)
    
    const exploreButton = screen.getByText('Explore Collection')
    expect(exploreButton.closest('a')).toHaveAttribute('href', '/evergreen')
  })

  it('should navigate to style analyzer when Get AI Recommendations is clicked', () => {
    render(<HeroSection />)
    
    const aiButton = screen.getByText('Get AI Recommendations')
    fireEvent.click(aiButton)
    
    expect(mockPush).toHaveBeenCalledWith('/style-analyzer')
  })

  it('should render hero content with proper styling', () => {
    render(<HeroSection />)
    
    expect(screen.getByText('Pixel Fits – Celebrating Indian Heritage Through AI-Powered Style')).toBeInTheDocument()
    expect(screen.getByText('AI-Powered Fashion')).toBeInTheDocument()
  })
})
