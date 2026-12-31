import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const distDir = resolve(process.cwd(), 'dist');

function readDist(relativePath) {
  const fullPath = resolve(distDir, relativePath);
  assert.ok(existsSync(fullPath), `Expected ${relativePath} to exist in dist/`);
  return readFileSync(fullPath, 'utf8');
}

test('dist/CNAME contains omawarden.icyleaf.com', () => {
  const cname = readDist('CNAME').trim();
  assert.equal(cname, 'omawarden.icyleaf.com');
});

test('dist/index.html has English lang, canonical, and hreflang tags', () => {
  const html = readDist('index.html');
  assert.match(html, /<html[^>]*\blang="en"/);
  assert.match(html, /<link[^>]*rel="canonical"[^>]*href="https:\/\/omawarden\.icyleaf\.com\/"/);
  assert.match(html, /<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*href="https:\/\/omawarden\.icyleaf\.com\/"/);
  assert.match(html, /<link[^>]*rel="alternate"[^>]*hreflang="zh-CN"[^>]*href="https:\/\/omawarden\.icyleaf\.com\/zh\/"/);
  assert.match(html, /<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*href="https:\/\/omawarden\.icyleaf\.com\/"/);
  assert.match(html, /Omawarden App/);
});

test('dist/zh/index.html has zh-CN lang, canonical, hreflang tags, and untranslated glossary terms', () => {
  const html = readDist('zh/index.html');
  assert.match(html, /<html[^>]*\blang="zh-CN"/);
  assert.match(html, /<link[^>]*rel="canonical"[^>]*href="https:\/\/omawarden\.icyleaf\.com\/zh\/"/);
  assert.match(html, /<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*href="https:\/\/omawarden\.icyleaf\.com\/"/);
  assert.match(html, /<link[^>]*rel="alternate"[^>]*hreflang="zh-CN"[^>]*href="https:\/\/omawarden\.icyleaf\.com\/zh\/"/);
  assert.match(html, /<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*href="https:\/\/omawarden\.icyleaf\.com\/"/);
  assert.match(html, /Omawarden App/);
  assert.match(html, /Omawarden Engine/);
});

test('dist/index.html and dist/zh/index.html include #features capabilities section with glossary terms', () => {
  for (const file of ['index.html', 'zh/index.html']) {
    const html = readDist(file);
    assert.match(html, /id="features"/);
    assert.match(html, /TOTP/);
    assert.match(html, /EFF Diceware/);
    assert.match(html, /SSH Key/);
    assert.match(html, /Quick Unlock/);
    assert.match(html, /Clipboard Guard/);
    assert.match(html, /Tokyo Night/);
    assert.match(html, /Catppuccin Latte/);
  }
});

test('dist/index.html and dist/zh/index.html include #architecture ecosystem section with canonical terms', () => {
  for (const file of ['index.html', 'zh/index.html']) {
    const html = readDist(file);
    assert.match(html, /id="architecture"/);
    assert.match(html, /TSX UI/);
    assert.match(html, /OmawardenBridge/);
    assert.match(html, /Omawarden Engine/);
    assert.match(html, /Unix socket/);
    assert.match(html, /Omawarden Engine daemon/);
    assert.match(html, /Omawarden App/);
    assert.match(html, /Omawarden CLI/);
    assert.match(html, /Overlay/);
    assert.match(html, /omarchy-bitwarden-plugin/);
  }
});

test('dist/index.html and dist/zh/index.html include Footer with copyright', () => {
  for (const file of ['index.html', 'zh/index.html']) {
    const html = readDist(file);
    const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/);
    assert.ok(footerMatch, `Expected footer in ${file}`);
    assert.match(footerMatch[0], /data-testid="site-footer"/);
    assert.doesNotMatch(footerMatch[0], /Early-stage|早期阶段/);
    assert.match(footerMatch[0], /© 2026 Omawarden/);
  }
});

