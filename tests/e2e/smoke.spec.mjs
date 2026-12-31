import { expect, test } from '@playwright/test';

test.describe('Omawarden website bootstrap shell', () => {
  test('renders / in Tokyo Night Dark by default without console errors or horizontal overflow', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('heading', { name: 'Omawarden App', level: 1 })).toBeVisible();
    await expect(page.getByTestId('theme-toggle')).toContainText('Tokyo Night');

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(overflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('toggles theme between Tokyo Night Dark and Catppuccin Latte Light and persists across reload', async ({ page }) => {
    await page.goto('/');

    const html = page.locator('html');
    const toggle = page.getByTestId('theme-toggle');

    await expect(html).toHaveAttribute('data-theme', 'dark');
    await toggle.click();

    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(toggle).toContainText('Catppuccin Latte');

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(toggle).toContainText('Catppuccin Latte');

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toContainText('Tokyo Night');
  });

  test('switches between / and /zh/ while preserving selected theme', async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.getByTestId('lang-zh').click();
    await expect(page).toHaveURL(/\/zh\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.getByRole('heading', { name: 'Omawarden App', level: 1 })).toBeVisible();
    await expect(page.locator('body')).toContainText('早期阶段 / Alpha');

    await page.getByTestId('lang-en').click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });

  test('does not send requests to clarity.ms on localhost/127.0.0.1 preview', async ({ page }) => {
    const clarityRequests = [];
    page.on('request', (req) => {
      if (req.url().includes('clarity.ms')) {
        clarityRequests.push(req.url());
      }
    });

    await page.goto('/');
    await page.getByTestId('theme-toggle').click();
    await page.getByTestId('lang-zh').click();
    await expect(page).toHaveURL(/\/zh\/$/);

    expect(clarityRequests).toEqual([]);
  });
});
