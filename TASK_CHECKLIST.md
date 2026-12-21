# TypeScript Migration Checklist

Statuses: `PENDING`, `IN PROGRESS`, `BLOCKED`, `AWAITING USER APPROVAL`, `APPROVED`.

## Stage 1 — Migration foundation
- [x] Create `typescript-migration` from `egotech-unified`.
- [x] Inventory application scripts, HTML pages, package scripts, and TypeScript configuration.
- [ ] Confirm Render build/start settings and static-site publishing workflow.
- [ ] Establish baseline API and browser smoke tests.
- [ ] Confirm development and production data sources/credentials are separate or document the required setup.

## Stage 2 — Backend TypeScript
- [ ] Convert the Express server to TypeScript.
- [ ] Define types for product submissions, Airtable records, orders, and order items.
- [ ] Preserve all existing endpoints, request fields, and response shapes.
- [ ] Add a reproducible build and update deployment configuration only after review.
- [ ] Run backend tests and verify startup.
- [ ] Deliver checkpoint and wait for user approval.

## Stage 3 — Browser TypeScript
- [ ] Convert application-owned browser scripts to TypeScript.
- [ ] Preserve global APIs used by HTML and other scripts.
- [ ] Preserve inline handlers and Google Maps callback behaviour.
- [ ] Keep third-party/minified libraries as vendor assets.
- [ ] Keep HTML, CSS, page layout, and visual design unchanged.
- [ ] Build all browser scripts and run typecheck without suppressing application errors.
- [ ] Deliver checkpoint and wait for user approval.

## Stage 4 — Feature-parity verification
- [ ] Product listing, search, filters, sorting, pagination, and product details.
- [ ] Quick view and wishlist interactions.
- [ ] Cart add/remove/quantity/count/subtotal.
- [ ] Checkout form validation, shipping, order summary, and order submission.
- [ ] Address autocomplete and manual-entry fallback.
- [ ] Merchant product submission and image upload.
- [ ] Backend Orders and OrderItems persistence, including failure cases.
- [ ] User personally tests and approves the migration.

## Release gate
- [ ] No production deployment until explicit user approval.
- [ ] No merge to `main` until explicit user authorization.
