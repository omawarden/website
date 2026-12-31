import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

const locales = [
  {
    route: '/',
    ogLocale: 'en_US',
    ogAlternate: 'zh_CN',
    url: 'https://omawarden.icyleaf.com/',
    paruAria: /paru/i,
    yayAria: /yay/i,
    xcodeAria: /xcode/i,
    cloneAria: /build|clone/i,
  },
  {
    route: '/zh/',
    ogLocale: 'zh_CN',
    ogAlternate: 'en_US',
    url: 'https://omawarden.icyleaf.com/zh/',
    paruAria: /paru/i,
    yayAria: /yay/i,
    xcodeAria: /xcode/i,
    cloneAria: /构建|克隆|build/i,
  },
];

test.describe('SEO metadata, responsive layout, and keyboard accessibility', () => {
  for (const locale of locales) {
    test(`exposes valid OpenGraph, Twitter Card, and SVG favicon metadata on ${locale.route}`, async ({ page }) => {
      await page.goto(locale.route);

      await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute('href', '/favicon.svg');
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
      await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'Omawarden');
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', locale.url);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', locale.ogLocale);
      await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveAttribute('content', locale.ogAlternate);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        'https://omawarden.icyleaf.com/og-image.png',
      );
      await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
      await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');

      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
      const ogDesc = await page.locator('meta[property="og:description"]').getAttribute('content');
      expect(ogTitle).toBeTruthy();
      expect(ogDesc).toBeTruthy();

      const faviconRes = await page.request.get('/favicon.svg');
      expect(faviconRes.status()).toBe(200);
      const ogImageRes = await page.request.get('/og-image.png');
      expect(ogImageRes.status()).toBe(200);
    });
  }

  for (const viewport of viewports) {
    for (const locale of locales) {
      test(`has zero horizontal overflow on ${locale.route} at ${viewport.name} (${viewport.width}x${viewport.height})`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(locale.route);

        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth;
        });
        expect(overflow).toBe(false);
      });
    }
  }

  for (const locale of locales) {
    test(`supports keyboard navigation and explicit accessible labels on ${locale.route}`, async ({ page }) => {
      await page.goto(locale.route);

      // Language switcher links have explicit aria-label and aria-current
      const langEn = page.getByTestId('lang-en');
      const langZh = page.getByTestId('lang-zh');
      await expect(langEn).toHaveAttribute('aria-label', /.+/);
      await expect(langZh).toHaveAttribute('aria-label', /.+/);
      if (locale.route === '/') {
        await expect(langEn).toHaveAttribute('aria-current', 'page');
      } else {
        await expect(langZh).toHaveAttribute('aria-current', 'page');
      }

      // Theme toggle is keyboard-focusable and toggles via Enter
      const themeToggle = page.getByTestId('theme-toggle');
      await expect(themeToggle).toHaveAttribute('aria-label', /.+/);
      await expect(themeToggle).toHaveAttribute('aria-pressed', 'false');
      await themeToggle.focus();
      await expect(themeToggle).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      await expect(themeToggle).toHaveAttribute('aria-pressed', 'true');

      // Preview sidebar toggle & password reveal toggle are keyboard-accessible
      const sidebarToggle = page.getByTestId('sidebar-toggle');
      await expect(sidebarToggle).toHaveAttribute('aria-label', /.+/);
      await expect(sidebarToggle).toHaveAttribute('aria-expanded', 'true');
      await sidebarToggle.focus();
      await expect(sidebarToggle).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(sidebarToggle).toHaveAttribute('aria-expanded', 'false');
      await page.keyboard.press('Enter');
      await expect(sidebarToggle).toHaveAttribute('aria-expanded', 'true');

      // Preview item selection via keyboard Enter
      const sshItem = page.getByTestId('vault-item-ssh-bastion');
      await sshItem.focus();
      await expect(sshItem).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.getByTestId('app-detail-pane')).toContainText('prod-bastion-eu');

      // Switch back to login item and test password toggle keyboard access
      const loginItem = page.getByTestId('vault-item-login-github');
      await loginItem.focus();
      await page.keyboard.press('Enter');
      const passwordToggle = page.locator('#detail-password-toggle');
      await expect(passwordToggle).toHaveAttribute('aria-label', /.+/);
      await expect(passwordToggle).toHaveAttribute('aria-pressed', 'false');
      await passwordToggle.focus();
      await expect(passwordToggle).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(passwordToggle).toHaveAttribute('aria-pressed', 'true');

      // Install OS tabs & copy buttons have explicit accessible labels and keyboard focus
      const installSection = page.locator('#install');
      const linuxTab = installSection.getByRole('tab', { name: /Linux/i });
      const macosTab = installSection.getByRole('tab', { name: /macOS/i });

      await expect(installSection.getByTestId('copy-aur-paru')).toHaveAttribute('aria-label', locale.paruAria);
      await expect(installSection.getByTestId('copy-aur-yay')).toHaveAttribute('aria-label', locale.yayAria);

      await macosTab.focus();
      await expect(macosTab).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(macosTab).toHaveAttribute('aria-selected', 'true');
      await expect(linuxTab).toHaveAttribute('aria-selected', 'false');

      await expect(installSection.getByTestId('copy-macos-xcode')).toHaveAttribute('aria-label', locale.xcodeAria);
      await expect(installSection.getByTestId('copy-macos-clone')).toHaveAttribute('aria-label', locale.cloneAria);
    });
  }
});
