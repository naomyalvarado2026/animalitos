# AdoptaME Full Pending Changes and Storefront Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrate the approved storefront polish with every tracked and untracked change pending in the initial checkout, then publish the complete reviewed snapshot and verify its production deployment.

**Architecture:** Keep the current React/Tailwind store, shared product queries, accessible dialogs, administration, and Android workflows. Reconcile the initial checkout with the latest `origin/main`, preserve the local Max-shirt commit, incorporate every pending file, and verify the resulting full repository state. Make curated local galleries authoritative; retain proposal, live-order, donation, adoption, and finance privacy semantics.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Lucide, existing `AccessibleDialog`, Node's built-in test runner, existing TypeScript compiler.

**Spec:** `docs/superpowers/specs/2026-12-06-storefront-polish-design.md`

## Global Constraints

- Include all tracked and untracked project changes present in the initial checkout, including public experiences, administration, Android, dependencies, tests, documentation, and campaign/merchandise assets.
- Preserve the current order path for live products and the inquiry path for proposals; do not add checkout or payment behavior.
- Curated local galleries override catalog and variant images; unlisted products retain their existing database gallery behavior.
- Keep source images, dog-to-design associations, prices, variants, and proposal-validation copy intact.
- Preserve the existing stack, brand tokens, and Poppins typography. Keep dependencies already present in the authorized package snapshot; review their license and impact.
- Exclude ignored local state, environment files, credentials, build output, and caches. Preserve the original checkout.
- Reconcile with the latest remote `main` without discarding the local Max-shirt commit or any pending source file.
- Publish after tests, typecheck, lint, production build, security review, and responsive review; report actual Pages and Android workflow states.

## Execution Workspace

The initial checkout was on local `main` at `87b8aaabfd65aa076a580f2d5dcd23f24679c3f3` with pending tracked and untracked changes. The worktree `codex/animalitos-publish-all` preserves that base commit and has been reconciled with the fetched remote `main` at `f52df2c181384e538d986907a0503add12422c4f`. Transfer the complete initial tracked/untracked snapshot, retain remote changes already present, and resolve overlaps by preserving both the latest remote behavior and unique local intent. The initial checkout remains untouched.

## Review Focus

- A curated product must show exactly its approved local image list even when the database or a selected variant has another image; pin the final list and fallback rules in Task 1 tests.
- A product slug with no override must continue using its current database gallery and selected variant image; pin this behavior in Task 1 tests.
- Each per-dog shirt must retain its own two matching designs; assert the dynamic dog-slug mapping in Task 1 tests.
- At 390 px, catalog controls and product dialog must fit without horizontal overflow; inspect both widths in Task 2 browser review.
- Keyboard navigation, Escape close, reduced-motion behavior, live-product ordering, and proposal inquiry copy must remain intact; inspect these flows in Task 2 browser review.

---

### Task 1: Curate authoritative storefront image galleries

**Files:**
- Create: `tests/store-product-images.test.mjs`
- Create: `src/lib/storeProductImages.ts`
- Modify: `src/hooks/useStoreProducts.ts`
- Modify: `src/components/public/ProductDetailDialog.tsx`
- Add: `public/brand/merch/dogs-2026-12-06/`, `public/brand/merch/generadas-2026-12-06/`, `public/brand/merch/reales-2026-12-06/`
- Add: `docs/merchandise-images-2026-12-06.md`

**Interfaces:**
- `getStoreProductGallery(slug: string): string[] | null` returns a fresh ordered local gallery for curated products and `null` for unlisted products.
- `getProductDetailGalleryImages(slug: string, galleryImages: readonly string[], variantImage: string | null | undefined, includeVariantImage: boolean): string[]` returns the authoritative curated gallery when one exists; otherwise it preserves the product's existing gallery and optional variant-image behavior, deduplicated in display order.
- `useStoreProducts()` consumes `getStoreProductGallery()` for card and detail product data.

- [ ] **Step 1: Write the gallery contract test first** in `tests/store-product-images.test.mjs`. Load `storeProductImages.ts` through the already-installed TypeScript `transpileModule` API and import the emitted ESM from a `data:` URL. Assert exact ordered galleries for `camiseta-adoptame`, `termo-huellas`, `tote-bag-adoptame`, `manta-abrazos`, `panuelo-me-eligieron`, `buzo-manada`, `gorra-adoptame`, and one representative dog slug; assert every referenced local asset exists. Assert that curated results exclude database/variant fallbacks, and that an unknown slug returns `null` and preserves those fallbacks.

- [ ] **Step 2: Run the new test before implementation.**

Run: `node --test tests/store-product-images.test.mjs`  
Expected: FAIL because the current mapping still contains marked images, lacks the hoodie/cap overrides, and lacks the authoritative detail-gallery helper.

- [ ] **Step 3: Implement the exact approved gallery map** in `src/lib/storeProductImages.ts`:
  - `camiseta-adoptame`: `camiseta-doblada.jpg`, `camiseta-mockup.jpg`.
  - `termo-huellas`: `tomatodo-estudio.jpg`, `tomatodo-ambiente.jpg`.
  - `tote-bag-adoptame`: `bolso-estudio.jpg`, `bolso-ambiente.jpg`.
  - `manta-abrazos`: `toalla-doblada.jpg`, `toalla-en-uso.jpg`.
  - `panuelo-me-eligieron`: `panuelo-estudio.jpg`, `panuelo-en-perro.jpg`.
  - `buzo-manada`: `/brand/merch/buzo-render-960.webp` only.
  - `gorra-adoptame`: `/brand/merch/gorra-render-960.webp` and `/brand/merch/gorra-coral-render-960.webp`; both show the cap, and the shirt image is excluded.
  - Keep all 12 dog shirt slugs mapped to their existing pair of 2026-12-06 images.

