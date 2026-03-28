# CFD Trading Course — TODO

## Completed
- [x] Landing/sales page (Obsidian Gold design)
- [x] Course dashboard with 19 modules
- [x] Module reader with paginated content (matching Canva slide count)
- [x] AI-generated videos for Modules 01, 07, 17
- [x] Video player embedded in module reader

## In Progress
- [x] Stripe payment integration ($297 checkout)
  - [x] DB schema: add stripe_customer_id, stripe_payment_intent_id, course_access to users
  - [x] server/products.ts — define CFD course product/price
  - [x] tRPC mutation: createCheckoutSession
  - [x] Webhook handler at /api/stripe/webhook
  - [x] Landing page "Enroll Now" button triggers checkout
  - [x] Success page after payment grants course access
- [x] Progress resume — save last page per module in localStorage
- [x] Module quizzes — 3-5 questions per module after final page

## Bug Fixes
- [x] Fix Stripe payment button not working / not visible in live app
- [x] Fix Stripe checkout blocked on mobile (window.open popup blocked) — switch to same-tab redirect

## New Features (Round 3)
- [x] Free preview of Module 01 for all visitors (no login/payment required)
- [x] Downloadable PDF completion certificate when all 19 modules are done
- [x] Stripe sandbox claim reminder banner for course owner
