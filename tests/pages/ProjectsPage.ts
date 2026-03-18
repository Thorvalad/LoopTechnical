import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';


/**
 * Column interface representing a column containing tickets
 */
export interface Column {
  name: string;         // The column name (e.g., "To Do", "In Progress")
  tickets: Ticket[];    // Array of tickets in this column
}

/**
 * Ticket interface representing a single ticket/item
 */
export interface Ticket {
  Item: string;    // The ticket name/title (h3)
  Tag: string[];   // Array of tags/spans
}

/**
 * Projects Page Object
 * Encapsulates interactions with the projects page
 */
export class ProjectsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Click a button by its name/text
   * @param buttonName - The name or text of the button to click
   */
  async clickButtonByName(buttonName: string): Promise<void> {
    const button = this.page.getByRole('button', { name: buttonName });
    await this.click(button);
  }

    /**
   * Get a column heading locator
   * @param column - The column object containing column information
   * @returns Locator for the h2 element
   */
  private getColumnHeading(column: Column): Locator {
    return this.page.getByRole('heading', { level: 2, name: column.name });
  }

  /**
   * Check if a column heading exists
   * @param column - The column object containing column information
   * @returns True if column heading is visible
   */
  async isColumnHeadingVisible(column: Column): Promise<boolean> {
    const heading = this.getColumnHeading(column); 
    return this.isElementVisible(heading);
  }

  /**
   * Check if a ticket heading exists under its column
   * @param column - The column object containing the column information
   * @param ticket - The ticket object containing the item information
   * @returns True if ticket is visible under the column
   */
  async isTicketVisible(column: Column, ticket: Ticket): Promise<boolean> {
    // Return true if any ticket in the column matches the item name
    return column.tickets.some(t => t.Item === ticket.Item);
  }

  /**
   * Get all tags (spans) for a ticket
   * @param column - The column object containing the column information
   * @param ticket - The ticket object containing the item information
   * @returns Array of tag text contents
   */
  async getTicketTags(column: Column, ticket: Ticket): Promise<string[]> {
    const h2 = this.getColumnHeading(column);
    // Find h3 after h2 using the correct sibling div structure
    const h3 = h2.locator(`xpath=./following-sibling::div/div/h3[contains(text(), '${ticket.Item}')]`).first();
    // Get parent of h3 and find spans within it
    const spans = h3.locator('xpath=./following-sibling::div/span').all();
    const spanTexts: string[] = [];
    for (const span of await spans) {
      const text = await this.getText(span);
      if (text) {
        spanTexts.push(text);
      }
    }
    return spanTexts;
  }

  /**
   * Read the page and create Column objects with Ticket objects
   * @returns Array of Column objects populated from the page content
   */
  async parsePageColumns(): Promise<Column[]> {
    const columns: Column[] = [];

    // Get all h2 headings (column names)
    const columnHeadings = await this.page.locator('h2').all();

    for (let i = 0; i < columnHeadings.length; i++) {
      const h2 = columnHeadings[i]!;
      const columnName = await this.getText(h2);
      const tickets: Ticket[] = [];

      //this xpath was what i settled on since its a partial sibling, if theres a better way to do this please lmk
      let ticketElements = await h2.locator(`xpath=./following-sibling::div/div/h3`).all();

      for (const h3 of ticketElements) {
        const itemName = await this.getText(h3);

        // Use getTicketTags to extract tags
        const tags = await this.getTicketTags({ name: columnName, tickets: [] }, { Item: itemName, Tag: [] });
        tickets.push({
          Item: itemName,
          Tag: tags
        });
      }

      if (columnName) {
        columns.push({
          name: columnName,
          tickets
        });
      }
    }

    return columns;
  }

  /**
   * Get a specific column by name
   * @param columnName - The name of the column to find
   * @returns Column object or undefined if not found
   */
  async getColumnByName(columnName: string): Promise<Column | undefined> {
    const columns = await this.parsePageColumns();
    return columns.find(col => col.name.includes(columnName));
  }

  /**
   * Get a specific ticket by column name and item name
   * @param columnName - The name of the column containing the ticket
   * @param itemName - The name of the ticket/item
   * @returns Ticket object or undefined if not found
   */
  async getTicketByName(columnName: string, itemName: string): Promise<Ticket | undefined> {
    const column = await this.getColumnByName(columnName);
    return column?.tickets.find(ticket => ticket.Item.includes(itemName));
  }
}

