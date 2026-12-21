# EgoTech AI Handover

## User-confirmed project direction
Build a completely new EgoTech backend architecture from scratch. It must be runnable and testable locally/offline. The existing live server must remain untouched and continue serving the current `whatsappCheckout` implementation.

## Strict no-touch boundaries
- Do not modify the existing live server or root `server.js`.
- Do not modify, connect to, migrate, or depend on the existing Airtable setup.
- Do not change the existing Render service, build/start commands, environment variables, or deployment.
- Production hosting and database are undecided and must be chosen only after the new system works and the user is ready to publish it.
- New backend uses separate local development/test data and must work without internet or production credentials.

## Repository
Repository: `Aloego/egotech`  
Working branch: `typescript-migration`  
Reference branch: `egotech-unified`  
Current live Render commands (context only): Build `yarn install`, Start `node server.js`. Do not change them.

## Product requirements
- Traditional cart and checkout remain the main purchase journey.
- WhatsApp is optional seller contact/inquiry only, never a required purchase path.
- New backend must be independent of WhatsApp and suitable for future web/mobile clients.
- Preserve intended site features, but build the backend independently rather than migrating the live server.

## Architecture proposal to validate
- Separate TypeScript backend directory, isolated from root `server.js`.
- Local-first database (SQLite is a candidate, not yet a final decision).
- Seed/demo data and automated offline tests.
- Clear separation between business logic and persistence, allowing a future production database/host choice without rewriting core logic.

## Current status
- Earlier migration planning documents have been revised to reflect the greenfield backend direction.
- No application code has been changed.
- No live server, Airtable, or Render settings have been changed.
- Do not proceed with a migration of existing JavaScript or backend until the user approves the new architecture and scope.

## Next step
Agree on the new backend's features and architecture, then implement it in isolation and deliver local test instructions/builds for the user's approval.
