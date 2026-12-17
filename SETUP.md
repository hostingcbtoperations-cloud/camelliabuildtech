# Google Index & Rank: setup

## 1. Files
Zip ke folders project root me copy karein (`app`, `lib`, `supabase`). Koi purani file replace nahi hoti.
`npm i server-only @supabase/supabase-js` (agar pehle se nahi hai).

## 2. Database
Supabase > SQL Editor me `supabase/migrations/20261217_google_index.sql` run karein.

## 3. Google
1. console.cloud.google.com > project banayein > **Google Search Console API** enable karein.
2. IAM & Admin > Service Accounts > naya account > Keys > Add key > JSON download karein.
3. Search Console > Settings > Users and permissions > Add user: service account ka email, permission **Full**.

## 4. .env.local (aur hosting par bhi)
```
NEXT_PUBLIC_SUPABASE_URL=...            # pehle se hai
SUPABASE_SERVICE_ROLE_KEY=...           # Supabase > Settings > API keys
GOOGLE_SERVICE_ACCOUNT_EMAIL=...        # JSON ka client_email
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"   # JSON ka private_key
GSC_SITE_URL=sc-domain:yourdomain.com   # URL-prefix property ho to: https://www.yourdomain.com/
GSC_SITEMAP_URL=https://www.yourdomain.com/sitemap.xml   # live site, localhost nahi
SERPER_API_KEY=...                      # optional, live rank ke liye (serper.dev)
```
`SUPABASE_SERVICE_ROLE_KEY`, Google key aur Serper key ke naam me `NEXT_PUBLIC_` kabhi na lagayein. JSON file git me commit na karein.

## 5. Sidebar
Jahan "SEO Audit" aur "Keywords" ke links hain, wahan `/admin/google-index` ka link "Google Index & Rank" naam se add karein.

## 6. Chalayein
`npm run dev` restart > `/admin/google-index` > **Sync pages & rank** > **Check index status**.
