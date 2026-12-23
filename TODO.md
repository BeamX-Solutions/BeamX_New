# Bringing features over from the old site

The old site is `Documents/beam_x_solutions` (React + Vite on Netlify). This list covers what it had that this site doesn't yet.

## Ground rules for everything below

Port what each feature does, not how the old site looked.

- **Design:** build new pages from the existing pieces. Heroes use `page-hero` + `hero-split` + `Rebus`. Headings use `section-head` with `Glyph` words and `quiet` spans. Content uses `card`, `split`, `rows`, `steps`, `cases`, `packages`, `checklist`, `chips` and `table-wrap`. FAQs use `faq` + `<details>`. Pages end with the `Cta` band. Don't bring back Tailwind, framer-motion, lucide or the old gradients and cards.
- **Motion:** add new blocks to the reveal list in `components/Motion.tsx` and `globals.css`, or mark them with `data-reveal`. Respect `prefers-reduced-motion`.
- **Copy:** match the new voice, which is plain and short. Since December 2026 the lead offer is **BeamX Orbit** (data → decisions → action: See / Decide / Act), taken from the Orbit pitch deck; consulting practices, GDI and the Foundation support it. Write about decisions and outcomes, not "data analytics & AI consultancy".
- **Config:** put URLs, keys and contact details in `SITE` in `lib/site.ts`. Every page gets `pageMetadata()`.
- **Architecture:** the site is a static export (`output: "export"`), so Next.js API routes and server actions won't work. Anything with a backend needs Netlify Functions (reuse the old ones in `beam_x_solutions/netlify/functions`), the existing Render backends, or a third-party service. The site is on Netlify (task 0.1).
- **Dependencies:** keep them light. Add a package only when the feature can't reasonably be built without it.

Legend: 🔴 must happen before launch · 🟠 high · 🟡 medium · ⚪ low · ❓ needs a decision first

---

## 0. Decisions

- [x] 0.1 **Hosting: Netlify.** Reuse the old Netlify functions, and put redirects and headers in `netlify.toml`.
- [x] 0.2 **Canonical domain: `beamxsolutions.com`, no www.** `SITE.SITE_URL` is updated. www must 301 to the apex domain.
- [x] 0.3 **Beacon lives inside this site**, at `/platform/beacon`. `SITE.BEACON_URL` changes to that path.
- [x] 0.4 **All four offers stay**, each in its new home:

  | Offer | New URL |
  |---|---|
  | Business Reporting (Paystack: $597 for 3 months, $995 for 6 months) | `/consulting/business-reporting` |
  | Marketing Plan Workshop (₦100k, shown against ₦250k) | `/consulting/marketing-plan-workshop` |
  | Beacon Pro | `/platform/beacon/pro` |
  | Loan Approval Model demo | `/platform/loan-approval-model` |

  The Luna waitlist is retired, because Luna is live.
- [x] 0.5 **All three testimonials and the Affixdot case study are approved.**
- [x] 0.6 **The whole marketing stack stays:** GTM, Meta Pixel, Zoho SalesIQ, OneSignal and Mailchimp. Resend stays for email.

## 1. Must happen before launch 🔴

- [x] 1.1 **Keep Beacon working.** Today `SITE.BEACON_URL` points at a page on the old site, which goes away when this site replaces it. Rebuilt: landing at `/platform/beacon`, free assessment at `/platform/beacon/assessment`, Beacon Pro at `/platform/beacon/pro`.
  - [x] Landing page, in the new design: how it works, what's in the report, and Beacon vs Beacon Pro.
  - [x] Assessment form and results, connected to `beamx-scorecard.onrender.com` (and `-v2` for Pro). Results need score rings in the `report`/`ring` style, a PDF download, an "email me the report" option, an email-consent checkbox and a book-a-call prompt.
  - [x] Wake the Render backend when the page loads (`wake-scorecard-backend`).
- [x] 1.2 **Make the contact form actually send.** Replace the current `mailto:` with a `send-email` function through Resend.
  - [x] Add an optional phone field.
  - [x] Add Cloudflare Turnstile, the honeypot field and the random-letter spam filter.
  - [x] Show inline success and error states in the new form style.
