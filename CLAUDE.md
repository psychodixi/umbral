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
    store/                     # Header, Footer, ProductCard, CartDrawer + cart-context
    admin/                     # Sidebar, StatCard, StatusBadge, SalesChart
  lib/
    commerce/
      types.ts                 # Shopify-compatible types (Product, Order, etc.)
      provider.ts              # CommerceProvider interface
      mock/                    # Mock implementation (catalog, orders, PRNG seeded)
    brand.ts                   # Centralized branding (name, tagline, contacts)
    format.ts                  # CLP formatter, date helpers
```

### Key Abstractions

**`Cart` Context** (`components/store/cart-context.tsx`): Client-side cart state (lines, subtotal, drawer open/close). Not persisted — resets on page reload (demo only).

**`SalesChart`** (`components/admin/SalesChart.tsx`): SVG chart with crosshair + tooltip. Computes nice y-axis steps (`niceStep` function) so tick labels read as round numbers (e.g., $100K, $200K).

**Mock Order Generation** (`lib/commerce/mock/orders.ts`): `mulberry32` PRNG with seed `20260708` ensures deterministic data across deploys. 30 days of data with tendencies (weekend spike, growth toward present).

## Design Notes

**Aesthetic:** "Cálido premium hogar" — warm earth tones (clay #b0532c, sage #75806b), Fraunces serif for display, Inter sans. Deliberately not a generic Shopify template.

**Inventory:** Six products; three available for sale (organizer giratorio, closet organizers, pet dispenser), three "próximamente" (coming soon) to let Nani test customer interest signals.

**Admin Trazabilidad:** Order detail page shows SKU + supplier for each line item — **for future reclamos handling** (customer reports defect, admin looks up supplier, origin, cost).

**Stock Alerts:** Inventory page flags items below `criticalThreshold` in red. Resumen page shows count of critical items.

## Deployment

**Live URL:** https://umbral-demo.vercel.app (public, no login)

**To redeploy after changes:**
```powershell
$env:Path = "C:\Program Files\nodejs;$env:APPDATA\npm;" + $env:Path
cd "C:\Claude Code\Proyecto Serio Nani"
vercel --prod --yes
```

Vercel is configured to auto-detect Next.js. Each deploy is production-ready (full build, static export where possible).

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
