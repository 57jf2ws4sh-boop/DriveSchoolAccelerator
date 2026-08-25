# Drive School Accelerator — landing page prototype

A high-fidelity, interactive landing page and product demo for **Drive School Accelerator**,
a two-sided marketplace connecting independent driving instructors with learners.

This is a **pre-launch prototype** built for demonstration (Loom walkthroughs with real
instructors). It is not the production marketplace. All instructors, learners, bookings,
earnings and reviews are fictional demo data, and every part of the page says so.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm start        # serve the production build on :3000
```

Screenshot helper used for design QA (requires Google Chrome installed):

```bash
node screenshot.mjs http://localhost:3000 label 1440 900 [--full]
# saves to ./temporary screenshots/screenshot-N-label.png and reports console errors
```

## Loom demo flow

The page is ordered for a single top-to-bottom recording:

1. **Hero** — the promise, plus a realistic dashboard mockup.
2. **Problem** — the WhatsApp/diary reality, in the instructor's own words.
3. **Solution** — what the platform replaces.
4. **Instructor dashboard** (`#for-instructors`) — click **Run the cancellation demo**:
   Sarah's cancelled 16:00 slot is offered to learners nearby, and refills after ~2.4s.
   **Reset** puts it back so you can re-record the moment. The sidebar tabs
   (Calendar, Learners, Messages, Packages, Reviews, Earnings, Settings) are all live.
5. **Learner discovery** (`#for-learners`) — working filters (location, price, transmission,
   rating, availability) and a full instructor profile modal with packages and reviews.
6. **Gradual adoption** — the "you don't have to change everything overnight" section.
7. **Cancellation flow** — the learner-side push notification, with a working Book button.
8. **Founding programme** (`#signup`) — benefits plus the validated registration form.

## Structure

```
app/
  layout.tsx            Fonts, metadata, skip link
  page.tsx              Section order for the whole page
  globals.css           Design tokens (colour, type, elevation, easing), reveal animation
  icon.svg              Favicon

components/
  Nav.tsx               Sticky nav + mobile menu
  Hero.tsx              Hero copy + CTAs
  HeroDashboard.tsx     Static app mockup with floating notification cards
  TrustBar.tsx          "Built around how instructors actually work" + demo-data disclaimer
  ProblemSection.tsx    Five pain points as chat bubbles
  SolutionSection.tsx   Six feature cards (bento layout, two with mini visuals)
  DashboardDemo.tsx     Section wrapper + cancellation state machine + toast
  LearnerDiscovery.tsx  Search chrome, filters, result cards
  InstructorProfileModal.tsx  Profile dialog (portalled, focus-trapped, Esc to close)
  HowItWorks.tsx        Three steps
  GradualAdoption.tsx   Existing system → platform → more bookings
  CancellationFlow.tsx  Five-step flow + phone notification mockup
  TrustSafety.tsx       Six trust commitments + non-claims disclaimer
  BenefitsChecklist.tsx Ten-point checklist
  FoundingProgramme.tsx Programme benefits + form
  SignupForm.tsx        Validated registration form, localStorage submission, success state
  FAQ.tsx               Accordion
  FinalCTA.tsx          Closing CTA
  Footer.tsx            Links (legal marked as placeholders)

  dashboard/
    AppShell.tsx        Sidebar + top bar + mobile tab bar
    DashboardPanel.tsx  Stats, today's lessons, cancellation card, learner requests
    panels.tsx          Calendar / Learners / Messages / Packages / Reviews / Earnings / Settings

  ui/
    Button.tsx  Icon.tsx  Avatar.tsx  Logo.tsx  Reveal.tsx  Section.tsx

lib/
  mockData.ts           All fictional instructors, lessons, requests
  cx.ts                 Class-name join
  scrollToId.ts         Smooth scroll with sticky-nav offset, respects reduced motion
```

## Design system

Defined as Tailwind v4 `@theme` tokens in `app/globals.css` — no default Tailwind blue or
indigo anywhere.

- **Ink** `#0a1512` (near-black green) for dark surfaces and text
- **Brand** `#0b5c46` deep emerald — primary actions and accents
- **Signal** `#c2ea55` lime — used sparingly for the "money" moments (refilled slot, founding CTA)
- **Clay** `#d9613f` — problems, cancellations, error states
- **Paper** `#f7f6f2` — warm page ground
- Display type: Plus Jakarta Sans (tight tracking); body: Inter (1.7 line-height)
- Layered, colour-tinted shadows (`--shadow-raise/float/lift`); spring easing on transform/opacity only

## Prototype behaviour to know about

- The registration form stores submissions in `localStorage` under `dsa.founding-instructors`
  and never sends a request. There is no backend and no external API.
- The cancellation demo runs on timers in `DashboardDemo.tsx` and resets on demand.
- Legal footer links are explicitly labelled **Placeholder**.
- All motion is disabled under `prefers-reduced-motion: reduce`.

## Next steps for MVP

1. **Backend and data model** — instructors, learners, availability rules, bookings, packages,
   payments, reviews. Postgres + an API layer; the mock shapes in `lib/mockData.ts` are a
   reasonable starting schema sketch.
2. **Auth and verification** — instructor sign-up, ADI verification/document upload, learner accounts.
3. **Real availability engine** — recurring availability, lesson durations, travel/buffer time,
   double-booking prevention. This is the hardest correctness problem in the product.
4. **Payments** — Stripe Connect so instructors are the merchant of record; deposits, package
   credits, refunds and the commission model.
5. **Cancellation and slot-fill service** — release rules, matching learners by area/transmission,
   notification fan-out (push/SMS/email), and a first-come booking lock.
6. **Notifications** — transactional email/SMS with a real provider, plus reminder scheduling.
7. **Search** — geospatial instructor search with real distance, ranking, and pagination.
8. **Instructor onboarding flow** — the actual "set up in fifteen minutes" wizard, plus
   diary import so adoption stays gradual.
9. **Trust and safety** — reporting, dispute handling, emergency cancellation policy, review moderation.
10. **Analytics and legal** — funnel instrumentation on the founding sign-up, and real
    privacy/terms/cancellation documents before any commercial launch.
