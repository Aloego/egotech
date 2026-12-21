# EgoTech AI Handover

## Project
Repository: `Aloego/egotech`  
Working branch: `typescript-migration`  
Reference / rollback branch: `egotech-unified`  
Foundation branch: `egotech_backend`

## User-approved task
Migrate both backend and application-owned frontend JavaScript to TypeScript while preserving existing features, API behaviour, HTML, CSS, and website design.

## Product direction
Keep the traditional shopping cart and checkout as the main purchasing journey. WhatsApp is optional seller contact only; it must not replace checkout or become required for purchasing. The backend must remain usable independently of WhatsApp.

## Current deployment configuration
Render Build Command: `yarn install`  
Render Start Command: `node server.js`

Repository currently contains `package.json` and `package-lock.json`, but no `yarn.lock`. The package-lock root dependency metadata does not match the current package.json TypeScript dependencies. Resolve the package-manager/lockfile strategy and verify a clean install before changing Render commands. No Render settings have been changed and no deployment has been made.

## Current checkpoint
- Branch `typescript-migration` was created from `egotech-unified` at `831cb9aa383f30097c6a04d3c72d2f6f88a01a76`.
- Migration planning docs were committed as `714d60041d66ac06561f2868ac7d6e09b42c7dba`.
- No application source files have been changed on the migration branch yet.
- Backend source is root `server.js` (Express).
- Static HTML pages load browser scripts directly. Some depend on classic-script globals, inline handlers, and Google Maps `initAutocomplete`.
- There are 13 application-owned browser scripts; third-party/minified libraries are not targets for rewriting.
- Latest user-reported typecheck baseline: 184 errors. This is static-analysis information, not a runtime test result.

## Working rules
- Work only on `typescript-migration`; keep `egotech-unified` unchanged as reference.
- Never modify `main`, merge, deploy, or change production settings/data without explicit user approval.
- Preserve routes, API contracts, UI, cart, checkout, and seller submission behaviour.
- Do not hide errors by disabling checks or excluding application files.
- Test meaningful checkpoints and wait for the user's personal testing and approval.

## Next steps
1. Establish runnable API and browser smoke-test baselines.
2. Resolve package manager and lockfile strategy; verify clean dependency install.
3. Convert backend to TypeScript with a reproducible build.
4. Convert browser scripts while preserving HTML globals and callbacks.
5. Verify feature parity, then deliver a testable checkpoint.
