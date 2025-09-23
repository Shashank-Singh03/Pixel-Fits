import { test, expect } from '@playwright/test'

test.describe('Search Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should perform search and display results', async ({ page }) => {
    // Type in search input
    const searchInput = page.locator('[aria-label="Search products"]')
    await searchInput.fill('kurta')
    
    // Submit search
    const searchButton = page.locator('[aria-label="Search"]')
    await searchButton.click()
    
    // Should navigate to search page
    await expect(page).toHaveURL('/search?q=kurta')
    
    // Should show search results
    await expect(page.locator('text=Search Results')).toBeVisible()
    await expect(page.locator('text=Showing results for: "kurta"')).toBeVisible()
  })

  test('should perform search using Enter key', async ({ page }) => {
    const searchInput = page.locator('[aria-label="Search products"]')
    await searchInput.fill('saree')
    await searchInput.press('Enter')
    
    await expect(page).toHaveURL('/search?q=saree')
  })

  test('should handle search with no results', async ({ page }) => {
    const searchInput = page.locator('[aria-label="Search products"]')
    await searchInput.fill('nonexistentproduct')
    await searchInput.press('Enter')
    
    await expect(page).toHaveURL('/search?q=nonexistentproduct')
    
    // Should show no results message
    await expect(page.locator('text=No products found')).toBeVisible()
  })

  test('should display search page correctly', async ({ page }) => {
    await page.goto('/search?q=test')
    
    await expect(page.locator('text=Search Results')).toBeVisible()
    await expect(page.locator('text=Showing results for: "test"')).toBeVisible()
  })

  test('should show prompt when no query provided', async ({ page }) => {
    await page.goto('/search')
    
    await expect(page.locator('text=Enter a search term to find products')).toBeVisible()
    await expect(page.locator('text=Use the search bar above to find products.')).toBeVisible()
  })

  test('should have working filter button on search page', async ({ page }) => {
    await page.goto('/search?q=test')
    
    const filterButton = page.locator('text=Filter')
    await expect(filterButton).toBeVisible()
    await expect(filterButton).toBeEnabled()
  })
})
