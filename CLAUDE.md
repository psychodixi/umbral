# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Quick Start

```bash
npm run dev        # Start dev server (localhost:3000)
npm run build      # Production build
```

**Note:** Node.js 24+ is required. If npm is not in PATH, use:
```powershell
$env:Path = "C:\Program Files\nodejs;$env:APPDATA\npm;" + $env:Path
```

## Architecture

### Headless Commerce Design

The app decouples the storefront UI from data sources via a **`CommerceProvider`** interface (`src/lib/commerce/provider.ts`):

- **Today:** `MockProvider` supplies simulated products/orders/inventory (6 products, 127 orders over 30 days)
- **Tomorrow:** `ShopifyProvider` will replace it via Shopify Storefront API — **UI code stays unchanged**

All commerce methods go through `getCommerce()` in `src/lib/commerce/index.ts`. Components import types and call this function.

### Folder Structure

```
src/
  app/                         # Next.js App Router
    (store)/                   # Public storefront (layout groups for clean routing)
      page.tsx                 # Home, /productos, /productos/[handle]
    admin/                     # Admin panel (no auth yet — backlog)
      page.tsx                 # /admin: dashboard, /admin/pedidos, /admin/productos
  components/
    store/                     # Header, Footer, ProductCard, CartDrawer, ShopTheLook,
                                # ProductGallery, NotifyMeButton, Rating, Reveal,
                                # WhatsAppButton + cart-context
    admin/                     # Sidebar, StatCard, StatusBadge, SalesChart
  lib/
    commerce/
      types.ts                 # Shopify-compatible types (Product, Order, Availability, etc.)
      provider.ts              # CommerceProvider interface
      mock/                    # Mock implementation (catalog, orders, PRNG seeded)
    brand.ts                   # Centralized branding (name, tagline, contacts, whatsapp)
    format.ts                  # CLP formatter, date helpers
public/photos/                 # Lifestyle photos (Unsplash, license-free) — swap for
                                # supplier/real photos when import arrives (Sprint 4)
```

### Key Abstractions

**`Cart` Context** (`components/store/cart-context.tsx`): Client-side cart state (lines, subtotal, drawer open/close). Not persisted — resets on page reload (demo only).

**`Availability`** (`lib/commerce/types.ts`): `"disponible" | "agotado" | "proximamente"` — the scarcity mechanic Nani asked for. "Agotado" = sold out (social proof), "proximamente" = generates anticipation. Both render a **`NotifyMeButton`** (`components/store/NotifyMeButton.tsx`) that opens a modal, captures an email, and stores it in `localStorage` under key `umbral-avisame` (demo only — in production this connects to a Shopify back-in-stock app).

**`SalesChart`** (`components/admin/SalesChart.tsx`): SVG chart with crosshair + tooltip. Computes nice y-axis steps (`niceStep` function) so tick labels read as round numbers (e.g., $100K, $200K).

**Mock Order Generation** (`lib/commerce/mock/orders.ts`): `mulberry32` PRNG with seed `20260708` ensures deterministic data across deploys. 30 days of data with tendencies (weekend spike, growth toward present). Orders only pull from `sellable` products (`availability !== "proximamente"`).

**`Reveal`** (`components/store/Reveal.tsx`): IntersectionObserver-based scroll-reveal wrapper (`.reveal` / `.is-visible` classes in `globals.css`). Wraps home/product sections for the fade-up-on-scroll effect.

**`ShopTheLook`** (`components/store/ShopTheLook.tsx`): Lifestyle photo with hover/focus hotspots (`{ handle, x%, y% }`) linking to products — used on the home page.

## Design Notes

