# Egotech Unified Build — Task

## Goal
Build a unified Egotech ecommerce codebase using `egotech_backend` as the foundation, then selectively add useful features from the other branches.

## Non-negotiable requirements
- Keep the shopping cart intact.
- Keep the traditional checkout intact.
- Orders must be created through the normal checkout/backend flow.
- WhatsApp is only an optional way to contact sellers; it must not replace checkout.
- Keep the backend usable by a future mobile app without a WhatsApp dependency.
- Do not merge to `main` until the user has tested and explicitly approved the work.

## Feature sources
- `egotech_backend`: foundation, existing cart/checkout, Airtable product and order backend.
- `Techpoint_Redesign`: redesigned storefront, shop presentation, and product display improvements.
- `whatsappCheckout`: optional WhatsApp seller contact, inquiry handling, admin order desk, access protection, and signed image-upload ideas.
- `techpoint-v2`: Supabase schema and migration preparation for later evaluation, not an already completed migration.

## Work sequence
1. Baseline and protect the existing cart, checkout, and order flow.
2. Review and integrate selected storefront/product presentation improvements.
3. Add optional WhatsApp seller contact without changing checkout.
4. Review and selectively integrate admin, seller-access, and secure upload features.
5. Evaluate database improvements and future mobile-app readiness.

## Approval gate
At each checkpoint, provide a clear summary, changed-file list, commit reference, test evidence, known limitations, and local test instructions. Stop and wait for the user to test.

- If approved: proceed to the next task.
- If rejected: record the user's feedback, revert the rejected implementation safely on `egotech-unified`, make corrections, retest, and present it again.
- Only the user can approve completion. Never merge or release without explicit permission.
