import { test, expect } from '@playwright/test'

test.describe('Hero Buttons', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should navigate to evergreen page when Explore Collection is clicked', async ({ page }) => {
    const exploreButton = page.locator('text=Explore Collection')
    await expect(exploreButton).toBeVisible()
    
    await exploreButton.click()
    await expect(page).toHaveURL('/evergreen')
  })

  test('should navigate to style analyzer when Get AI Recommendations is clicked', async ({ page }) => {
    const aiButton = page.locator('text=Get AI Recommendations')
    await expect(aiButton).toBeVisible()
    
    await aiButton.click()
    await expect(page).toHaveURL('/style-analyzer')
  })

  test('should display hero content correctly', async ({ page }) => {
    await expect(page.locator('text=Pixel Fits – Celebrating Indian Heritage Through AI-Powered Style')).toBeVisible()
    await expect(page.locator('text=AI-Powered Fashion')).toBeVisible()
    await expect(page.locator('text=Explore Collection')).toBeVisible()
    await expect(page.locator('text=Get AI Recommendations')).toBeVisible()
  })

  test('should have proper button styling and hover effects', async ({ page }) => {
    const exploreButton = page.locator('text=Explore Collection')
    const aiButton = page.locator('text=Get AI Recommendations')
    
    // Check that buttons have proper classes
    await expect(exploreButton).toHaveClass(/bg-indigo-600/)
    await expect(aiButton).toHaveClass(/border-2/)
  })
})
