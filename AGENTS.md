# Agent Instructions

## Project direction
Egotech is a multi-vendor ecommerce website. The traditional shopping cart and checkout are core features and must remain intact. WhatsApp is an optional seller-contact channel only; it must not replace checkout, create orders by itself, or become a required part of purchasing. The future mobile app must be able to use the backend without depending on WhatsApp.

## Working rules
1. Work only on the `egotech-unified` integration branch unless the user explicitly authorizes another branch.
2. Never modify `main`, merge a pull request, publish a release, or delete/overwrite source branches without the user's explicit approval.
3. Make focused, reviewable changes. Do not merge whole branches blindly.
4. Preserve existing working behaviour unless the task explicitly changes it.
5. Before editing, inspect the relevant code and its callers. Verify assumptions against the repository.
6. Keep `AI_HANDOVER.md`, `task.md`, `TASK_CHECKLIST.md`, and `TEST_RESULTS.md` current at meaningful checkpoints.
7. Run suitable checks and report exactly what was and was not tested. Do not claim that a feature works without evidence.
8. Stop after delivering a testable checkpoint and wait for the user's personal testing and approval.
9. If the user rejects a checkpoint, do not move forward. Record the feedback, revert the rejected implementation safely on the working branch, and implement a corrected version for another review.
10. Do not mark work approved or complete on the user's behalf.

## Integration priorities
- Preserve cart, checkout, order submission, and order-item recording.
- Add selected storefront/product improvements from other branches without replacing cart/checkout.
- Add WhatsApp seller contact as an optional communication feature.
- Add admin and seller-management features only with appropriate authentication and authorization.
- Treat the Supabase migration material as planning until a migration is explicitly approved and implemented.
- Keep the backend independent of WhatsApp so a future app can use it directly.

## Security and quality
- Never commit secrets, API tokens, credentials, or real customer data.
- Validate untrusted input on the server.
- Check external API response status and handle partial failures deliberately.
- Prefer tests for critical cart, checkout, order, authentication, and upload behaviour.
- Do not weaken security to make a test pass.