**Aesthetic:** "Cálido premium hogar" — warm earth tones (clay #b0532c, sage #75806b), Fraunces serif for display, Inter sans. Deliberately not a generic Shopify template.

**Redesign (Sprint 2, branch `redesign-home`):** Nani's feedback after seeing the v0.1 demo was "more modern + real photos." Reference she liked most: santuhome.com (lifestyle photography, shop-the-look, tienda-física feel). The home hero was rebuilt to pass a "5–10 second test" — value prop, featured product with price/rating, and a CTA all visible without scrolling, especially on mobile. **Full plan/context:** `docs` folder has none yet; see git log on `redesign-home` and Notion épica "Demo tienda" Sprint 2 for the full rationale.

**Inventory:** Six products; three `disponible`, one `agotado` (cajonera — sold out, social proof), two `proximamente` (difusor, barra magnética). See `Availability` above.

**Admin Trazabilidad:** Order detail page shows SKU + supplier for each line item — **for future reclamos handling** (customer reports defect, admin looks up supplier, origin, cost).

**Stock Alerts:** Inventory page flags items below `criticalThreshold` in red. Resumen page shows count of critical items.

## Deployment

**Production URL:** https://umbral-demo.vercel.app (public, no login) — currently serves **v0.1-demo** (tag), the version Nani already approved. Do **not** `vercel --prod` from `redesign-home` until Nani reviews and approves the redesign.

**Preview deploys** (`vercel --yes`, no `--prod`) are protected by Vercel SSO by default — only accessible when logged into the Vercel account (`psychodixi`), not shareable via plain link. To share a preview with Nani without her needing a Vercel login, either disable "Deployment Protection" for the project in the Vercel dashboard, or just promote to production once approved.

**To redeploy after changes:**
```powershell
$env:Path = "C:\Program Files\nodejs;$env:APPDATA\npm;" + $env:Path
cd "C:\Claude Code\Proyecto Serio Nani"
vercel --yes          # preview deploy (safe, doesn't touch production)
vercel --prod --yes   # promotes to the live production URL
```

## Git Workflow

- `main` = always the last Nani-approved stable version. Tagged at each milestone (`v0.1-demo` = initial approved demo).
- Big visual/feature changes happen on a feature branch (e.g. `redesign-home`), pushed to GitHub, deployed as a Vercel preview for internal review — merge to `main` (and tag, e.g. `v0.2-redesign`) only after Nani approves.
- Commits + pushes happen automatically at the end of a work session (no need to ask each time) — see project memory `feedback_flujo-git-github` for the full agreement. Claude keeps this CLAUDE.md updated as part of that same commit when architecture changes.
- Repo: `https://github.com/psychodixi/umbral` (private). `.mcp.json` (contains API keys, e.g. 21st.dev) is gitignored — never committed.

## Methodology

**SCRUM in Notion:** See [SCRUM — Proyecto Serio Nani](https://app.notion.com/p/39728b7e1e388131a14be2cbab6845b3) in the Proyecto Serio Nani workspace. Product Backlog database with views: "Tablero Sprint" (Kanban by Estado), "Backlog priorizado" (table sorted by Prioridad).

- **Roles:** Nani = Product Owner, Máximo = Dev/Scrum Master
- **Sprints:** 1 week
- **Ceremony:** Weekly 15–30 min meeting (Review + Planning combined)

## Future Phases (Backlog)

1. **Integration Shopify** (Sprint 2): Create store, wire Storefront API, add Webpay/MercadoPago checkout
2. **Boletas SII** (Sprint 3): Evaluate e-invoice apps (Bsale, OpenFactura, Relbase), auto-emit per sale
3. **Shipping labels** (Sprint 3–4): Starken/BlueExpress integration, tracking in admin
4. **WMS Bodega** (Future): Separate inventory system for warehouse (scan barcodes, location tracking) — **not mixed with CRM**
5. **Marketing** (Sprint 3): AI-generated product videos

## Brand Configuration

To rename "Umbral" project-wide: edit `src/lib/brand.ts`. Every string (brand name, tagline, email, social) is defined there.

## Currency & Locale

All monetary values are **CLP** (Chilean pesos), formatted via `formatCLP()`. Dates use `es-CL` locale. See `src/lib/format.ts`.
