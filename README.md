# BeamX Solutions website

Next.js (App Router, TypeScript) site, exported as static HTML.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site written to out/
npm test        # tests for the Netlify functions
```

The site is hosted on Netlify. `netlify.toml` holds the build settings, redirects from the old site's URLs, and security headers. Anything that needs a server (contact form, newsletter, white paper) is a Netlify Function in `netlify/functions/`, reached at `/api/<name>`. `npm run dev` doesn't run the functions; use `netlify dev` to try the forms locally.

Tracking (GTM, Meta Pixel, Mailchimp, Zoho SalesIQ) loads only in Netlify production builds, or when `ENABLE_TRACKING=1`.

- Pages live in `app/<route>/page.tsx`. The home page is `app/page.tsx`.
- The header, footer, CTA band and icons live in `components/`.
- You can change links, email, phone and the Calendly URL once in `SITE` in `lib/site.ts`. The nav is `NAV` in the same file.
- Styles are in `app/globals.css`. Images are in `public/assets/`.

## Environment variables
Set these in Netlify. TODO.md says what each one is for.

`RESEND_API_KEY`, `RESEND_AUDIENCE_ID`, `SUPABASE_URL`, `SUPABASE_KEY`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_BLOG_SUPABASE_URL`, `NEXT_PUBLIC_BLOG_SUPABASE_ANON_KEY`, and optionally `NEXT_PUBLIC_ONESIGNAL_APP_ID` and `WHITEPAPER_PDF_URL`.

## To confirm before going live
Search the source for `TODO` to find each item:
- Written approval to name the clients (Perficient, NBA Anaocha, Maple Maven Designs, Affixdot)
- Verified results for each case study
- Vision statement, diagnostic length, platform pricing model, US package prices
- University of Nigeria partnership details, Foundation impact numbers
- US entity name and Delaware address
- A booking or payment link for the Marketing Plan Workshop
- A lawyer's review of the privacy policy
- A higher-resolution founder photo (the current one is 345×230)