- [ ] **Step 4: Make curated galleries authoritative** in `useStoreProducts.ts` and `ProductDetailDialog.tsx`. Keep the current database normalization for products with no override. When a curated gallery exists, do not append `gallery_urls`, `image_url`, or `variant.image` to it. Preserve variant selection and price behavior; the cap's two local cap images cover its proposed color views.

- [ ] **Step 5: Run the contract test and typecheck.**

Run: `node --test tests/store-product-images.test.mjs`  
Expected: PASS with every expected image path and fallback behavior asserted.

Run: `npm run typecheck`  
Expected: PASS with no TypeScript errors.

- [ ] **Step 6: Commit Task 1** with the in-scope code, test, assets, and image documentation only.

Commit message: `fix: curate storefront product galleries`

---

### Task 2: Polish the store and product detail presentation

**Files:**
- Modify: `src/components/public/StorePage.tsx`
- Modify: `src/components/public/ProductDetailDialog.tsx`

**Interfaces:**
- Consumes: `getStoreProductGallery()` and `getProductDetailGalleryImages()` from Task 1.
- Preserves: existing search/category/dog filters, sorting, URL deep links, proposal inquiry, live-product order flow, and accessible dialog controls.

- [ ] **Step 1: Add the compact visible catalog heading** in `StorePage.tsx`: replace the screen-reader-only page heading with an eyebrow, a concise store headline, and one line explaining that proposals and availability are subject to confirmation. Keep the current controls directly below it and preserve all filter/search/sort logic.

- [ ] **Step 2: Refine product cards** using the existing cream, ink, purple, coral, lavender, and Poppins tokens. Keep a consistent image frame and hierarchy for product name, category/proposal label, reference price, and CTA. Keep the grouped dog-shirt card and its dog-specific image/design behavior intact.

- [ ] **Step 3: Refine product detail spacing and mobile stacking** in `ProductDetailDialog.tsx` while retaining the current gallery stage, arrows, counter, selectable thumbnails, accessible close behavior, option selection, price status, and inquiry/order branching. Hide gallery arrows and the thumbnail strip when only one image exists. Keep reduced-motion handling on image and selection transitions.

- [ ] **Step 4: Run typecheck and build.**

Run: `npm run typecheck`  
Expected: PASS with no TypeScript errors.

Run: `npm run build`  
Expected: PASS and generate the static app routes and PWA precache.

- [ ] **Step 5: Review the rendered store and product details** at desktop 1440 × 900 and mobile 390 × 844. Inspect the store, generic shirt, tomatodo, tote, blanket, pañuelo, hoodie, cap, and a dog shirt. Confirm no marked image returns, no horizontal overflow, category/search controls work, gallery arrows/thumbnails select the right image, Escape closes the dialog and restores focus, reduced-motion mode suppresses nonessential transitions, and proposal copy does not imply an order or charge.

- [ ] **Step 6: Commit Task 2** with the store and product-dialog presentation changes only.

Commit message: `feat: polish store and product details`

---

### Task 3: Review and verify the complete pending snapshot

**Files:**
- All files in the initial tracked/untracked snapshot, including the Android workflow/build/docs, admin dashboard/finance widgets, public page components/effects, dependencies, tests, campaign materials, merchandise assets, notices, and plan/spec documents.

**Interfaces:**
- Consumes: the initial dirty checkout and latest remote `main`.
- Produces: a conflict-free, complete snapshot with no local secrets or ignored artifacts.

- [ ] **Step 1: Reconcile every pending file.** Compare the initial tracked/untracked status to the rebased branch. Preserve remote changes already present, the local Max-shirt commit, and every unique pending file. Review workflow triggers, database privacy, public finance data boundaries, third-party notices, generated campaign assets, and gallery contents. Exclude ignored environment files, credentials, build output, and caches.

- [ ] **Step 2: Verify the full repository.** Run `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` with CRLF-aware whitespace handling. Review `npm audit` output for newly added packages and inspect the final complete diff. Check the store and product details in desktop and mobile browsers and verify no red-marked photo returns.

- [ ] **Step 3: Commit the reviewed snapshot.** Include all remaining approved changes and the local Max-shirt commit in a branch based on current `origin/main`. Record the exact file count, commit SHA, and check results.

---

### Task 4: Publish and verify production

**Files:**
- No application files beyond Tasks 1–3.

**Interfaces:**
- Consumes: the passing complete branch and its verified owner-matched GitHub account.
- Produces: a successful GitHub Pages deployment, confirmed public storefront, and accurate Android release status.

- [ ] **Step 1: Confirm the remote head still matches the reviewed base.** Fetch `origin` and verify the branch can fast-forward the latest `main`. Reconcile and rerun affected checks if the remote moved.

- [ ] **Step 2: Publish to `origin/main`** using the user's authorization and the matching Naomy GitHub connection. Follow repository protections; do not bypass them. The Android workflow does not run on a normal `main` push, so report its exact workflow state separately and do not claim a new APK release unless a verified release workflow has actually completed.

- [ ] **Step 3: Verify deployment.** Confirm the `Deploy to GitHub Pages` build and deploy jobs succeed for the published SHA, then open `https://naomyalvarado2026.github.io/animalitos/tienda` and verify the live catalog and curated galleries. Report the workflow run, live result, and Android release state; do not claim publication before these checks pass.
