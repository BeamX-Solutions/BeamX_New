# BeamX Solutions website

Next.js (App Router, TypeScript) site, exported as static HTML.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site written to out/
```

Deploy the `out/` folder to any static host (cPanel, Netlify and so on), or connect the repo to Vercel, which detects Next.js on its own.

- Pages live in `app/<route>/page.tsx`. The home page is `app/page.tsx`.
- The header, footer, CTA band and icons live in `components/`.
- You can change links, email, phone and the Calendly URL once in `SITE` in `lib/site.ts`. The nav is `NAV` in the same file.
- Styles are in `app/globals.css`. Images are in `public/assets/`.

## To confirm before going live
Search the source for `TODO` to find each item:
- Written approval to name the clients (Perficient, NBA Anaocha, Maple Maven Designs)
- Verified results for each case study, plus 2–3 approved testimonials
- Beacon's new URL (`BEACON_URL` in `lib/site.ts`; it currently points to the old site's /products/beacon)
- Vision statement, diagnostic length, platform pricing model, US package prices
- University of Nigeria partnership details, Foundation impact numbers
- CAC RC number, US entity name and Delaware address, LinkedIn URL
- A form service for the contact form (it currently opens the visitor's email app)
- A higher-resolution founder photo (the current one is 345×230)
