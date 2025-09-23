import { test, expect } from '@playwright/test'

test.describe('Navbar Visual Tests', () => {
  test('navbar should be transparent on hero section', async ({ page }) => {
    await page.goto('/')
    
    // Wait for page to load
    await page.waitForLoadState('networkidle')
    
    // Check that navbar exists
    const navbar = page.locator('.navbar')
    await expect(navbar).toBeVisible()
    
    // Check that navbar has transparent background
    const navbarStyles = await navbar.evaluate((el) => {
      const computed = window.getComputedStyle(el)
      return {
        backgroundColor: computed.backgroundColor,
        background: computed.background,
        position: computed.position
      }
    })
    
    // Should be transparent or have no background
    expect(navbarStyles.position).toBe('fixed')
    expect(navbarStyles.backgroundColor).toMatch(/rgba\(0,\s*0,\s*0,\s*0\)|transparent/)
  })

  test('navbar should switch to dark text when scrolled past hero', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    const navbar = page.locator('.navbar')
    
    // Initially should not have scrolled class
    await expect(navbar).not.toHaveClass(/scrolled/)
    
    // Scroll past hero section
    await page.evaluate(() => {
      window.scrollTo(0, window.innerHeight + 100)
    })
    
    // Wait a bit for scroll detection
    await page.waitForTimeout(500)
    
    // Should now have scrolled class
    await expect(navbar).toHaveClass(/scrolled/)
    
    // Check that text color has changed
    const logo = navbar.locator('text=Pixel Fits').first()
    const logoColor = await logo.evaluate((el) => {
      return window.getComputedStyle(el).color
    })
    
    // Should be dark color (not white)
    expect(logoColor).not.toMatch(/rgb\(255,\s*255,\s*255\)/)
  })

  test('search input should be transparent on hero', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    const searchInput = page.locator('input[placeholder="Search for products..."]')
    await expect(searchInput).toBeVisible()
    
    // Check search input styling
    const inputStyles = await searchInput.evaluate((el) => {
      const computed = window.getComputedStyle(el)
      return {
        backgroundColor: computed.backgroundColor,
        borderColor: computed.borderColor,
        color: computed.color
      }
    })
    
    // Should be transparent
    expect(inputStyles.backgroundColor).toMatch(/rgba\(0,\s*0,\s*0,\s*0\)|transparent/)
  })

  test('search functionality should work', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    const searchInput = page.locator('input[placeholder="Search for products..."]')
    
    // Type in search
    await searchInput.fill('Cotton Kurta')
    
    // Press Enter
    await searchInput.press('Enter')
    
    // Should navigate to search page
    await expect(page).toHaveURL(/\/search\?q=Cotton%20Kurta/)
    
    // Should show search results
    await expect(page.locator('text=Search Results')).toBeVisible()
  })

  test('navbar should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    const navbar = page.locator('.navbar')
    await expect(navbar).toBeVisible()
    
    // Check that mobile menu button is visible
    const menuButton = navbar.locator('button[aria-label="Toggle menu"]')
    await expect(menuButton).toBeVisible()
    
    // Check that search input is still functional
    const searchInput = navbar.locator('input[placeholder="Search for products..."]')
    await expect(searchInput).toBeVisible()
  })
})
