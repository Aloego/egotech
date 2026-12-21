# EgoTech Greenfield Backend Plan

## Core direction (user-confirmed)

Build a completely new backend architecture for EgoTech from scratch. Develop and test it locally first, with an offline-first workflow. Do not migrate or rewrite the existing live backend. Production hosting and production data decisions are deferred until the new system is working and the user chooses where to publish it.

## Strict separation from the existing live system

- Do not modify the existing live server or root `server.js`.
- The existing server must continue serving the current `whatsappCheckout` implementation.
- Do not connect to, modify, migrate, or depend on the existing Airtable bases or tables.
- Do not change the existing Render service, environment variables, build command, start command, or deployment.
- Do not merge or deploy this new backend into the live system.
- The new backend must have its own database, containers, Docker volumes, network, configuration, and local development/test data.
- Do not reuse or alter PostgreSQL containers/databases belonging to CreatorHub, Penpot, Webstudio, or other projects.
- Hosting and production database/provider decisions are deferred until the new system is fully working and the user chooses where to publish it.

## Repository and branch

Repository: `Aloego/egotech`  
Working branch: `typescript-migration`  
Reference branch: `egotech-unified`

The existing Render configuration (Build: `yarn install`; Start: `node server.js`) is recorded for context only and must not be changed.

## Product direction and core capabilities

The new backend is intended to support a complete multi-vendor marketplace, including:

- Customer registration, authentication, profiles, and account management.
- Product listings, categories, product details, and inventory-related data.
- Multiple vendors, vendor profiles, permissions, and vendor dashboards.
- Shopping carts and a conventional checkout process.
- Orders and order management.
- Payment and delivery integrations designed behind clear interfaces; real providers and production credentials are not to be configured during local foundation work.
- Administrative marketplace management.
- Image/file storage for product and other marketplace media.
- API access suitable for both the website and a future mobile application.

Traditional shopping cart and checkout remain the main purchasing journey. WhatsApp may be offered as optional seller contact or inquiry only; it must not replace checkout or be required to make a purchase. The new backend must not depend on the existing WhatsApp implementation.

## Agreed local architecture

- **Runtime:** Node.js with TypeScript.
- **API server:** Express, written in TypeScript.
- **Database:** PostgreSQL, dedicated to the new EgoTech local environment.
- **Local platform services:** Supabase Local Development for PostgreSQL, Supabase Auth, and Supabase Storage.
- **Business logic:** The Express API is the central place for marketplace rules, validation, authorization checks, and application workflows. Keep domain logic in services and persistence behind repository/data-access boundaries.
- **Supabase responsibilities:** Use Supabase Auth for authentication and Supabase Storage for file storage. PostgreSQL is the relational data store. Keep privileged keys and database credentials on the server; never expose service-role secrets to browser or mobile clients.
- **Frontend clients:** Website and future mobile clients communicate with the Express API. They must not need a WhatsApp workflow to purchase.
- **Local data:** Use isolated development configuration, migrations, and seed/demo data. Never point local development at production data.
- **Tests:** Provide automated tests for API, business rules, permissions, and database workflows.

The local Supabase stack is a set of services, not just a standalone PostgreSQL container. It must be isolated from all existing project containers and databases. Before starting it, inspect port usage and configure non-conflicting host ports. Do not stop, rename, recreate, or reuse another project's containers or volumes to make room.

## Offline-first setup rules

- Prepare the project and dependencies locally, using the installed Node.js/npm environment.
- Install the Supabase CLI as a project-local development dependency (or use another currently supported local installation method); do not use an unsupported global npm installation.
- Check current Docker containers, volumes, networks, and host-port availability before starting Supabase.
- Download required Supabase images and npm packages deliberately; the initial image pull may require internet and several gigabytes of data.
- Once dependencies and images are cached, routine development, migrations, seeding, and tests should work locally without internet wherever the tools allow.
- Document which setup steps require an initial internet connection and which daily tasks can run offline.

## Current development environment

- OS: Windows 11 with Ubuntu 24.04.5 under WSL2.
- Docker Engine: 29.8.1; Docker Compose: v5.5.1.
- Node.js: v22.16.0; npm: 11.19.1.
- PostgreSQL client: psql 16.16.
- Supabase CLI is not currently installed.
- Other project containers are already running. Keep them undisturbed and use separate EgoTech resources and non-conflicting ports.

## Current repository facts

- Existing backend is root `server.js`; leave it untouched.
- Existing Render settings and Airtable are out of scope.
- Existing HTML/CSS and browser scripts belong to the current site. Any future frontend integration must be planned and tested locally without disrupting the live website.
- A prior TypeScript check reported errors in the existing JavaScript application. Fixing or migrating that legacy code is not the goal of this greenfield backend.
- No application source files have been changed as part of this new backend setup.

## Working rules

- Work only on `typescript-migration` unless the user directs otherwise.
- Never modify `main`, the live server, Airtable, or Render.
- Never reuse another project's database, containers, volumes, or network.
- Do not add production credentials or connect to production services during local development.
- No production deployment, merge, or production data connection without explicit user approval.
- Make one setup change at a time, explain commands before asking the user to run them, and preserve user work.
- Do not claim the system is complete until automated checks pass and the user personally tests and approves it.

## Stages

1. Confirm scope, core workflows, domain entities, API boundaries, and local development plan.
2. Inspect Docker resources and port availability; prepare a dedicated local Supabase environment with isolated containers, volumes, network, and ports.
3. Scaffold the independent TypeScript/Express API and connect it to the dedicated local PostgreSQL database.
4. Add database migrations, Supabase Auth and Storage integration, seed/demo data, and automated tests.
5. Implement marketplace features in stages: accounts, catalog/categories, vendors, cart/checkout, orders, admin workflows, and integration boundaries for payment/delivery.
6. Connect a local test frontend to the new API without changing the live website.
7. Verify local/offline workflows and deliver clear test instructions/builds for the user.
8. User personally tests and approves the complete system.
9. Only then discuss production hosting, database/provider choices, data import strategy, and deployment. No provider is preselected.
