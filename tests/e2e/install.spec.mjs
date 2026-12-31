import { expect, test } from '@playwright/test';

test.describe('Download & Install section (#install)', () => {
  test('renders Linux tab by default on / with AUR, AppImage, and tarball links', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/');

    const installSection = page.locator('#install');
    await expect(installSection).toBeVisible();

    const linuxTab = installSection.getByRole('tab', { name: /Linux/i });
    const macosTab = installSection.getByRole('tab', { name: /macOS/i });

    await expect(linuxTab).toHaveAttribute('aria-selected', 'true');
    await expect(macosTab).toHaveAttribute('aria-selected', 'false');

    const linuxPanel = installSection.getByTestId('install-panel-linux');
    await expect(linuxPanel).toBeVisible();
    await expect(linuxPanel).toContainText('paru -S omawarden-app-bin');
    await expect(linuxPanel).toContainText('yay -S omawarden-app-bin');
    await expect(linuxPanel).toContainText('AppImage');
    await expect(linuxPanel).toContainText('x86_64');
    await expect(linuxPanel).toContainText('aarch64');
    await expect(linuxPanel).toContainText('.tar.gz');
    await expect(linuxPanel).toContainText('v0.8.0');

    const releaseLinks = linuxPanel.locator('a[href="https://github.com/omawarden/omawarden-app/releases/latest"]');
    expect(await releaseLinks.count()).toBeGreaterThanOrEqual(2);

    await expect(linuxPanel.getByTestId('copy-appimage')).toBeVisible();
    await expect(linuxPanel.getByTestId('copy-tarball')).toBeVisible();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('switches to macOS tab on / and shows .dmg installers with xattr guidance and source build fallback', async ({ page }) => {
    await page.goto('/');

    const installSection = page.locator('#install');
    const linuxTab = installSection.getByRole('tab', { name: /Linux/i });
    const macosTab = installSection.getByRole('tab', { name: /macOS/i });

    await macosTab.click();

    await expect(macosTab).toHaveAttribute('aria-selected', 'true');
    await expect(linuxTab).toHaveAttribute('aria-selected', 'false');

    const macosPanel = installSection.getByTestId('install-panel-macos');
    await expect(macosPanel).toBeVisible();
    await expect(installSection.getByTestId('install-panel-linux')).toBeHidden();

    await expect(macosPanel).toContainText('Disk Image (.dmg)');
    await expect(macosPanel).toContainText('v0.8.0');
    await expect(macosPanel).toContainText('xattr -cr /Applications/Omawarden.app');
    await expect(macosPanel.getByTestId('copy-macos-xattr')).toBeVisible();
    await expect(macosPanel).toContainText('Build from source (macOS 14+)');
    await expect(macosPanel).toContainText('xcode-select --install');
    await expect(macosPanel).toContainText('Rust');
    await expect(macosPanel).toContainText('nsh');
    await expect(
      macosPanel.locator('a[href="https://github.com/omawarden/omawarden-app#prerequisites"]')
    ).toBeVisible();

    const dmgLinks = macosPanel.locator('a[href$=".dmg"]');
    expect(await dmgLinks.count()).toBe(2);
  });

  test('auto-selects macOS tab when platform/userAgent is macOS', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'platform', {
        get: () => 'MacIntel',
      });
      Object.defineProperty(navigator, 'userAgent', {
        get: () => 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/537.36',
      });
    });

    await page.goto('/');

    const installSection = page.locator('#install');
    await expect(installSection.getByRole('tab', { name: /macOS/i })).toHaveAttribute('aria-selected', 'true');
    await expect(installSection.getByTestId('install-panel-macos')).toBeVisible();
    await expect(installSection.getByTestId('install-panel-linux')).toBeHidden();
  });

  test('renders localized install section on /zh/ with glossary terms kept in English and working tabs', async ({ page }) => {
    await page.goto('/zh/');

    const installSection = page.locator('#install');
    await expect(installSection).toBeVisible();
    await expect(installSection).toContainText('Omawarden App');

    const linuxPanel = installSection.getByTestId('install-panel-linux');
    await expect(linuxPanel).toBeVisible();
    await expect(linuxPanel).toContainText('paru -S omawarden-app-bin');
    await expect(linuxPanel).toContainText('AppImage');
    await expect(linuxPanel).toContainText('.tar.gz');

    await installSection.getByRole('tab', { name: /macOS/i }).click();
    const macosPanel = installSection.getByTestId('install-panel-macos');
    await expect(macosPanel).toBeVisible();
    await expect(macosPanel).toContainText('磁盘映像 (.dmg)');
    await expect(macosPanel).toContainText('xattr -cr /Applications/Omawarden.app');
    await expect(macosPanel).toContainText('从源码构建');
    await expect(macosPanel).toContainText('macOS 14+');
    await expect(macosPanel).toContainText('xcode-select --install');
    expect(await macosPanel.locator('a[href$=".dmg"]').count()).toBe(2);
  });

  test('copy button copies exact command and shows visual copied feedback', async ({ page }) => {
    await page.addInitScript(() => {
      window.__copiedText = null;
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (text) => {
            window.__copiedText = text;
          },
        },
        configurable: true,
      });
    });

    await page.goto('/');

    const installSection = page.locator('#install');
    const copyParuBtn = installSection.getByTestId('copy-aur-paru');
    await expect(copyParuBtn).toBeVisible();
    await expect(copyParuBtn).toContainText('Copy');

    await copyParuBtn.click();

    const copiedText = await page.evaluate(() => window.__copiedText);
    expect(copiedText).toBe('paru -S omawarden-app-bin');
    await expect(copyParuBtn).toHaveAttribute('data-copied', 'true');
    await expect(copyParuBtn).toContainText('Copied');

    const copyAppImageBtn = installSection.getByTestId('copy-appimage');
    await copyAppImageBtn.click();
    expect(await page.evaluate(() => window.__copiedText)).toContain('chmod +x');
    await expect(copyAppImageBtn).toHaveAttribute('data-copied', 'true');

    const copyTarballBtn = installSection.getByTestId('copy-tarball');
    await copyTarballBtn.click();
    expect(await page.evaluate(() => window.__copiedText)).toContain('tar -xzf');
    await expect(copyTarballBtn).toHaveAttribute('data-copied', 'true');
  });
});
