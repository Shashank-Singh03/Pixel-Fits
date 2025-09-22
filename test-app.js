// Simple test to verify the application is working
const puppeteer = require('puppeteer');

async function testApp() {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();
  
  try {
    console.log('Testing homepage...');
    await page.goto('http://localhost:3000');
    await page.waitForSelector('h1', { timeout: 10000 });
    
    console.log('✓ Homepage loaded');
    
    // Test sidebar navigation
    console.log('Testing sidebar navigation...');
    await page.click('button[aria-label="Toggle menu"]');
    await page.waitForSelector('text=Categories', { timeout: 5000 });
    
    console.log('✓ Sidebar opened');
    
    // Test Men page navigation
    console.log('Testing Men page navigation...');
    await page.click('a[href="/men"]');
    await page.waitForURL('**/men');
    await page.waitForSelector('h1', { timeout: 5000 });
    
    console.log('✓ Men page loaded');
    
    // Test Women page navigation
    console.log('Testing Women page navigation...');
    await page.click('button[aria-label="Toggle menu"]');
    await page.click('a[href="/women"]');
    await page.waitForURL('**/women');
    await page.waitForSelector('h1', { timeout: 5000 });
    
    console.log('✓ Women page loaded');
    
    // Test Evergreen page navigation
    console.log('Testing Evergreen page navigation...');
    await page.click('button[aria-label="Toggle menu"]');
    await page.click('a[href="/evergreen"]');
    await page.waitForURL('**/evergreen');
    await page.waitForSelector('h1', { timeout: 5000 });
    
    console.log('✓ Evergreen page loaded');
    
    console.log('🎉 All tests passed!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await browser.close();
  }
}

testApp();
