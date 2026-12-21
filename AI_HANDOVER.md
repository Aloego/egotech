# EgoTech AI Handover

## User-confirmed project direction

Build a completely new EgoTech backend from scratch. It must be developed and tested locally first using an offline-first workflow. Do not migrate, rewrite, or alter the existing live backend. The existing live server must remain untouched and continue serving the current `whatsappCheckout` implementation.

## Non-negotiable boundaries

- Do not modify root `server.js` or the existing live server.
- Do not modify, connect to, migrate, or depend on the existing Airtable setup.
- Do not change the existing Render service, its build/start commands, environment variables, or deployment.
- Do not merge or deploy the new backend without the user's explicit approval.
- Do not use production credentials or production data during local development.
- Give EgoTech its own local database, Supabase services, containers, Docker volumes, network, configuration, and seed/test data.
- Do not reuse or disturb PostgreSQL or other containers belonging to CreatorHub, Penpot, Webstudio, or any other project.

## Repository and branch

Repository: `Aloego/egotech`  
Working branch: `typescript-migration`  
Reference branch: `egotech-unified`

The current live Render commands (Build: `yarn install`; Start: `node server.js`) are historical context only. Never change them as part of this work.

## Product requirements

Build a complete multi-vendor marketplace backend that can serve the website and a future mobile app:

- Customer accounts, authentication, and profiles.
- Products, categories, and product media.
- Multiple vendors, vendor profiles, and vendor permissions.
- Traditional shopping cart and checkout.
- Orders and order management.
- Payment and delivery integration boundaries.
- Admin marketplace management.
- Secure image/file storage.

Cart and checkout are the required main purchasing flow. WhatsApp is optional seller contact/inquiry only; it is never a replacement for checkout or a requirement for purchasing. The new backend must not depend on the existing WhatsApp implementation.

## Agreed technology and architecture

- Node.js + TypeScript.
- Express API server, written in TypeScript.
- PostgreSQL as the dedicated local relational database.
- Supabase Local Development for PostgreSQL, Auth, and Storage.
- Express remains the central application/business-logic layer: validation, marketplace rules, permissions, and workflows belong in API routes/controllers and service layers, with database access separated behind repositories/data-access modules.
- Use Supabase Auth for authentication and Supabase Storage for files. Keep privileged keys and database credentials server-side; never expose service-role secrets to web/mobile clients.
- Website and future mobile clients call the Express API; they do not rely on WhatsApp to complete purchases.

Do not substitute SQLite for the agreed PostgreSQL database. Do not put all marketplace business rules into Supabase functions or rely on manual dashboard configuration as the application architecture.

## Local environment and setup status

User's development environment:
- Windows 11 + Ubuntu 24.04.5 under WSL2.
- Docker 29.8.1 and Docker Compose v5.5.1.
- Node.js v22.16.0 and npm 11.19.1.
- PostgreSQL client psql 16.16.
- Supabase CLI is not installed yet.

Other project containers are running. Before setting up Supabase, inspect current ports and Docker resources. Use a dedicated EgoTech project configuration with separate containers, volumes, and network, and choose host ports that do not conflict with existing services. Never stop or repurpose other project containers to make room.

The first Supabase image download may be large and require internet. Be mindful of the user's limited monthly mobile data: inspect the setup and image requirements before pulling. After dependencies and images are cached, make routine development and tests work locally/offline as far as possible.

Install the Supabase CLI locally within the project using a supported method; do not use an unsupported global npm installation.

## Current status

- The `typescript-migration` branch was restored locally at commit `caed668`.
- The local working tree was clean after restoring the branch.
- Uncommitted changes to the legacy root `package-lock.json` were safely saved in a Git stash named `preserve package-lock changes before EgoTech backend setup`. Do not apply or drop that stash unless the user asks or its contents are deliberately reviewed.
- The three planning documents are being aligned with the agreed PostgreSQL/Supabase/TypeScript/Express architecture.
- No new backend application code has been created yet.
- No live server, Airtable, Render configuration, or other project's database/container has been changed.

## Immediate next steps

1. Finish updating the plan, handover, and checklist documents on `typescript-migration`.
2. Confirm the documentation changes are present on the branch.
3. Inspect Docker containers, volumes, networks, and host-port availability without stopping or modifying anything.
4. Choose isolated, non-conflicting ports and prepare the local Supabase configuration.
5. Install the Supabase CLI as a local project development dependency using a supported method.
6. Start the dedicated EgoTech Supabase stack only after the user has reviewed the expected image downloads and setup impact.
7. Scaffold the separate TypeScript/Express backend and connect it to EgoTech's local PostgreSQL.

## Working agreement

- Work only on `typescript-migration` unless the user directs otherwise.
- Keep changes small, explain each step, and ask before major decisions or expensive downloads.
- Preserve the user's existing work.
- Do not mark tasks complete until checks pass and the user personally tests and approves.
- Production hosting/provider selection and deployment happen only after the user approves the completed local system.
