# Contact form + Website Analytics + SEO Audit — Setup

## 1. Run the SQL (Supabase → SQL Editor → New query → Run)

- `supabase/003_analytics.sql` — visitor tracking table + summary function
- `supabase/004_seo_audit.sql` — SEO audit results table

## 2. Copy the files

Copy the `app`, `components`, `lib` and `supabase` folders from the zip into your project and choose
**Replace the files**. Paste files only; don't replace whole folders.

## 3. Turn on tracking: `app/layout.tsx`

Add `<Analytics />` once, inside `<body>` (next to `<TrackingCodes />`):

```tsx
import Analytics from "@/components/analytics/Analytics";

<body>
  <TrackingCodes />
  {children}
  <Analytics />
</body>
```

Restart the dev server, open a few pages of the website, then open **Admin → Analytics**.

## 4. Contact form

`components/contact/ContactForm.tsx` is replaced with a version that sends to `/api/leads`.
Your `ContactSection.tsx` stays the same. Submissions appear in **Admin → Leads**.

---

## What gets recorded (per page view)

| Data | How |
|---|---|
| Page, title, time on page | Tracker in the browser |
| Visitor / session | Anonymous id in localStorage (new session after 30 min idle) |
| Device (mobile / tablet / desktop), OS (Windows, macOS, Android, iOS…), browser | User-agent |
| IP address | Request headers |
| Country, region, city | Vercel / Cloudflare headers, else free lookup at ipwho.is |
| Source | Referrer website (google.com, linkedin.com…) + `?utm_source=` campaigns |

Not tracked: `/admin` pages, bots (Google, Bing, uptime monitors…).

On localhost the location shows **"Local network"**. Real cities appear on the live site.

**Privacy:** IP and location are personal data (India DPDP Act / GDPR). Mention website analytics
in your privacy policy.

## SEO Audit

**Admin → SEO Audit → Run full audit** checks every page (Pages SEO list + published blogs):
title / description length, duplicates, H1, image alt text, canonical, noindex, Open Graph, schema,
word count, mobile viewport, server response time and HTML size. It gives a 0–100 score per page and
for the whole site, plus a fix hint for every problem.

- Local dev audits `localhost`; production audits `NEXT_PUBLIC_SITE_URL`.
- Pages are checked 4 at a time, so it never times out.
- Google rankings, clicks and impressions need **Google Search Console**. It can be connected later.

## New API routes

| Route | Use |
|---|---|
| `POST /api/track` | public, records a page view |
| `POST /api/track/leave` | public, time on page |
| `GET /api/admin/analytics?range=today\|yesterday\|7d\|30d\|90d` | summary for the admin |
| `GET /api/admin/analytics/visits?range=&page=&q=&visitor=` | visitor log |
| `GET /api/admin/seo-audit` | latest audit + site summary |
| `POST /api/admin/seo-audit` `{ paths: [...] }` | audit up to 8 pages |
