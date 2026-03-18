import { test, expect } from '@playwright/test';
import { AsanaHomePage } from './pages/index.js';

/**
 * Test suite for login process validation
 */
test.describe('Login Process', () => {
  /**
   * Test: Navigate to login page and verify it's accessible
   */
  test('Login page is accessible', async ({ page }) => {
    const homePage = new AsanaHomePage(page);
    
    // Navigate to the homepage
    await homePage.navigateToHomepage();
    
    // Verify the page URL is correct
    const url = await homePage.getPageUrl();
    expect(url).toBeDefined();
    
    console.log('✓ Login page is accessible');
  });

  /**
   * Test: Complete login flow with credentials

   */
  test('Login with valid credentials', async ({ page }) => {
    const homePage = new AsanaHomePage(page);
    
    // Navigate to the application
    await homePage.navigateToHomepage();
    await homePage.completeLoginProcess();  
    
    console.log('✓ Login flow steps ready to be implemented');
  });

  /**
   * Test: Verify error message on invalid credentials
   * TODO: Customize based on your login form structure
   */
  test('Invalid credentials show error', async ({ page }) => {
    const homePage = new AsanaHomePage(page);
    
    // Navigate to the application
    await homePage.navigateToHomepage();
    
    // TODO: Implement invalid login steps
    // Example:
    // 1. Fill in invalid email
    // await page.fill('input[name="email"]', 'invalid@example.com');
    
    // 2. Fill in invalid password
    // await page.fill('input[name="password"]', 'wrongpassword');
    
    // 3. Click login button
    // await homePage.clickButtonByName('Login');
    
    // 4. Verify error message appears
    // const errorMessage = page.locator('.error-message');
    // await expect(errorMessage).toBeVisible();
    // await expect(errorMessage).toContainText('Invalid credentials');
    
    console.log('✓ Error handling test structure ready');
  });

  /**
   * Test: Login and verify dashboard loads
   * TODO: Customize based on your application structure
   */
  test('Dashboard loads after successful login', async ({ page }) => {
    const homePage = new AsanaHomePage(page);
    
    // Navigate to application
    await homePage.navigateToHomepage();
    await homePage.completeLoginProcess();  
    
    // Verify h1 with "Web Application" exists
    const h1 = page.getByRole('heading', { level: 1, name: /Web Application/i });
    await expect(h1).toBeVisible();
    
    console.log('✓ Dashboard verification steps ready');
  });
});
