# AdoptaME Store and Product Image Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task by task. Steps use checkbox syntax for tracking.

**Goal:** Put the AdoptaME shop directly in view and refresh its product galleries with two cap-free shirt images for each of the 12 dogs plus the real merchandise photos supplied by the user.

**Architecture:** Keep the existing React/Tailwind shop and shared product query. Add versioned, optimized local assets; select the replacement image galleries by stable product slug so public product cards and detail dialogs use the refreshed images without changing inventory, prices, order behavior, or the database. Remove the large store hero and collection intro while retaining an accessible page heading and existing shop controls.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, existing `ResilientImage`/shadcn-style local components, built-in ImageGen, optimized JPEG assets.

**Spec:** User request in this conversation, 2026-12-06, with the 10 attached product reference photos in `D:\Adoptame\Recursos`.

## Global Constraints

- Preserve the 12 existing dog-specific shirt artworks and their dog associations.
- Produce exactly two shirt images for each design: folded and fully extended floating mockup; show no cap in either image.
- Keep user supplied original photos unchanged; use optimized project copies for the shop.
- Retain current product data, availability, pricing, order flow, site navigation, and responsive/accessibility behavior.
- Keep original assets; write new files under a dated product asset directory.
- Do not add a UI dependency when current controls already support this layout.

## Review Focus

- A product missing from the database must not make the image override break the remaining shop.
- The grouped shirt card and the selected dog design must each show the correct two-image gallery.
- All asset paths must work with the app's configured base URL and GitHub Pages routes.
- The first viewport on narrow and wide screens must show useful shop controls/products without the old oversized hero.
- Existing reduced-motion, keyboard, and screen-reader behavior must remain intact.

---

### Task 1: Create refreshed merchandise image assets

**Files:**
- Create: `public/brand/merch/dogs-2026-12-06/{dog-slug}-{doblada,mockup}.jpg`
- Create: `public/brand/merch/reales-2026-12-06/{photo-name}.jpg`
- Create: `docs/merchandise-images-2026-12-06.md`
- Modify: none

**Interfaces:**
- Produces: 24 dog-shirt assets (two for each existing dog slug) and optimized copies of the supplied product photos for the tomatodo, tote bag, generic shirt, towel, and pañuelo.

- [x] Generate one folded cream shirt and one fully extended floating cream shirt per existing design, using its current product image as the reference; preserve the dog illustration and AdoptaME artwork, exclude caps and unrelated props.
- [x] Prepare optimized, correctly oriented copies of the user's real product photographs for the public catalog while leaving source photographs untouched.
- [x] Inspect all final assets visually for the correct dog, garment form, no cap, usable framing, and no missing files.

### Task 2: Use the refreshed galleries in public product data

**Files:**
- Create: `src/lib/storeProductImages.ts`
- Modify: `src/hooks/useStoreProducts.ts`

**Interfaces:**
- Produces: `getStoreProductGallery(slug: string): string[] | null`, returning local asset paths for refreshed products or `null` when the slug has no override.

- [x] Use the local gallery override for `camiseta-{dog}`, `camiseta-adoptame`, `termo-huellas`, `tote-bag-adoptame`, `manta-abrazos`, and `panuelo-me-eligieron`; retain remote images for unlisted products.

### Task 3: Make the product catalog the first visible store content

**Files:**
- Modify: `src/components/public/StorePage.tsx`

**Interfaces:**
- Consumes: the shared `MerchandiseProduct` galleries produced by Task 2.

- [x] Remove the two large introductory sections and tighten the shop section's top spacing; keep a screen-reader heading and all catalog controls.
- [x] Build the app and inspect the store's first viewport and product galleries at desktop and mobile widths.
