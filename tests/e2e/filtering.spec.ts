import { test, expect } from '@playwright/test'

test.describe('Filtering System', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should filter products by skin tone', async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Get initial product count
    const initialProducts = await page.locator('[data-testid="product-card"]').count()
    expect(initialProducts).toBeGreaterThan(0)
    
    // Open filter panel
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Apply skin tone filter
    await page.getByLabel('Fair').check()
    await page.getByRole('button', { name: 'Apply Filters' }).click()
    
    // Verify filter is applied
    await expect(page.getByRole('button', { name: 'Filters' })).toContainText('1')
    
    // Verify products are still displayed (not empty)
    const filteredProducts = await page.locator('[data-testid="product-card"]').count()
    expect(filteredProducts).toBeGreaterThan(0)
  })

  test('should filter products by height', async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Open filter panel
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Apply height filter
    await page.getByLabel('Medium').check()
    await page.getByRole('button', { name: 'Apply Filters' }).click()
    
    // Verify filter is applied
    await expect(page.getByRole('button', { name: 'Filters' })).toContainText('1')
    
    // Verify products are still displayed
    const filteredProducts = await page.locator('[data-testid="product-card"]').count()
    expect(filteredProducts).toBeGreaterThan(0)
  })

  test('should filter products by weather', async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Open filter panel
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Apply weather filter
    await page.getByLabel('Mild').check()
    await page.getByRole('button', { name: 'Apply Filters' }).click()
    
    // Verify filter is applied
    await expect(page.getByRole('button', { name: 'Filters' })).toContainText('1')
    
    // Verify products are still displayed
    const filteredProducts = await page.locator('[data-testid="product-card"]').count()
    expect(filteredProducts).toBeGreaterThan(0)
  })

  test('should filter products by evergreen status', async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Open filter panel
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Apply evergreen filter
    await page.getByLabel('Show only Evergreen items').check()
    await page.getByRole('button', { name: 'Apply Filters' }).click()
    
    // Verify filter is applied
    await expect(page.getByRole('button', { name: 'Filters' })).toContainText('1')
    
    // Verify products are still displayed
    const filteredProducts = await page.locator('[data-testid="product-card"]').count()
    expect(filteredProducts).toBeGreaterThan(0)
    
    // Verify evergreen badges are visible
    const evergreenBadges = await page.locator('text=Evergreen').count()
    expect(evergreenBadges).toBeGreaterThan(0)
  })

  test('should apply multiple filters simultaneously', async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Open filter panel
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Apply multiple filters
    await page.getByLabel('Fair').check()
    await page.getByLabel('Medium').check()
    await page.getByLabel('Mild').check()
    await page.getByRole('button', { name: 'Apply Filters' }).click()
    
    // Verify multiple filters are applied
    await expect(page.getByRole('button', { name: 'Filters' })).toContainText('3')
    
    // Verify products are still displayed
    const filteredProducts = await page.locator('[data-testid="product-card"]').count()
    expect(filteredProducts).toBeGreaterThan(0)
  })

  test('should reset filters', async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Open filter panel
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Apply some filters
    await page.getByLabel('Fair').check()
    await page.getByLabel('Medium').check()
    await page.getByRole('button', { name: 'Apply Filters' }).click()
    
    // Verify filters are applied
    await expect(page.getByRole('button', { name: 'Filters' })).toContainText('2')
    
    // Open filter panel again
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Reset filters
    await page.getByRole('button', { name: 'Reset' }).click()
    
    // Verify filters are reset
    await expect(page.getByRole('button', { name: 'Filters' })).not.toContainText('2')
    
    // Verify products are still displayed
    const filteredProducts = await page.locator('[data-testid="product-card"]').count()
    expect(filteredProducts).toBeGreaterThan(0)
  })

  test('should show weather widget in filter panel', async ({ page }) => {
    // Open filter panel
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Verify weather widget is visible
    await expect(page.getByText('Mumbai')).toBeVisible()
    await expect(page.getByText('°C')).toBeVisible()
  })

  test('should never show empty product grid after filtering', async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Get initial product count
    const initialProducts = await page.locator('[data-testid="product-card"]').count()
    expect(initialProducts).toBeGreaterThan(0)
    
    // Open filter panel
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Apply various filter combinations
    const filterCombinations = [
      { skinTone: 'Fair', height: 'Medium', weather: 'Mild' },
      { skinTone: 'Dark', height: 'Tall', weather: 'Hot' },
      { skinTone: 'Wheatish', height: 'Short', weather: 'Cold' }
    ]
    
    for (const filters of filterCombinations) {
      // Apply filters
      if (filters.skinTone) await page.getByLabel(filters.skinTone).check()
      if (filters.height) await page.getByLabel(filters.height).check()
      if (filters.weather) await page.getByLabel(filters.weather).check()
      
      await page.getByRole('button', { name: 'Apply Filters' }).click()
      
      // Verify products are still displayed
      const filteredProducts = await page.locator('[data-testid="product-card"]').count()
      expect(filteredProducts).toBeGreaterThan(0)
      
      // Reset for next iteration
      await page.getByRole('button', { name: 'Filters' }).click()
      await page.getByRole('button', { name: 'Reset' }).click()
    }
  })
})
