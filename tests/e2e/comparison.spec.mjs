import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
];

for (const vp of viewports) {
  test.describe(`ComparisonSection (${vp.name})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    for (const locale of [
      {
        path: '/',
        heading: 'Why Omawarden App',
      },
      {
        path: '/zh/',
        heading: '为什么选择 Omawarden App',
      },
    ]) {
      test(`renders #comparison cleanly on ${locale.path}`, async ({ page }) => {
        await page.goto(locale.path);

        const section = page.locator('#comparison');
        await expect(section).toBeVisible();
        await expect(section.getByRole('heading', { name: locale.heading })).toBeVisible();
        await expect(section).toContainText('Omawarden App');
        await expect(section).toContainText('Bitwarden');
        await expect(section).toContainText('Omawarden Engine');
        await expect(section).toContainText('Omawarden CLI');
        await expect(section).toContainText('Overlay');
        await expect(section).toContainText('Electron');
        await expect(section).toContainText('Early-stage / Alpha');

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow).toBe(false);
      });
    }
  });
}
