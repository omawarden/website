import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
];

for (const vp of viewports) {
  test.describe(`Capabilities, Ecosystem & Footer (${vp.name})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    for (const locale of [
      {
        path: '/',
        label: 'en',
        capHeading: 'Core Capabilities',
        archHeading: 'Zero-Knowledge Architecture & Ecosystem',
      },
      {
        path: '/zh/',
        label: 'zh',
        capHeading: '核心能力',
        archHeading: '零知识架构与生态',
      },
    ]) {
      test(`renders CapabilitiesSection cleanly on ${locale.path}`, async ({ page }) => {
        await page.goto(locale.path);

        const section = page.locator('#features');
        await expect(section).toBeVisible();
        await expect(section.getByRole('heading', { name: locale.capHeading })).toBeVisible();

        const cards = section.locator('[data-testid="capability-card"]');
        await expect(cards).toHaveCount(6);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow).toBe(false);
      });

      test(`renders EcosystemSection cleanly on ${locale.path}`, async ({ page }) => {
        await page.goto(locale.path);

        const section = page.locator('#architecture');
        await expect(section).toBeVisible();
        await expect(section.getByRole('heading', { name: locale.archHeading })).toBeVisible();
        await expect(section).toContainText('OmawardenBridge');
        await expect(section).toContainText('Unix socket');

        const clients = section.locator('[data-testid="ecosystem-client"]');
        await expect(clients).toHaveCount(3);

        for (const repo of [
          'https://github.com/omawarden/omawarden-app',
          'https://github.com/omawarden/omawarden',
          'https://github.com/omawarden/omarchy-bitwarden-plugin',
        ]) {
          await expect(section.locator(`a[href="${repo}"]`)).toBeVisible();
        }
        await expect(section).not.toContainText('Omawarden Docs & Specs');

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow).toBe(false);
      });

      test(`renders Footer cleanly without early-stage notice or duplicate repository block on ${locale.path}`, async ({
        page,
      }) => {
        await page.goto(locale.path);

        const footer = page.getByTestId('site-footer');
        await expect(footer).toBeVisible();
        await expect(footer).toContainText('Omawarden App');
        await expect(footer).toContainText('Omawarden CLI');
        await expect(footer).toContainText('Overlay');
        await expect(footer).not.toContainText(locale.label === 'zh' ? '早期阶段' : 'Early-stage');
        await expect(footer).not.toContainText(locale.label === 'zh' ? '开源仓库' : 'Open-Source Repositories');

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow).toBe(false);
      });
    }
  });
}
