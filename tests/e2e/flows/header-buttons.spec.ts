import { test, expect } from '@playwright/test'

test.describe('Header Buttons', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should navigate to style analyzer when sparkles icon is clicked', async ({ page }) => {
    const sparklesIcon = page.locator('[aria-label="AI Style Analyzer"]')
    await expect(sparklesIcon).toBeVisible()
    
    await sparklesIcon.click()
    await expect(page).toHaveURL('/style-analyzer')
  })

  test('should navigate to favorites when heart icon is clicked', async ({ page }) => {
    const heartIcon = page.locator('[aria-label="Wishlist"]')
    await expect(heartIcon).toBeVisible()
    
    await heartIcon.click()
    await expect(page).toHaveURL('/favorites')
  })

  test('should navigate to cart when cart icon is clicked', async ({ page }) => {
    const cartIcon = page.locator('[aria-label="Shopping cart"]')
    await expect(cartIcon).toBeVisible()
    
    await cartIcon.click()
    await expect(page).toHaveURL('/cart')
  })

  test('should navigate to profile when user icon is clicked', async ({ page }) => {
    const userIcon = page.locator('[aria-label="Profile"]')
    await expect(userIcon).toBeVisible()
    
    await userIcon.click()
    await expect(page).toHaveURL('/profile')
  })

  test('should perform search when search form is submitted', async ({ page }) => {
    const searchInput = page.locator('[aria-label="Search products"]')
    const searchButton = page.locator('[aria-label="Search"]')
    
    await expect(searchInput).toBeVisible()
    await expect(searchButton).toBeVisible()
    
    await searchInput.fill('jeans')
    await searchButton.click()
    
    await expect(page).toHaveURL('/search?q=jeans')
  })

  test('should perform search when Enter key is pressed in search input', async ({ page }) => {
    const searchInput = page.locator('[aria-label="Search products"]')
    
    await searchInput.fill('shirt')
    await searchInput.press('Enter')
    
    await expect(page).toHaveURL('/search?q=shirt')
  })

  test('should not submit empty search', async ({ page }) => {
    const searchInput = page.locator('[aria-label="Search products"]')
    const searchButton = page.locator('[aria-label="Search"]')
    
    await searchButton.click()
    
    // Should stay on the same page
    await expect(page).toHaveURL('/')
  })
})
