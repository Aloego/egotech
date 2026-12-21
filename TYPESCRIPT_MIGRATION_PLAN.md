# EgoTech Greenfield Backend Plan

## Core direction (user-confirmed)
Build a completely new backend architecture from scratch for EgoTech. It must be independently runnable and testable locally/offline before any production hosting decision.

## Strict separation from the existing live system
- Do not modify the existing live server or its source/deployment.
- The existing server must continue serving the current `whatsappCheckout` implementation.
- Do not connect to, modify, migrate, or depend on the existing Airtable bases/tables.
- Do not change the existing Render service, environment variables, build command, start command, or deployment.
- Do not merge or deploy this new backend into the live system.
- The new backend must use its own local development/test data.
- Hosting and production database/provider decisions are deferred until the new system is fully working and the user chooses where to publish it.

## Repository and branch
Repository: `Aloego/egotech`  
Working branch: `typescript-migration`  
Reference branch: `egotech-unified`  
The existing Render configuration is Build `yarn install`, Start `node server.js`; these settings are recorded for context only and must not be changed.

## Product direction
- Traditional cart and checkout remain the main purchasing flow.
- WhatsApp may be optional seller contact/inquiry only; it must not replace checkout or be required to purchase.
- The backend should be independent of WhatsApp and designed so a future mobile app can use it.
- Preserve the existing website's intended features and user experience, but implement new backend capabilities independently rather than migrating or altering the live server.

## Proposed architecture (to validate before implementation)
- New TypeScript backend in a separate directory, isolated from root `server.js`.
- Local-first database for development and testing, with SQLite a likely simple starting point; no Airtable dependency.
- Environment-specific configuration and seed/demo data, with safeguards preventing accidental use of production services.
- Clear service/repository boundaries so a production database or hosting provider can be selected later without rewriting business logic.
- Automated tests that run locally without internet access or production credentials.
- Keep frontend integration configurable so the new backend can be tested against a local website/API without changing the live site.

## Current repository facts
- Existing backend is root `server.js`; leave it untouched.
- Existing Render settings and Airtable are out of scope.
- Existing HTML/CSS and browser scripts belong to the current site; changes to them should be separately planned and must not disrupt the live whatsappCheckout website.
- Prior TypeScript check reported 184 errors in existing JavaScript. That check is not the goal of this greenfield backend and must not drive changes to the live application.
- No application source files have been changed as part of the earlier migration planning.

## Working rules
- Work only on `typescript-migration` unless the user directs otherwise.
- Never modify `main`, the live server, Airtable, or Render.
- No production deployment or production data connection without explicit user approval.
- Do not claim the system is complete until automated checks pass and the user personally tests and approves it.

## Stages
1. Define new backend scope, domain model, API contract, local data store, and offline run/test workflow.
2. Implement the new TypeScript backend in isolation.
3. Add local seed data and automated tests; verify offline operation.
4. Integrate the new backend with a local copy/test environment of the frontend without disturbing the live website.
5. User tests and approves the complete system.
6. Only then discuss production hosting, database, migration/import strategy, and deployment. No provider is preselected.
