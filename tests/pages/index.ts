/**
 * Export all page objects from a single entry point
 * This makes imports cleaner in test files
 */
import { BasePage } from './BasePage.js';
import { AsanaHomePage } from './AsanaHomePage.js';
import { ProjectsPage, type Ticket, type Column } from './ProjectsPage.js';

export { BasePage, AsanaHomePage, ProjectsPage };
export type { Ticket, Column };