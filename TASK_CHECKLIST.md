# Task Checklist

Statuses: `PENDING`, `IN PROGRESS`, `BLOCKED`, `AWAITING USER APPROVAL`, `APPROVED`.

## Stage 1 — Baseline and foundation
- [ ] Confirm branch and starting commit from `egotech_backend`.
- [ ] Inventory repository files, scripts, dependencies, environment variables, and deployment configuration.
- [ ] Trace cart → checkout → order API → Orders and OrderItems persistence.
- [ ] Establish baseline checks and record gaps.
- [ ] Fix and test critical foundation issues in a focused checkpoint.
- [ ] Deliver local test instructions and wait for user approval.

## Stage 2 — Storefront and product presentation
- [ ] Compare relevant files from `Techpoint_Redesign` with the foundation.
- [ ] Selectively integrate improvements without overwriting cart/checkout.
- [ ] Test product listing, product details, cart actions, and responsive layouts.
- [ ] Deliver checkpoint and wait for user approval.

## Stage 3 — Optional WhatsApp seller contact
- [ ] Identify WhatsApp contact/inquiry implementation in `whatsappCheckout`.
- [ ] Add seller contact as an optional product-level action.
- [ ] Keep checkout and order creation independent.
- [ ] Test valid and missing seller contact details and inquiry behaviour.
- [ ] Deliver checkpoint and wait for user approval.

## Stage 4 — Admin and seller tools
- [ ] Review admin order desk and seller submission features.
- [ ] Verify authentication, authorization, session handling, and abuse protection.
- [ ] Review signed Cloudinary upload flow and secret handling.
- [ ] Integrate only features that can be secured and tested.
- [ ] Deliver checkpoint and wait for user approval.

## Stage 5 — Database and future app readiness
- [ ] Review `techpoint-v2` Supabase proposal and schema.
- [ ] Document current Airtable dependencies and migration implications.
- [ ] Keep APIs independent of WhatsApp and frontend-specific assumptions.
- [ ] Propose migration only after separate review and approval.

## Final release gate
- [ ] User has personally tested and approved all agreed functionality.
- [ ] No merge to `main` until explicit user authorization.
