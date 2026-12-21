# Egotech AI Handover

## Project
Repository: `Aloego/egotech`  
Working branch: `egotech-unified`  
Foundation branch: `egotech_backend`

## Product direction
Keep the existing shopping cart and checkout as the main purchasing journey. WhatsApp is an additional way for buyers to contact sellers for now, not a checkout replacement. The future mobile app should be able to use the backend without WhatsApp.

## Current checkpoint
- The `egotech-unified` branch has been created from `egotech_backend`.
- Initial inspection covered the package manifest, server, cart page, checkout page, cart/checkout JavaScript, homepage, and product data.
- The cart and checkout files are present in the foundation.
- The backend includes product retrieval/submission and an order endpoint that writes Orders and OrderItems to Airtable.
- Initial review identified areas requiring verification or improvement: order-item partial failures, malformed cart input handling, upstream Airtable response handling, permissive CORS, and lack of an automated test script.
- Project workflow documents are being established in this branch.

## Important constraints
- Do not merge to `main` or any other branch without explicit user approval.
- Do not replace or remove the cart/checkout flow.
- Do not move to the next implementation checkpoint until the user has tested and approved the current one.
- If rejected, record the feedback, revert the rejected change on the working branch, and revise.

## Current status
**Awaiting the first implementation checkpoint.** No application code has been changed in this integration session yet; only the working branch and project documentation are being established.

## Next steps
1. Confirm the initial documentation commit is present on `egotech-unified`.
2. Establish a baseline of the existing cart, checkout, and backend behaviour.
3. Inspect the complete repository structure and current tests/scripts.
4. Propose a small first implementation task, then implement and test it on this branch.
5. Report changed files, commit, checks, known limitations, and exact local test instructions. Stop for user approval.