- [x] 1.3 **Redirect the old URLs** with 301s to their new homes:

  | Old URL | New home |
  |---|---|
  | `/services` | `/consulting` |
  | `/products` | `/platform` |
  | `/products/beacon` | `/platform/beacon` |
  | `/products/beacon-assessment` | `/platform/beacon/assessment` |
  | `/products/beacon-pro-assessment` | `/platform/beacon/pro` |
  | `/products/perficient-logistics` | `/work#perficient` |
  | `/products/maple-maven-designs` | `/work#maple-maven` |
  | `/products/affixdot` | `/work#affixdot` |
  | `/products/loan-approval-model` | `/platform/loan-approval-model` |
  | `/products/luna/waitlist` | Luna |
  | `/business-reporting` | `/consulting/business-reporting` |
  | `/marketing-plan-workshop` | `/consulting/marketing-plan-workshop` |
  | `/managed-intelligence` | `/consulting/business-reporting` |
  | `/tools` and `/tools/*` | `/platform` |
  | `/blog` and `/blog/*` | the blog subdomain |
  | `beamxsolutions.netlify.app` | the canonical domain |

  `/whitepaper` and `/privacy-policy` aren't in the table because tasks 2.4 and 1.4 rebuild them.
- [x] 1.4 **Privacy policy page** at `/privacy-policy`, in the new layout. Update it for the current tools (Resend, analytics, push, chat), and link it from the footer and next to every form.
- [x] 1.5 **Custom 404 page** (`app/not-found.tsx`) in the new style, with links to the main sections.

## 2. Lead capture 🟠

- [x] 2.1 **Newsletter sign-up.** Rebuild the popup as a new-style dialog.
  - [x] Ask for name and email, with Turnstile.
  - [x] Show it after 4 seconds or when the visitor moves to leave. Close on Esc. Don't show it again for 14 days after it's closed.
  - [x] Reuse the `subscribe` function.
- [x] 2.2 **Double opt-in.** Reuse `confirm-subscription`, and show a short "subscription confirmed" notice when someone returns with `?confirmed=true`.
- [x] 2.3 Inline newsletter form in the footer or the home page, which is quieter than the popup. Include unsubscribe and the already-subscribed check (`check-subscription`).
- [x] 2.4 **Gated white paper** at `/whitepaper`: a summary of the white paper, an email gate through `whitepaper-gate`, and the February 2026 PDF moved to `public/`. Link it from the footer and the About or GDI page.
- [x] 2.5 Web push through OneSignal, loaded only on the live domain.
- [x] 2.6 Zoho SalesIQ chat widget.

## 3. Analytics and tracking 🟠

- [x] 3.1 Google Tag Manager (`GTM-NXRQ6HVG`), including the noscript iframe and a pageview on each route change.
- [x] 3.2 Meta Pixel (`1915860385931510`).
- [x] 3.3 Mailchimp site script.
- [x] 3.4 Track the important clicks: Book a free call, form submits, and the Beacon, Luna and Stellar launches.

## 4. SEO and technical setup 🟠

- [x] 4.1 Generate `sitemap.xml` and `robots.txt` (`app/sitemap.ts` and `app/robots.ts` work with static export).
- [x] 4.2 Add canonical URLs, `og:url`, `og:image` (make a branded share image) and Twitter card tags to `pageMetadata()`.
- [x] 4.3 Organization and WebSite JSON-LD: name, logo, address, phone, email and social profiles.
- [x] 4.4 Complete the icon set and add `site.webmanifest`: 16px, `favicon.ico`, and the 192px and 512px Android icons.
- [x] 4.5 Security headers: `X-Frame-Options`, `HSTS`, `nosniff`, `Referrer-Policy` and `Permissions-Policy`. These go in the host config, not Next.js, because the site is a static export.
- [x] 4.6 Tests for the ported functions. `npm test` runs `netlify/tests/functions.test.js`.

## 5. Content 🟡

- [x] 5.1 **Testimonials section** on `/work`, and maybe the home page, using the three approved quotes and photos. Use a new-style quote block, not the old auto-rotating carousel.
- [x] 5.2 **Case study results.** Bring the before/after results into the `/work` cases as `figures`, for example Maple Maven's lead conversion going from about 4% to 12%. They need checking first, per the existing TODO.
- [x] 5.3 Affixdot case study on `/work`, with the anchor `#affixdot`.
- [x] 5.4 Latest three blog posts on the home page, from the blog's Supabase. Because the site is static, either fetch them in the browser or fetch at build time and rebuild when new posts go out.
- [x] 5.5 Add Blog and Contact to the main menu (`NAV` in `lib/site.ts`).
- [x] 5.6 Merge the old FAQs into the new pages, rewritten in the new voice:
  - Contact page: industries, project length, ongoing support, data security, existing systems, what makes BeamX different.
  - Consulting page: setup time, what data we need, NDA, cancelling, sample deliverables, no technical skills needed, working with little data.
