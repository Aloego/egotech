# EgoTech AI Handover

## Project
Repository: `Aloego/egotech`  
Current working branch: `typescript-migration`  
Reference / rollback branch: `egotech-unified`  
Foundation branch: `egotech_backend`

## User-approved task
Migrate both the backend and application-owned frontend JavaScript to TypeScript while preserving existing features, API behaviour, HTML, CSS, and website design.

## Product direction
Keep the traditional shopping cart and checkout as the main purchasing journey. WhatsApp is optional seller contact only; it must not replace checkout or become required for purchasing. The backend must remain usable independently of WhatsApp.

## Current checkpoint
- Created `typescript-migration` from the latest `egotech-unified` commit (`831cb9aa383f30097c6a04d3c72d2f6f88a01a76`).
- No application source files have been changed on the migration branch yet.
- Inventory found 13 application-owned browser scripts, static HTML pages, CSS assets, and a Node/Express backend in `server.js`.
- Browser pages load scripts directly and depend on classic-script globals, inline HTML handlers, and the Google Maps `initAutocomplete` callback. These connections must be preserved.
- Third-party/minified libraries are vendor assets and are not targets for rewriting.
- The user's latest local typecheck result was 184 errors; this is the reported static-analysis baseline, not a runtime test result.

## Working rules
- Work on `typescript-migration`; keep `egotech-unified` unchanged as the reference branch.
- Never modify `main`, merge, deploy, or change production data/settings without explicit user approval.
- Preserve existing routes, API contracts, UI, cart, checkout, and seller submission behaviour.
- Do not hide errors by disabling checks or excluding application files.
- Test each meaningful checkpoint and stop for the user's personal testing and approval.

## Next steps
1. Confirm the Render build/start configuration and current deployment workflow before changing the backend runtime entry point.
2. Establish runnable baseline tests for the existing API and critical browser flows.
3. Convert the backend to TypeScript and provide a reproducible build.
4. Convert browser scripts to TypeScript while preserving the current HTML script contract and global callbacks.
5. Verify feature parity, then deliver a testable checkpoint.
