import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Asana Homepage Page Object
 * Encapsulates interactions with the Asana homepage
 */
export class AsanaHomePage extends BasePage {
  // Locators
  private readonly usernameInput: Locator = this.page.getByRole('textbox', { name: 'username' });
  private readonly passwordInput: Locator = this.page.getByRole('textbox', { name: 'password' });
  private readonly loginButton: Locator = this.page.getByRole('button', { name: 'Sign In' });

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to the Asana homepage
   */
  async navigateToHomepage(): Promise<void> {
    await this.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  }

  /**
   * Click the "Sign In" button
   */
  async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  //TODO: make this secure and not a plaintext password in the codebase
  private async putInCreds(): Promise<void> {
    await this.fillText(this.usernameInput, 'admin');
    await this.fillText(this.passwordInput, 'password123');
  }


  /**
   * Complete the login process
   */
  async completeLoginProcess(): Promise<void> {
    await this.waitForElement(this.usernameInput);
    await this.waitForElement(this.passwordInput);
    await this.putInCreds();
    await this.clickLoginButton();
    
  }
}