- [x] 5.7 Business hours on the contact page: Mon–Fri, 9am–5pm WAT.
- [x] 5.8 Social links in the footer: LinkedIn, Facebook and X alongside Instagram. Confirm the URLs (LinkedIn is already a TODO).
- [x] 5.9 **Business Reporting page** at `/consulting/business-reporting`: the three parts (dashboard, monthly reports, AI agent), pricing as `packages` with the Paystack links, and its FAQ. Link it from the Data practice area and the Consulting menu.
- [x] 5.10 **Marketing Plan Workshop page** at `/consulting/marketing-plan-workshop`: the 4 steps, what you leave with, and the price (₦100k, shown against ₦250k). Link it from the Marketing practice area and the Consulting menu.
- [x] 5.11 Add the Business Profitability Audit and Customer Analysis to the Consulting practice areas.
- [x] 5.12 List Beacon Pro on `/platform` and in the GDI menu.
- [x] 5.13 **Loan Approval Model demo** at `/platform/loan-approval-model`, presented as a sample model. It calls `loan-approval-api`, with `wake-loan-backend` waking the backend first.

## 6. Low priority ⚪

- [x] 6.1 "Tools we work with" logo strip (Snowflake, Databricks, AWS, Tableau, Power BI and others), styled to match `TrustedBy`.
- [x] 6.2 Make the footer year update without a rebuild (it's fixed at build time today).

## Not bringing over

- Placeholder team members ("Michael Chen" and "Sarah Johnson") and the unsupported stats (75%, 90%, 100%).
- The Mission/Vision/Goal tabs and the typewriter heading on About. The new About page already covers this.
- The page loading spinner, the unused rating modal, and the "redirecting to blog" page (task 1.3's redirects replace it).

---

## Status (14 December 2026)

Everything above is built, and `npm run build`, `npm run typecheck` and `npm test` pass. Tested end to end in Edge on 14 December 2026: contact form, white paper, footer unsubscribe, Beacon, Beacon Pro (report, PDF, email) and the loan demo all work. Newsletter sign-up is blocked by the Supabase key (below). Nothing is committed yet.

## Still needs you

- [ ] **Netlify environment variables** (Site configuration > Environment variables):

  | Variable | Used by |
  |---|---|
  | `RESEND_API_KEY`, `RESEND_AUDIENCE_ID` | contact form, newsletter, white paper |
  | `SUPABASE_URL`, `SUPABASE_KEY` | newsletter double opt-in (`pending_subscriptions` table) |
  | `TURNSTILE_SECRET_KEY` | bot checks in the functions |
  | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | the Turnstile widget (was `VITE_TURNSTILE_SITE_KEY`) |
  | `NEXT_PUBLIC_BLOG_SUPABASE_URL`, `NEXT_PUBLIC_BLOG_SUPABASE_ANON_KEY` | latest posts on the home page (were `VITE_…`) |
  | `NEXT_PUBLIC_ONESIGNAL_APP_ID` | optional; web push |
  | `WHITEPAPER_PDF_URL` | optional; defaults to `/downloads/` on this site |

  `NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.
- [ ] **Newsletter sign-up fails (500).** `SUPABASE_KEY` is the anon key, and row-level security blocks it from writing to `pending_subscriptions`. Use the project's service_role key instead (Supabase > Project Settings > API). It is only used by the Netlify functions, never sent to the browser. Then re-test sign-up and the confirmation link.
- [x] The three Render backends allow `https://beamxsolutions.com` (checked 14 December 2026).
- [ ] A booking or payment link for the Marketing Plan Workshop. The old button went nowhere; it uses Calendly for now (`BOOKING_URL` in `app/consulting/marketing-plan-workshop/page.tsx`).
- [ ] Legal review of `/privacy-policy`.
- [ ] Confirm the before/after results on `/work` with each client.
- [ ] In OneSignal, set the site to "Custom Code" with `beamxsolutions.com` (no www) as the site URL.
- [ ] After launch, submit `https://beamxsolutions.com/sitemap.xml` in Google Search Console.
