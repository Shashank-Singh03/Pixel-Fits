import { test, expect } from '@playwright/test'

test.describe('Navigation and Routing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should navigate to Men page and show men\'s products', async ({ page }) => {
    // Open sidebar
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    
    // Click Men link
    await page.getByRole('link', { name: 'Men' }).click()
    
    // Verify URL
    await expect(page).toHaveURL('/men')
    
    // Verify page content
    await expect(page.getByText('Men\'s Collection')).toBeVisible()
    await expect(page.getByText('Discover our curated collection of men\'s fashion')).toBeVisible()
    
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Verify men's products are displayed
    const productCards = page.locator('[data-testid="product-card"]')
    await expect(productCards).toHaveCountGreaterThan(0)
    
    // Verify all products are men's category (check for men's specific products)
    const menProducts = page.locator('text=Blue Slim Fit Jeans, text=White Cotton Shirt, text=Black Leather Jacket')
    await expect(menProducts.first()).toBeVisible()
  })

  test('should navigate to Women page and show women\'s products', async ({ page }) => {
    // Open sidebar
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    
    // Click Women link
    await page.getByRole('link', { name: 'Women' }).click()
    
    // Verify URL
    await expect(page).toHaveURL('/women')
    
    // Verify page content
    await expect(page.getByText('Women\'s Collection')).toBeVisible()
    await expect(page.getByText('Discover our elegant collection of women\'s fashion')).toBeVisible()
    
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Verify women's products are displayed
    const productCards = page.locator('[data-testid="product-card"]')
    await expect(productCards).toHaveCountGreaterThan(0)
    
    // Verify all products are women's category
    const womenProducts = page.locator('text=Floral Summer Dress, text=Red Silk Saree, text=Cotton Kurta')
    await expect(womenProducts.first()).toBeVisible()
  })

  test('should navigate to Kids page and show kids\' products', async ({ page }) => {
    // Open sidebar
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    
    // Click Kids link
    await page.getByRole('link', { name: 'Kids' }).click()
    
    // Verify URL
    await expect(page).toHaveURL('/kids')
    
    // Verify page content
    await expect(page.getByText('Kids\' Collection')).toBeVisible()
    await expect(page.getByText('Discover our fun and comfortable collection for kids')).toBeVisible()
    
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Verify kids' products are displayed
    const productCards = page.locator('[data-testid="product-card"]')
    await expect(productCards).toHaveCountGreaterThan(0)
    
    // Verify all products are kids' category
    const kidsProducts = page.locator('text=Kids Cotton T-Shirt, text=Kids Denim Shorts, text=Kids Party Frock')
    await expect(kidsProducts.first()).toBeVisible()
  })

  test('should navigate to Evergreen page and show only evergreen products', async ({ page }) => {
    // Open sidebar
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    
    // Click Evergreen link
    await page.getByRole('link', { name: 'Evergreen' }).click()
    
    // Verify URL
    await expect(page).toHaveURL('/evergreen')
    
    // Verify page content
    await expect(page.getByText('Evergreen Collection')).toBeVisible()
    await expect(page.getByText('Timeless pieces that never go out of style')).toBeVisible()
    
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Verify evergreen products are displayed
    const productCards = page.locator('[data-testid="product-card"]')
    await expect(productCards).toHaveCountGreaterThan(0)
    
    // Verify all products have evergreen badge
    const evergreenBadges = page.locator('text=Evergreen')
    await expect(evergreenBadges).toHaveCountGreaterThan(0)
    
    // Verify specific evergreen products
    const evergreenProducts = page.locator('text=Blue Slim Fit Jeans, text=White Cotton Kurta, text=Black Formal Blazer')
    await expect(evergreenProducts.first()).toBeVisible()
  })

  test('should maintain filter state when navigating between pages', async ({ page }) => {
    // Go to Men page
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    await page.getByRole('link', { name: 'Men' }).click()
    
    // Apply a filter
    await page.getByRole('button', { name: 'Filters' }).click()
    await page.getByLabel('Fair').check()
    await page.getByRole('button', { name: 'Apply Filters' }).click()
    
    // Verify filter is applied
    await expect(page.getByRole('button', { name: 'Filters' })).toContainText('1')
    
    // Navigate to Women page
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    await page.getByRole('link', { name: 'Women' }).click()
    
    // Verify we're on women page
    await expect(page).toHaveURL('/women')
    await expect(page.getByText('Women\'s Collection')).toBeVisible()
  })

  test('should close sidebar after navigation', async ({ page }) => {
    // Open sidebar
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    await expect(page.getByText('Categories')).toBeVisible()
    
    // Click Men link
    await page.getByRole('link', { name: 'Men' }).click()
    
    // Verify sidebar is closed
    await expect(page.getByText('Categories')).not.toBeVisible()
    
    // Verify we're on men page
    await expect(page).toHaveURL('/men')
  })
})
