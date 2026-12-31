import { expect, test } from '@playwright/test';

test.describe('Hero section and interactive Omawarden App preview', () => {
  test('renders Hero headline, CTAs, Alpha notice, and glossary terms on / and /zh/', async ({ page }) => {
    await page.goto('/');

    const hero = page.getByTestId('hero-section');
    await expect(hero).toBeVisible();
    await expect(hero.getByRole('heading', { name: 'Omawarden App' })).toBeVisible();
    await expect(hero.getByTestId('hero-cta-install')).toHaveAttribute('href', '#install');
    await expect(hero.getByTestId('hero-cta-github')).toHaveAttribute(
      'href',
      'https://github.com/omawarden/omawarden-app',
    );
    await expect(hero).toContainText('Early-stage / Alpha');
    await expect(hero.getByTestId('hero-alpha-notice')).toHaveCount(0);
    await expect(hero).toContainText('Omawarden Engine');
    await expect(hero).toContainText('Omawarden CLI');
    await expect(hero).toContainText('Overlay');

    await page.goto('/zh/');
    const zhHero = page.getByTestId('hero-section');
    await expect(zhHero).toBeVisible();
    await expect(zhHero.getByRole('heading', { name: 'Omawarden App' })).toBeVisible();
    await expect(zhHero.getByTestId('hero-cta-install')).toHaveAttribute('href', '#install');
    await expect(zhHero).toContainText('早期阶段 / Alpha');
    await expect(zhHero.getByTestId('hero-alpha-notice')).toHaveCount(0);
    await expect(zhHero).toContainText('Omawarden Engine');
    await expect(zhHero).toContainText('Omawarden CLI');
    await expect(zhHero).toContainText('Overlay');
  });

  test('allows selecting Login (Live TOTP) and SSH Key items in Omawarden App preview and toggling sidebar', async ({
    page,
  }) => {
    await page.goto('/');

    const preview = page.getByTestId('app-preview');
    await expect(preview).toBeVisible();

    const guide = page.getByTestId('preview-guide-overlay');
    await expect(guide).toBeVisible();
    await expect(guide).toHaveCSS('pointer-events', 'none');

    const detail = page.getByTestId('app-detail-pane');
    // Default selected item is Login with Live TOTP
    await expect(detail).toContainText('GitHub — icyleaf');
    await expect(detail).toContainText('Login URI');
    await expect(detail.getByTestId('totp-code')).toBeVisible();
    await expect(detail.getByTestId('totp-countdown')).toBeVisible();

    // Click SSH Key item — guide auto-dismisses without blocking interaction
    await preview.getByTestId('vault-item-ssh-bastion').click();
    await expect(guide).toBeHidden();
    await expect(detail).toContainText('prod-bastion-eu');
    await expect(detail.getByTestId('ssh-fingerprint')).toContainText('SHA256:');
    await expect(detail.getByTestId('ssh-agent-status')).toBeVisible();
    await expect(detail.getByTestId('ssh-public-key')).toContainText('ssh-ed25519');

    // Category tab switching updates active state without conflicting text-secondary class
    const sshTab = preview.locator('[data-category-tab="ssh"]');
    const allTab = preview.locator('[data-category-tab="all"]');
    await sshTab.click();
    await expect(sshTab).toHaveAttribute('aria-selected', 'true');
    await expect(sshTab).not.toHaveClass(/text-\[var\(--text-secondary\)\]/);
    await expect(allTab).toHaveAttribute('aria-selected', 'false');
    await expect(allTab).toHaveClass(/text-\[var\(--text-secondary\)\]/);
    await allTab.click();

    // Click back to Login item
    await preview.getByTestId('vault-item-login-github').click();
    await expect(detail).toContainText('GitHub — icyleaf');
    await expect(detail.getByTestId('totp-code')).toBeVisible();

    // Select Card, Identity, and Secure Note items
    await preview.getByTestId('vault-item-card-corporate').click();
    await expect(detail).toContainText('Corporate Expense Card');
    await expect(detail).toContainText('•••• •••• •••• 4242');
    await expect(detail).toContainText('09/28');

    await preview.getByTestId('vault-item-identity-personal').click();
    await expect(detail).toContainText('Personal Identity');
    await expect(detail).toContainText('Omawarden');

    await preview.getByTestId('vault-item-note-recovery').click();
    await expect(detail).toContainText('Recovery Codes — Infra');
    await expect(detail).toContainText('YubiKey-protected');

    // Collapse and expand sidebar
    const sidebar = preview.getByTestId('app-sidebar');
    const sidebarToggle = preview.getByTestId('sidebar-toggle');
    await expect(sidebar).toBeVisible();
    await expect(sidebarToggle).toHaveClass(/sm:text-\[var\(--app-menu-selected-text\)\]/);
    await sidebarToggle.click();
    await expect(sidebar).toBeHidden();
    await expect(sidebarToggle).toHaveClass(/sm:text-\[var\(--app-muted\)\]/);
    await sidebarToggle.click();
    await expect(sidebar).toBeVisible();
    await expect(sidebarToggle).toHaveClass(/sm:text-\[var\(--app-menu-selected-text\)\]/);
  });

  test('synchronizes Omawarden App preview palette with Tokyo Night Dark and Catppuccin Latte Light toggle', async ({
    page,
  }) => {
    await page.goto('/');

    const preview = page.getByTestId('app-preview');
    const getPreviewBg = () =>
      preview.evaluate((el) => getComputedStyle(el).backgroundColor);

    const darkBg = await getPreviewBg();
    await expect(preview.getByTestId('preview-theme-badge')).toContainText('Theme: Dark');

    await page.getByTestId('theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(preview.getByTestId('preview-theme-badge')).toContainText('Theme: Light');

    await expect(preview).not.toHaveCSS('background-color', darkBg);
  });

  test('has zero horizontal overflow on desktop and mobile viewports', async ({ page }) => {
    for (const viewport of [
      { width: 1280, height: 800 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      for (const route of ['/', '/zh/']) {
        await page.goto(route);
        if (viewport.width < 640) {
          await expect(page.getByTestId('app-sidebar')).toBeHidden();
        } else {
          await expect(page.getByTestId('app-sidebar')).toBeVisible();
        }
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth;
        });
        expect(overflow, `Expected no horizontal overflow on ${route} at ${viewport.width}px`).toBe(false);
      }
    }
  });
});
