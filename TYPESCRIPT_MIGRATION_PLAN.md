# TypeScript Migration Plan

## Goal
Migrate EgoTech's application-owned backend and browser JavaScript to TypeScript without changing the existing website design, HTML structure, CSS, routes, API payloads, cart behaviour, checkout journey, or vendor workflows.

## Working rules
- Work on `typescript-migration`, created from `egotech-unified`.
- Keep `egotech-unified` unchanged as the reference and rollback branch.
- Do not touch `main`, merge, deploy, or change production data/settings without explicit approval.
- Preserve the existing API contract and user-visible behaviour.
- Do not suppress TypeScript errors or exclude application files just to get a clean check.
- Deliver tested checkpoints for the user to pull and personally verify.

## Repository findings
- The project contains static HTML pages and CSS, with a Node/Express API in `server.js`.
- The site has a custom domain file (`CNAME`) and the backend is called at the Render service URL.
- There are 13 application browser scripts in `js/`, plus third-party/minified browser libraries.
- HTML loads browser scripts directly. Some pages rely on classic-script globals and inline handlers; checkout also uses the Google Maps callback `initAutocomplete`.
- The cart and checkout remain central and must continue to work.
- `js/data.js` and `js/product.js` are empty; vendor/minified libraries are not application source and should remain vendor assets.
- Current typecheck reported 184 errors according to the user's latest local run. This is a static-analysis baseline, not proof of runtime failures.

## Migration architecture
1. Backend: move application server source to TypeScript, add a reproducible build to JavaScript, and retain the same HTTP routes and response shapes. Confirm Render build/start settings before changing the production entry point.
2. Browser: convert application-owned scripts to TypeScript and compile them to the existing browser script paths. Preserve classic global callbacks and inline-handler functions explicitly. Keep the HTML and CSS unchanged unless a script reference must be adjusted for the build.
3. Dependencies: retain current third-party runtime libraries and load order. Add only the types/build tools actually required.
4. Data environments: treat development/production data separation as a separate workstream. Use separate credentials and data sources; never commit secrets or customer data.

## Required verification
- TypeScript build and typecheck.
- Backend startup and API contract tests for product retrieval, product submission, order creation, and OrderItems persistence.
- Browser smoke tests for product browsing/details, cart add/remove/quantity/subtotal, checkout validation, shipping calculations, order submission, address autocomplete fallback, and merchant product submission/image upload.
- Verify HTML script load order and global callbacks.
- No production deployment until the user approves a tested checkpoint.

## Current checkpoint
- [x] Created `typescript-migration` from `egotech-unified`.
- [x] Inventoried the tracked application scripts, HTML pages, package scripts, and current TypeScript configuration.
- [ ] Confirm deployment build/start settings and establish executable test baseline.
- [ ] Implement backend TypeScript migration.
- [ ] Implement browser TypeScript migration.
- [ ] Verify feature parity and deliver for user testing.
