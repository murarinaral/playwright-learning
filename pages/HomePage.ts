import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly getStartedLink: Locator;
  readonly searchButton: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.searchInput = page.getByPlaceholder('Search docs');
  }

  async open() {
    await this.goto('/');
  }

  async searchFor(query: string) {
    // Open the DocSearch modal
    await this.searchButton.click();
  
    // Fill the actual DocSearch input field
    await this.page.locator('.DocSearch-Input').fill(query);
  }
}
