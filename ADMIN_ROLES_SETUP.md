# Admin roles setup

Is order mein karein. SEO user step 5 ke baad hi banayein.

## 1. Files copy karein
Zip ka content project root mein daalein. Sirf 2 purani files replace hoti hain:
`components/admin/AdminShell.tsx` aur `app/admin/(panel)/layout.tsx`. Baaki sab nayi files hain.

## 2. SQL chalayein
`supabase/admin-roles.sql` mein `YOUR-ADMIN-EMAIL@example.com` ki jagah apna current admin login email likhein,
phir Supabase > SQL Editor mein run karein. Ant mein un tables ki list aayegi jin par tracking lagi hai.
Yeh naya code deploy karne se PEHLE karein, warna aapka apna admin access block dikhega.

## 3. lib/supabase/admin.ts (IP + user tracking)
`createClient` ke options mein `global` line jodein:

    import { auditFetch } from "@/lib/admin/audit";

    createClient(url, serviceKey, {
      // ...jo options pehle se hain
      global: { fetch: auditFetch },
    });

## 4. middleware.ts (SEO team ko block karne wala guard, zaroori)
Jahan logged-in user mil jaata hai, uske turant baad:

    import { roleGuard } from "@/lib/admin/guard";

    const blocked = roleGuard(request, user);
    if (blocked) return blocked;

- `user` `supabase.auth.getUser()` se aana chahiye, `getSession()` se nahi.
- matcher mein dono hone chahiye: `"/admin/:path*"` aur `"/api/admin/:path*"`.

## 5. app/api/auth/login/route.ts (login ka IP record)
Login successful hone ke baad:

    import { logEvent } from "@/lib/admin/audit";

    await logEvent(req, data.user, "login");

## 6. Check karein
1. Master se login > Users > ek SEO user banayein.
2. Incognito mein SEO user se login. `/admin/leads` aur `/admin/users` kholne par `/admin/seo` par wapas aana chahiye.
3. SEO user se ek post edit karein. Master ke Activity Log mein naam, IP aur old/new value dikhni chahiye.

## Access badalna
`lib/admin/roles.ts` ki `SEO_ALLOWED` list mein page aur uska API path dono jodein.
Agar kisi allowed page par "You do not have access" aaye, to uska API path is list mein nahi hai.

## Naya table banayein to
`admin-roles.sql` dobara run karein, tracking us par bhi lag jaayegi.
