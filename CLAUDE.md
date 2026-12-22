# constructions.homes: working notes for Claude

Read `AGENTS.md` too: this is Next.js 16, which differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.

## What this is

constructions.homes is a paid, stage-by-stage guide for US homeowners who hired a builder: new custom builds, renovations, additions and production-builder purchases. It tells them what to check at each stage, which red flags should pause a payment, and what to ask the builder. It is run by one founder, Gopal Karri, from India.

Plans are one-time payments, with no subscription: One stage $39 (3 months of access), All stages $199 (18 months), Extra month $19. The Framing stage and the Before-you-sign checklist are free. Launch code LAUNCH25 gives 25% off.

## Rules from the owner (always follow)

- **Write like a person, in paragraphs.** Articles, guides, emails, replies and posts are prose, not bullet-point lists. The owner has asked for this repeatedly. Lists are fine only where the thing is a checklist by nature.
- **No AI-looking design.** No arrows on buttons, no "·" separators, no uppercase orange eyebrow labels over headings, no cream backgrounds, no sparkle icons, no glows, no colored left borders, no rows of three icon cards, no pills above headlines, no made-up stats. White background, plain headings, real content.
- **Show drafts before anything goes out.** Emails, social posts and outreach are shown to the owner and sent only after he approves each one. Never mass-post in groups.
- **Never paste keys or secrets in chat or commit them.** The owner adds secrets in Vercel himself.
- **Don't type passwords into sign-in forms.** The owner signs in himself.
- **Ask before purchases, account changes, permanent deletions or accepting terms.**
- **Facts need sources.** Every figure in content has a source. Legal content (lien rules) says when it was checked and tells readers to confirm with an attorney.
- **Outreach uses only business emails that people publish themselves.** Never guess addresses.

## Stack

Next.js 16 App Router (JavaScript, not TypeScript), React 19, Tailwind 4, `src/proxy.js` (formerly middleware). Supabase for auth and data (US project). Vercel hosting, region iad1. Payments through Dodo Payments (live). Email through Resend for site mail, Zoho Mail for the owner's outreach inbox (hello@constructions.homes).

Environment variable names are in `src` (search `process.env`). Values live only in Vercel.

## Deploy

Production deploys from the `main` branch on GitHub; work happens on `redesign-us`.

```
git push origin redesign-us && git push origin redesign-us:main
```

Vercel builds in about 3 to 4 minutes. Check the production deployment is READY, then fetch the live page to confirm the change. Preview URLs (*.vercel.app) are noindex by design; that is expected.

Commit messages end with:

```
Co-Authored-By: Claude <noreply@anthropic.com>
```

Quick type check without a full build:

```
npx --no-install tsc --noEmit --allowJs --jsx preserve --skipLibCheck --module esnext --moduleResolution bundler --target esnext <files> | grep -vE "TS2307|TS7016|TS2875"
```

## Where things are

- `src/content/guides.js`, `guides-owners.js`, `guides-more.js`: the guides (prose). `guides-aeo.js` adds a short answer, FAQ and a short SEO title per guide.
- `src/content/blog/`: blog posts, registered in `index.js`. Posts can set `seoTitle` (60 characters or fewer, used as an absolute title).
- `src/content/stages/`: the paid stage checklists (server-only). `src/data/stages-public.js` is the public summary.
- `src/data/state-lien-rules.js`: lien and payment rules for all 50 states + DC, shown on `/build-in/[state]`. A monthly scheduled task checks for law changes and reports to the owner for approval before anything changes. `LIEN_CHECKED` holds the month last checked.
- `src/data/lien-waivers.js`: states with statutory waiver forms.
- `src/app/sample-project`: a fictional tracked build (sample data, labeled as such).
- `src/app/checklists/pre-drywall`: free printable checklist.
- `src/app/admin/analytics`: admin analytics (visitors, reads, sign-ups, revenue). Admin visits are excluded by the `admin_analytics` RPC.
- `src/app/llms.txt/route.js`: plain-text site map for AI assistants.
- `src/lib/seo/indexnow.js`: IndexNow submission. The daily cron (`/api/cron/daily`) sends guides and posts updated in the last 3 days to Bing. The key file is in `public/`.
- `supabase/migrations/`: schema notes. Some changes were applied directly to the database, so check the live schema before changing tables.

## SEO and AI visibility (as of Dec 2026)

Google Search Console and Bing Webmaster Tools are both set up, and the sitemap (128 URLs) was submitted to Bing on 2026-12-20. Google average position was around 14. In ChatGPT and Gemini tests, the site was found when asked about by name but not yet recommended for generic questions; competitors named were OwnerGC, HOME BLDR, Builder Brigade, Home Build Ready and Building Advisor. Our difference: one price with no subscription, made for people who hired a builder, state-specific rules.

## Open work

- Comparison pages: constructions.homes vs OwnerGC, vs HOME BLDR.
- Outreach to sites and bloggers that list home-building apps (drafts for approval).
- A recurring AI visibility check every two weeks (ChatGPT, Gemini, Google), reporting to the owner.
- Tidy remaining card layouts on the guides, blog and tools pages to match the design rules.
- Possible printable "Home Build Binder" digital product (~$24, credited toward the full plan), and an Etsy listing.
- Author bio for the owner (he has said to skip this for now).
