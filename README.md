# BeamX Solutions website

Static site with no framework. Pages live in `src/pages/`, and shared pieces (head, header, CTA, footer) live in `src/partials/`.

```bash
python3 build.py           # builds into dist/
python3 build.py --serve   # builds and serves on http://localhost:8000
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, cPanel and so on).
You can change links, email, phone and the Calendly URL once in the `SITE` dict in `build.py`.

## To confirm before going live
Search the source for `TODO` to find each item:
- Written approval to name the clients (Perficient, NBA Anaocha, Maple Maven Designs)
- Verified results for each case study, plus 2–3 approved testimonials
- Beacon's new URL (`BEACON_URL`; it currently points to the old site's /products/beacon)
- Vision statement, diagnostic length, platform pricing model, US package prices
- University of Nigeria partnership details, Foundation impact numbers
- CAC RC number, US entity name and Delaware address, LinkedIn URL
- A form service for the contact form (it currently opens the visitor's email app)
- A higher-resolution founder photo (the current one is 345×230)
