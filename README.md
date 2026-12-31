# omawarden/website

Official product launch website for **Omawarden** and **Omawarden App**, live at [https://omawarden.icyleaf.com](https://omawarden.icyleaf.com).

## Stack

- **Framework**: [Astro](https://astro.build/) (static output)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Runtime / Package Manager**: [Bun](https://bun.sh/)
- **Testing**: `bun test` (build-output contract tests) + [Playwright](https://playwright.dev/) (E2E)
- **Hosting**: GitHub Pages (`.github/workflows/deploy.yml`, custom domain via `public/CNAME`)

## Features

- **Bilingual (`/` & `/zh/`)**: English at root `/` and Simplified Chinese at `/zh/` with `canonical`, `hreflang`, and `sitemap.xml`.
- **Dual Theme**: **Tokyo Night Dark** (default) and **Catppuccin Latte Light** with pre-paint `localStorage` persistence.
- **Interactive Omawarden App Preview**: Mirrors `VaultWorkspace` (`NavSidebar`, `SearchHeader`, `CategoryTabBar`, `VaultItemList`, `ItemInspector`, `FooterBar`) across all 5 cipher types (`Login` with Live TOTP, `SSH Key`, `Card`, `Identity`, `Secure Note`).
- **OS-Aware Install**: Linux (`AUR`, `AppImage`, `.tar.gz`) and macOS (*Build from source (macOS 14+)*) tabs with one-click copy.
- **Benchmarks & Ecosystem**: Interactive memory/process ramp and scaling charts comparing **Omawarden App** against **Bitwarden Desktop**, plus **Omawarden Engine**, **Omawarden CLI**, and **Overlay** architecture.
- **SEO & Social Previews**: `1200x630` PNG social card (`public/og-image.png`), SVG favicon, OpenGraph / Twitter Card tags, `SoftwareApplication` JSON-LD, and `public/robots.txt`.

## Development

```sh
bun install
bun run dev       # start local dev server
bun run build     # build static site to dist/
bun run preview   # preview built dist/ locally
```

## Verification

```sh
bun run test:contract   # verify dist/ static output, links, SEO, and glossary terms
bun run test:e2e        # run Playwright E2E suite (desktop & mobile, EN & 中文)
bun run test            # run both contract and E2E suites
```

## Omawarden Ecosystem

- [`omawarden/omawarden-app`](https://github.com/omawarden/omawarden-app) — **Omawarden App** (GTK 4 / AppKit desktop client)
- [`omawarden/omawarden`](https://github.com/omawarden/omawarden) — **Omawarden Engine** & **Omawarden CLI**
- [`omawarden/omarchy-bitwarden-plugin`](https://github.com/omawarden/omarchy-bitwarden-plugin) — **Overlay** (Omarchy Shell QML window)
- [`omawarden/home`](https://github.com/omawarden/home) — Org-wide specs, ADRs, benchmarks, and domain glossary