test('dist/ includes crisp SVG favicon and OG social image assets', () => {
  const favicon = readDist('favicon.svg');
  assert.match(favicon, /<svg[^>]*viewBox=/);

  const ogImage = readDist('og-image.svg');
  assert.match(ogImage, /<svg[^>]*viewBox="0 0 1200 630"/);
  assert.match(ogImage, /Omawarden/);
});

test('dist/index.html and dist/zh/index.html include favicon, OpenGraph, and Twitter Card metadata', () => {
  const locales = [
    {
      file: 'index.html',
      url: 'https://omawarden.icyleaf.com/',
      ogLocale: 'en_US',
      ogAlternate: 'zh_CN',
    },
    {
      file: 'zh/index.html',
      url: 'https://omawarden.icyleaf.com/zh/',
      ogLocale: 'zh_CN',
      ogAlternate: 'en_US',
    },
  ];

  for (const { file, url, ogLocale, ogAlternate } of locales) {
    const html = readDist(file);
    assert.match(html, /<link[^>]*rel="icon"[^>]*type="image\/svg\+xml"[^>]*href="\/favicon\.svg"/);
    assert.match(html, /<meta[^>]*property="og:type"[^>]*content="website"/);
    assert.match(html, /<meta[^>]*property="og:site_name"[^>]*content="Omawarden"/);
    assert.match(html, new RegExp(`<meta[^>]*property="og:url"[^>]*content="${url.replaceAll('/', '\\/')}"`));
    assert.match(html, new RegExp(`<meta[^>]*property="og:locale"[^>]*content="${ogLocale}"`));
    assert.match(html, new RegExp(`<meta[^>]*property="og:locale:alternate"[^>]*content="${ogAlternate}"`));
    assert.match(html, /<meta[^>]*property="og:title"[^>]*content="[^"]*Omawarden[^"]*"/);
    assert.match(html, /<meta[^>]*property="og:description"[^>]*content="[^"]+"/);
    assert.match(html, /<meta[^>]*name="robots"[^>]*content="index, follow"/);
    assert.match(html, /<meta[^>]*name="keywords"[^>]*content="[^"]*Omawarden[^"]*"/);
    assert.match(html, /<meta[^>]*property="og:image"[^>]*content="https:\/\/omawarden\.icyleaf\.com\/og-image\.png"/);
    assert.match(html, /<meta[^>]*property="og:image:width"[^>]*content="1200"/);
    assert.match(html, /<meta[^>]*property="og:image:height"[^>]*content="630"/);
    assert.match(html, /<meta[^>]*name="twitter:card"[^>]*content="summary_large_image"/);
    assert.match(html, /<meta[^>]*name="twitter:title"[^>]*content="[^"]*Omawarden[^"]*"/);
    assert.match(html, /<meta[^>]*name="twitter:description"[^>]*content="[^"]+"/);
    assert.match(html, /<meta[^>]*name="twitter:image"[^>]*content="https:\/\/omawarden\.icyleaf\.com\/og-image\.png"/);
    assert.match(html, /<script type="application\/ld\+json">[\s\S]*"SoftwareApplication"[\s\S]*<\/script>/);
  }

  const robots = readDist('robots.txt');
  assert.match(robots, /Sitemap: https:\/\/omawarden\.icyleaf\.com\/sitemap\.xml/);
  const sitemap = readDist('sitemap.xml');
  assert.match(sitemap, /https:\/\/omawarden\.icyleaf\.com\//);
  assert.match(sitemap, /https:\/\/omawarden\.icyleaf\.com\/zh\//);
});

function collectHtmlFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results;
}

test('all internal href and src attributes in dist/**/*.html resolve to files in dist/', () => {
  const htmlFiles = collectHtmlFiles(distDir);
  assert.ok(htmlFiles.length >= 2, 'Expected at least 2 built HTML files in dist/');

  const attrRegex = /\b(?:href|src)="([^"]+)"/g;
  for (const htmlFile of htmlFiles) {
    const html = readFileSync(htmlFile, 'utf8');
    let match;
    while ((match = attrRegex.exec(html)) !== null) {
      const target = match[1];
      if (
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('mailto:') ||
        target.startsWith('tel:') ||
        target.startsWith('#') ||
        target.startsWith('data:')
      ) {
        continue;
      }

      const cleanPath = target.split('#')[0].split('?')[0];
      if (!cleanPath) continue;

      const relative = cleanPath.startsWith('/') ? cleanPath.slice(1) : cleanPath;
      const candidate = resolve(distDir, relative);
      const indexCandidate = cleanPath.endsWith('/')
        ? resolve(distDir, relative, 'index.html')
        : resolve(distDir, relative, 'index.html');

      const exists =
        (existsSync(candidate) && !readdirSyncSafeIsDir(candidate)) || existsSync(indexCandidate);
      assert.ok(
        exists,
        `Broken internal reference "${target}" in ${htmlFile} (checked ${candidate} and ${indexCandidate})`,
      );
    }
  }
});

