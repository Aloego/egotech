# EgoTech Greenfield Backend Checklist

## Stage 1 — Scope and architecture
- [ ] Confirm backend features and business rules.
- [ ] Define domain entities and API contract.
- [ ] Choose local database and data model.
- [ ] Define offline development, seed-data, and test commands.
- [ ] Confirm frontend/local integration approach.

## Stage 2 — Greenfield TypeScript backend
- [ ] Create backend in a separate directory; leave root `server.js` untouched.
- [ ] Implement validation, services, repositories, and API routes.
- [ ] Implement local database and seed/demo data.
- [ ] Add automated tests that run offline.
- [ ] Verify no Airtable or production-service dependency.

## Stage 3 — Local integration and testing
- [ ] Connect a local test frontend to the new backend.
- [ ] Verify product browsing and details.
- [ ] Verify cart and checkout flows.
- [ ] Verify order creation and persistence.
- [ ] Verify vendor/seller workflows and permissions.
- [ ] User personally tests and approves.

## Stage 4 — Future production planning (only after approval)
- [ ] Select hosting provider.
- [ ] Select production database.
- [ ] Define secure environment configuration and deployment.
- [ ] Plan data import/migration if needed.
- [ ] Obtain explicit approval before any production changes or deployment.

## Permanent constraints
- [ ] Leave current live server serving `whatsappCheckout`.
- [ ] Do not touch existing Airtable.
- [ ] Do not touch existing Render service/configuration.
- [ ] Do not merge/deploy without explicit user approval.
