# EgoTech Greenfield Backend Checklist

## Stage 1 — Scope and architecture

- [ ] Confirm marketplace workflows and business rules.
- [ ] Define customer, vendor, product, category, cart, order, payment, delivery, and admin domain entities.
- [ ] Define the Express API contract and service/repository boundaries.
- [ ] Confirm PostgreSQL schema and migration approach.
- [ ] Define Supabase Auth and Storage responsibilities.
- [ ] Define local seed/demo data and automated test strategy.
- [ ] Confirm how a local test frontend will connect to the new API.

## Stage 2 — Prepare isolated local PostgreSQL and Supabase

- [ ] Inspect existing Docker containers, volumes, networks, and host-port usage without modifying them.
- [ ] Plan dedicated EgoTech Supabase containers, Docker volumes, network, and non-conflicting host ports.
- [ ] Review required Supabase images and approximate download impact before pulling.
- [ ] Install Supabase CLI locally in the project using a supported method.
- [ ] Initialize and configure the local Supabase project.
- [ ] Start the stack only after configuration and resource separation are verified.
- [ ] Confirm local PostgreSQL, Supabase Auth, and Storage are healthy.
- [ ] Document which tasks work offline after initial downloads.

## Stage 3 — Build the independent TypeScript/Express API

- [ ] Create the API in a separate directory; leave root `server.js` untouched.
- [ ] Configure TypeScript, Express, environment validation, and development scripts.
- [ ] Connect only to EgoTech's dedicated local PostgreSQL database.
- [ ] Add database migrations and seed/demo data.
- [ ] Implement validation, authentication/authorization, services, repositories, and API routes.
- [ ] Integrate Supabase Auth without exposing privileged credentials to clients.
- [ ] Integrate Supabase Storage for product and marketplace media.
- [ ] Add automated tests for routes, business rules, permissions, and persistence.
- [ ] Verify there is no Airtable or production-service dependency.

## Stage 4 — Implement marketplace capabilities

- [ ] Customer registration, login, profiles, and account management.
- [ ] Product catalog, categories, product details, and media.
- [ ] Multiple vendors, vendor profiles, and vendor permissions/dashboard APIs.
- [ ] Shopping cart and conventional checkout.
- [ ] Order creation, history, and management.
- [ ] Payment and delivery provider interfaces (local test implementations first).
- [ ] Admin marketplace management and authorization.
- [ ] Keep WhatsApp optional for seller inquiries only; never require it for checkout.

## Stage 5 — Local integration and user testing

- [ ] Connect a local test frontend to the new backend.
- [ ] Verify customer and vendor workflows.
- [ ] Verify product browsing and details.
- [ ] Verify cart, checkout, and order persistence.
- [ ] Verify authentication, permissions, and admin workflows.
- [ ] Verify routine development and tests work offline after dependencies/images are cached.
- [ ] User personally tests and approves the complete system.

## Stage 6 — Future production planning (only after user approval)

- [ ] Select hosting provider.
- [ ] Select production database and Supabase/other service arrangement.
- [ ] Define secure production environment configuration.
- [ ] Plan any required data import separately; do not connect to or alter Airtable without explicit approval.
- [ ] Review deployment and rollback plan.
- [ ] Obtain explicit approval before any production changes, merge, or deployment.

## Permanent constraints

- [ ] Leave the current live server serving `whatsappCheckout`.
- [ ] Do not touch existing Airtable.
- [ ] Do not touch existing Render service/configuration.
- [ ] Do not reuse or disturb other projects' databases, containers, volumes, or networks.
- [ ] Do not connect local development to production data or credentials.
- [ ] Do not merge or deploy without explicit user approval.
- [ ] Do not mark work complete until automated checks pass and the user personally tests and approves.