function readdirSyncSafeIsDir(p) {
  try {
    readdirSync(p);
    return true;
  } catch {
    return false;
  }
}

test('Footer omits duplicate Open-Source Repositories block and Ecosystem holds the 3 product repo links', () => {
  const expectedRepos = [
    'https://github.com/omawarden/omawarden-app',
    'https://github.com/omawarden/omawarden',
    'https://github.com/omawarden/omarchy-bitwarden-plugin',
  ];

  for (const file of ['index.html', 'zh/index.html']) {
    const html = readDist(file);
    const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/);
    assert.ok(footerMatch, `Expected footer in ${file}`);
    assert.doesNotMatch(footerMatch[0], /Open-Source Repositories|开源仓库/);

    const archMatch = html.match(/<section[^>]*id="architecture"[\s\S]*?<\/section>/);
    assert.ok(archMatch, `Expected #architecture section in ${file}`);
    for (const url of expectedRepos) {
      assert.ok(archMatch[0].includes(`href="${url}"`), `Expected #architecture in ${file} to link to ${url}`);
    }
    assert.doesNotMatch(archMatch[0], /Omawarden Docs &amp; Specs/);
  }
});

test('Comparison section (#comparison) compares Omawarden App with official Bitwarden app on / and /zh/', () => {
  for (const file of ['index.html', 'zh/index.html']) {
    const html = readDist(file);
    const cmpMatch = html.match(/<section[^>]*id="comparison"[\s\S]*?<\/section>/);
    assert.ok(cmpMatch, `Expected #comparison section in ${file}`);
    assert.match(cmpMatch[0], /Omawarden App/);
    assert.match(cmpMatch[0], /Bitwarden/);
    assert.match(cmpMatch[0], /Electron|GTK 4|AppKit/);
  }
});

test('Hero preview faithfully mirrors real omawarden-app shell structure', () => {
  for (const file of ['index.html', 'zh/index.html']) {
    const html = readDist(file);
    assert.match(html, /Vault Items/);
    assert.match(html, /Engine 0\.22\.0/);
    assert.match(html, /Secure Notes/);
    assert.match(html, /Identities/);
    assert.match(html, /Actions/);
    assert.match(html, /Generate/);
    assert.match(html, /Settings/);
    assert.match(html, /Corporate Expense Card/);
    assert.match(html, /Personal Identity/);
    assert.match(html, /Recovery Codes — Infra/);
  }
});

test('dist/index.html and dist/zh/index.html include Microsoft Clarity analytics with localhost and privacy guards', () => {
  for (const file of ['index.html', 'zh/index.html']) {
    const html = readDist(file);
    assert.match(html, /https:\/\/www\.clarity\.ms\/tag\//);
    assert.match(html, /101h4dsat10/);
    assert.match(html, /doNotTrack/);
    assert.match(html, /globalPrivacyControl/);
  }
});
