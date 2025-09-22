import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should display the hero section', async ({ page }) => {
    await expect(page.getByText('Your Style. Perfectly Fitted.')).toBeVisible()
    await expect(page.getByText('AI-Powered Fashion')).toBeVisible()
  })

  test('should toggle sidebar menu', async ({ page }) => {
    // Click hamburger menu
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    
    // Check if sidebar is visible
    await expect(page.getByText('Categories')).toBeVisible()
    await expect(page.getByText('Men')).toBeVisible()
    await expect(page.getByText('Women')).toBeVisible()
    await expect(page.getByText('Kids')).toBeVisible()
    await expect(page.getByText('Evergreen')).toBeVisible()
    
    // Close sidebar
    await page.getByRole('button', { name: 'Close menu' }).click()
    
    // Check if sidebar is hidden
    await expect(page.getByText('Categories')).not.toBeVisible()
  })

  test('should open and close AI chat bubble', async ({ page }) => {
    // Click chat bubble
    await page.getByRole('button', { name: 'Open AI chat' }).click()
    
    // Check if chat window is visible
    await expect(page.getByText('AI Assistant')).toBeVisible()
    await expect(page.getByPlaceholder('Type your message...')).toBeVisible()
    
    // Send a message
    await page.getByPlaceholder('Type your message...').fill('Hello')
    await page.getByRole('button', { name: 'Send' }).click()
    
    // Check if message appears
    await expect(page.getByText('Hello')).toBeVisible()
    
    // Close chat
    await page.getByRole('button', { name: 'Close chat' }).click()
    
    // Check if chat is closed
    await expect(page.getByText('AI Assistant')).not.toBeVisible()
  })

  test('should display products', async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 })
    
    // Check if products are visible
    const productCards = page.locator('[data-testid="product-card"]')
    await expect(productCards).toHaveCountGreaterThan(0)
  })

  test('should open and use filter panel', async ({ page }) => {
    // Click filter button
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Check if filter panel is visible
    await expect(page.getByText('Filters')).toBeVisible()
    await expect(page.getByText('Category')).toBeVisible()
    await expect(page.getByText('Skin Tone')).toBeVisible()
    await expect(page.getByText('Height')).toBeVisible()
    await expect(page.getByText('Weather')).toBeVisible()
    
    // Apply a filter
    await page.getByLabel('Men').check()
    await page.getByRole('button', { name: 'Apply Filters' }).click()
    
    // Check if filter panel is closed
    await expect(page.getByText('Filters')).not.toBeVisible()
  })

  test('should display weather widget in filter panel', async ({ page }) => {
    // Open filter panel
    await page.getByRole('button', { name: 'Filters' }).click()
    
    // Check if weather widget is visible
    await expect(page.getByText('Mumbai')).toBeVisible()
    await expect(page.getByText('°C')).toBeVisible()
  })

  test('should display evergreen section', async ({ page }) => {
    await expect(page.getByText('Timeless Pieces for Every Wardrobe')).toBeVisible()
    await expect(page.getByText('Evergreen Collection')).toBeVisible()
  })

  test('should display footer', async ({ page }) => {
    await expect(page.getByText('Pixel Fits')).toBeVisible()
    await expect(page.getByText('About Us')).toBeVisible()
    await page.getByText('Contact Us').scrollIntoViewIfNeeded()
    await expect(page.getByText('Contact Us')).toBeVisible()
  })

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    
    // Check if mobile layout works
    await expect(page.getByText('Your Style. Perfectly Fitted.')).toBeVisible()
    
    // Check if hamburger menu is visible
    await expect(page.getByRole('button', { name: 'Toggle menu' })).toBeVisible()
  })
})
