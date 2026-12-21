# TypeScript Migration Plan

## Goal
Migrate EgoTech's application-owned backend and browser JavaScript to TypeScript without changing the existing website design, HTML structure, CSS, routes, API payloads, cart behaviour, checkout journey, or vendor workflows.

## Working rules
- Work on `typescript-migration`; keep `egotech-unified` unchanged as the reference and rollback branch.
- Do not touch `main`, merge, deploy, or change production settings/data without explicit approval.
- Preserve the existing API contract and user-visible behaviour.
- Do not suppress TypeScript errors or exclude application files just to get a clean check.
- Deliver tested checkpoints for the user to pull and personally verify.

## Repository and deployment findings
- Backend is Node/Express in root `server.js`.
- Render currently uses Build Command `yarn install` and Start Command `node server.js`.
- Root has `package.json` and `package-lock.json`, but no `yarn.lock`. The package lock also appears out of sync with the current package.json TypeScript dependencies. The install/build workflow must be made reproducible before changing Render commands.
- No `render.yaml` is present in the inspected branch.
- Static HTML pages and CSS are served separately from the backend; keep the current website presentation unchanged.
- Browser pages load scripts directly. Some pages rely on classic-script globals, inline handlers, and the Google Maps callback `initAutocomplete`.
- There are 13 application-owned browser scripts in `js/`; third-party/minified libraries are vendor assets and are not targets for rewriting.
- `js/data.js` and `js/product.js` are empty.
- The user's latest local typecheck result was 184 errors. This is a static-analysis baseline, not proof of runtime failures.

## Migration architecture
1. Backend: convert root server source to TypeScript and compile to a predictable output directory (for example `dist/server.js`). Keep the same routes, status codes, request fields, and response shapes unless a separately approved bug fix is required.
2. Deployment: after the build is reproducible, update Render to install dependencies and compile TypeScript, then start the compiled JavaScript. Do not change Render settings or deploy until the user approves a tested checkpoint.
3. Browser: convert application-owned scripts to TypeScript and compile them to browser-compatible JavaScript at the existing script paths. Preserve classic global callbacks and inline-handler functions explicitly. Keep HTML/CSS unchanged unless a script path must be adjusted.
4. Dependencies: retain current third-party runtime libraries and load order. Add only required type/build tools.
5. Data environments: handle development/production separation as a separate workstream. Use separate credentials and data sources; never commit secrets or customer data.

## Required verification
- Reproducible dependency installation and TypeScript build/typecheck.
- Backend startup and API contract tests for product retrieval, product submission, order creation, and OrderItems persistence.
- Browser smoke tests for product browsing/details, cart add/remove/quantity/subtotal, checkout validation, shipping calculations, order submission, address autocomplete fallback, and merchant product submission/image upload.
- Verify HTML script load order and global callbacks.
- No production deployment until the user approves a tested checkpoint.

## Current checkpoint
- [x] Created `typescript-migration` from `egotech-unified`.
- [x] Inventoried tracked application scripts, HTML pages, package scripts, and TypeScript configuration.
- [x] Confirmed current Render build/start commands.
- [x] Identified missing Yarn lockfile and package-lock mismatch to resolve before deployment changes.
- [ ] Establish executable test baseline.
- [ ] Implement backend TypeScript migration.
- [ ] Implement browser TypeScript migration.
- [ ] Verify feature parity and deliver for user testing.
