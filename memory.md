# Project memory

## Product intent & audience

- FreebieNest — a premium freebies/rewards/deals discovery site (not a generic affiliate landing page); tagline: "Discover Amazing Freebies, Rewards & Special Deals."
- Worldwide audience (USA, UK, Canada, Australia, Germany, France, other countries); offers carry country-eligibility labels, only shown when verified.
- Monetization via a single CPA Smartlink, centralized as `SMARTLINK_URL` in config; all eligible CTAs (hero, offer details, featured/trending cards, discovery promos, bottom CTA) link to it.
- Compliance constraints: normal labeled links only ("Explore Offer", "View Details"); no forced redirects, hidden clicks, popups, or misleading download buttons; no promises of guaranteed rewards/payments; avoid framing clicks as earning incentives.
- Offer content is realistic placeholder data; real eligibility must be verified with the partner before promotion.

## Brand personality & voice

- Premium creative-marketplace feel: colorful, elegant, clean, professional — never dashboard-like, dark-theme, or gambling-flavored.
- Honest, friendly copy with conditional wording (no overclaiming rewards).

## Visual design & UX direction

- Light theme: white/light-grey background with pastel gradient accents (rose/amber/teal palette used).
- Large gradient hero banner, left-side category navigation, 5-per-row responsive offer grid, trending section with horizontal featured cards, bold gradient newsletter banner, dark professional footer.
- Reusable offer card component: image, title, short description, category label, country eligibility, Details button.
- 8 categories: Free Samples, Giveaways, Rewards, Gift Cards, Special Deals, Free Trials, Digital Freebies, Trending Offers.
- Search, category filtering, pagination (5 offers/page); newsletter form persists emails to Supabase with validation.
- Mobile-first responsive, semantic HTML, SEO-friendly structure, accessible nav/buttons, `lucide-react` icons per stack conventions.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind; `@/` path alias for imports; no extra UI/icon packages unless required.
- Single centralized smartlink constant so every CTA is maintainable and consistent.
- Newsletter storage uses Supabase (env-based config); validation on input with friendly success messages.
- Legal footer pages included: About Us, Contact, Privacy Policy, Terms & Conditions, Disclaimer, plus social links.

## Open questions & assumptions

- Country eligibility labels are placeholders — need verification before real campaigns go live.
- Whether the CPA network prohibits incentivized traffic (affects how CTAs can be worded) — copy currently avoids incentive framing.
- Privacy-friendly analytics choice not yet finalized.