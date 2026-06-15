import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { DocsPage } from '../pages/DocsPage';

test.describe('Playwright.dev', () => {
  test('home page has the correct title', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();

    await expect(page).toHaveTitle(/Playwright/);
  });

  test('navigate to docs via Get started link', async ({ page }) => {
    const homePage = new HomePage(page);
    const docsPage = new DocsPage(page);

    await homePage.open();
    await homePage.getStartedLink.click();

    await expect(page).toHaveURL(/.*docs/);
    await expect(docsPage.heading).toBeVisible();
  });

  test('search for installation docs', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
  
    await homePage.searchFor('installation');
  
    // Target ONLY the search results list
    const results = page.locator('.DocSearch-Hits li');
  
    // Ensure results are visible
    await expect(results.first()).toBeVisible();
  
    // Validate at least one result contains the word "installation"
    await expect(results.first()).toContainText(/installation/i);
  });
});
