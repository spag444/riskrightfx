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

## New Features (Round 4) — Superseded by Round 5 + Round 6 approach
- [x] Export all Canva slide images and embed into each module (done in Round 5 for Ichimoku/Fibonacci)
- [x] Build slide viewer component in module reader (ChartSlideViewer built in Round 5)
- [ ] Generate narrated AI videos for all remaining modules (in progress — hybrid style, Round 6)
- [x] Embed all module videos into the course app (Modules 01, 02, 07, 17 done)

## New Features (Round 5 — Separate Course Slides)
- [x] Export separate Canva "Course Slides" design (DAGp9R7bres) as PNG images
- [x] Upload slide images to CDN and map to course modules (Module 14: Ichimoku + Fibonacci)
- [x] Build visual slide viewer component in module reader (ChartSlideViewer with Chart/Video toggle)
- [x] Generate narrated AI videos for Ichimoku (~75s) and Fibonacci (~85s) slides
- [x] Embed videos into the app — Chart Analysis Slides section in Module 14 with toggle

## Realism Upgrade (Round 6 — "Less AI, More Human")
- [ ] Audit all AI-looking elements: videos, narration voice, course copy, UI design
- [ ] Replace cinematic AI video style with realistic screen-recording / real-chart style
- [ ] Regenerate sample video (Module 02) with new realistic approach for user review
- [ ] Upgrade course copy to sound like a real trader, not AI-generated text
- [ ] Polish module reader UI: remove any generic/template-looking elements
- [ ] Confirm approach with user then scale to all remaining modules

## New Modules Added (Round 7 — Curriculum Expansion)
- [x] Module 22: Order Flow & Depth of Market (5 pages)
- [x] Module 23: Multi-Asset Correlation & Intermarket Analysis (5 pages)
- [x] Module 24: Advanced Risk & Portfolio Management (5 pages)
- [x] Module 25: Trading News & Economic Events (5 pages)
- [x] Module 26: Prop Firm Mastery (5 pages)
- [x] Module 27: Building a Complete Trading System (5 pages)
- [x] Updated courseStats: 27 modules, 150 pages, 52 hours

## Premium Brand Upgrade (Round 8 — $997 Course Level)

### Landing Page
- [x] Add instructor bio section with photo placeholder, credentials, and track record
- [x] Add social proof bar (student count, success rate, platform rating)
- [x] Add detailed testimonials section (3 featured + grid of short quotes)
- [x] Add "What's Inside" breakdown with icons and value stacking
- [x] Add 30-day money-back guarantee section with trust badge
- [x] Upgrade pricing block: show value stack, crossed-out price, urgency element
- [x] Add FAQ section addressing common objections

### Course Platform
- [x] Upgrade module reader: add sidebar navigation for all modules
- [x] Add estimated read time per page
- [x] Add note-taking panel in module reader
- [x] Add module completion celebration animation
- [x] Upgrade certificate design to premium branded PDF (27 modules, updated copy)

### Premium Features
- [x] Add end-of-module quiz system for all 27 modules
- [x] Update price to $997 full / $497 launch in products.ts and landing page
- [x] Update CourseDashboard with stats bar, level progress rings, and filter tabs
- [x] Update CertificateBanner and certificate PDF copy to 27 modules
