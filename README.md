# CrawlGuard website

Next.js (App Router, `cacheComponents` on) site for **CrawlGuard**, a crawl space and foundation
moisture-defense company based in Florence, SC (service-area business, no public street address).
Not related to the Asheville, NC "CrawlGuard LLC".

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000 (use -p 3100 if 3000 is taken)
npm run build && npm run lint
```

## Launch safety switch

The site is **noindex + `Disallow: /`** until `ALLOW_INDEXING=true`. Set it, along with `SITE_URL`,
only when the real domain is connected and the placeholders below are resolved.

## Structure

```
src/content/services.ts   8 services (copy, FAQs, steps, GBP category + GBP description per service)
src/content/markets.ts    3 market hubs: Florence (core), Columbia, Myrtle Beach (extended)
src/app/services/[slug]   service pages     (generated from services.ts)
src/app/service-areas/[slug]  market pages  (generated from markets.ts)
public/projects/<slug>/   one folder per project: project.json plus that job's photos
src/content/projects.ts   loads those folders (ALL CURRENT ENTRIES ARE SAMPLES, see below)
src/app/projects          hub (/projects), by-service lists (/projects/service/[service]),
                          project pages with gallery (/projects/[slug])
src/app/schedule-inspection   conversion page + form (Server Action)
src/components/GoogleReviews.tsx  homepage Google reviews embed (widget env vars)
src/lib/site.ts           phone, name, URL, indexing flag, reviews config
```

About lives on the homepage (`/#about`); there is no separate About page.

### Projects and internal linking

Each project lists the services it involved (first = primary). That one field drives all links:

- Service page -> "Recent projects we're proud of" -> each matching project + "See all" list
- Project page -> its service pages, its market page, and "More ... projects"
- Market page -> "Recent projects in <market>"
- Homepage "Our work" strip and the services hub featured project -> project pages
- Service page "Related ... projects" -> matching projects and the by-service list

Homepage order: hero, "what's going on under your home", services grid, about, our work,
Google reviews, call to action. Services hub: intro, service grid, featured project, call to
action. A service page: what it is, what's included, photo, related projects, call to action.
A project page: short blurb, the photo gallery, call to action.

**Sample projects:** every entry is `placeholder: true`. They show a "Sample" label, are `noindex`,
and are left out of the sitemap, and listing pages stay `noindex` until at least one real project
exists. Cache Components requires at least one project at build time, which is why samples exist.
To publish a real project, copy `public/projects/_template/` to `public/projects/<slug>/`,
set `placeholder` to false, add the photos named in `project.json`, then delete the sample folders.

Add a service or market by editing the content file; routes, sitemap, nav, footer, and schema
update automatically.

### Multi-market rules

- **Layer 1:** service pages are evergreen and written for Florence/Pee Dee first.
- **Layer 2:** one hub per market (Florence, Columbia, Myrtle Beach) with genuinely local content.
- **Layer 3 (not built yet):** market x service pages (for example
  `/service-areas/columbia-sc/crawl-space-encapsulation`) only for 2-3 top services, and only when
  each has unique content and real local proof. Never generate a full city x service matrix.
- Do not create Google profiles for Columbia or Myrtle Beach without a real, staffed location.

## Open items to confirm with the client (nothing below is claimed on the site yet)

- [ ] **Real phone number** (placeholder `(843) 555-0100` in `src/lib/site.ts`)
- [ ] **Domain** connected -> set `SITE_URL`, then `ALLOW_INDEXING=true`
- [ ] **Form delivery**: set `INQUIRY_WEBHOOK_URL` (Formspree/Make/Zapier/CRM). Until set, the form
      tells visitors to call and logs the submission server-side. Test end to end before launch.
- [ ] **Is the inspection free?** Copy says "Schedule an inspection" on purpose.
- [ ] **License / registration, insurance, warranty, financing**: omitted until confirmed. SC has no
      encapsulation license class; confirm what the client holds and show it.
- [ ] **What "moisture monitoring" includes** (sensors, alerts, plans, pricing). Copy is generic.
- [ ] **Which foundation repair methods** they perform (piers, wall anchors, etc.) before adding
      sub-pages. Copy is deliberately method-neutral.
- [ ] **Does "floor leveling" mean crawl-space floor/joist support, slab/concrete leveling, or both?**
- [ ] **Real photos**: every `<Photo shot="...">` is a labeled placeholder and doubles as the client's
      shot list. Do not present stock/AI images as real work, crew, or before/afters.
- [ ] **Market copy** for Columbia and Myrtle Beach is a first draft. Verify local specifics and
      housing types (crawl space prevalence on the Grand Strand) before investing more there.
- [ ] **About section** (homepage): add the owner's name, photo, and story. Don't add years in
      business, "family-owned", or credentials until confirmed.
- [ ] **Real projects**: replace the 7 samples (get homeowner permission for photos; don't show
      street addresses).
- [ ] **Google reviews embed**: once the Business Profile is verified, connect a widget (see below).

## Google reviews embed

Google has no official review embed, so the homepage section uses a widget provider connected to the
Business Profile. Set one in `.env.local`:

- `NEXT_PUBLIC_REVIEWS_ELFSIGHT_ID` (Elfsight "Google Reviews" app id), or
- `NEXT_PUBLIC_REVIEWS_IFRAME_URL` (any provider's iframe embed URL)

Also set `NEXT_PUBLIC_GOOGLE_PROFILE_URL` and `NEXT_PUBLIC_GOOGLE_REVIEW_URL` for the "Read all
reviews" and "Leave a review" buttons. Until configured, a labeled placeholder shows (never fake
reviews). Do not add AggregateRating schema for your own reviews. The widget integration has not been
tested against a live profile yet.

## Not built yet (suggested next)

FAQ hub, Resources/blog (cost, vapor barrier vs. encapsulation, humidity targets, sagging floors,
post-storm), Google Analytics/Search Console, call tracking, OG images, favicon/logo, project photo
lightbox.
