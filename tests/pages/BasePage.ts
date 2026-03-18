import type { Page, Locator } from '@playwright/test';

/**
 * Base class for all page objects
 * Handles common operations and page instance management
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   * @param url - The URL to navigate to
   */
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Get the current page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Get the current page URL
   */
  async getPageUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Wait for a locator to be visible
   */
  async waitForElement(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
  }

  /**
   * Wait for navigation to complete
   */
  async waitForNavigation(): Promise<void> {
    await this.page.waitForNavigation();
  }

  /**
   * Take a screenshot
   */
  async takeScreenshot(fileName: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${fileName}.png` });
  }

  /**
   * Fill input field with text
   */
  async fillText(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  /**
   * Click an element
   */
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Get text from an element
   */
  async getText(locator: Locator): Promise<string> {
    const text = await locator.textContent();
    return text || '';
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  /**
   * Check if element is enabled
   */
  async isElementEnabled(locator: Locator): Promise<boolean> {
    return locator.isEnabled();
  }
}
