# CHNANJ

Next.js App Router, React, Supabase and Swiper. This app uses the public content snapshot in data/ until you connect Supabase. Article bodies and member biographies use structured rich text. React renders their text and formatting without parsing or injecting HTML.

## Start locally

Use Node 24 and npm. In a fresh checkout run the following from the directory containing this README.

```powershell
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm run dev
```

Visit http://localhost:3000. With empty credentials, public content is available. Login, recovery and contact submissions require Supabase. The app does not send demo submissions to the original site.

## Connect a fresh Supabase project

1. Open the Supabase SQL Editor. Run **supabase/setup.sql** once. It includes the tables, permissions, row-level security policies and the complete seed. You can also run schema.sql followed by seed.sql if your editor limits file size.
2. In .env fill NEXT_PUBLIC_SUPABASE_URL with the project URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY with the project's publishable key and SUPABASE_SECRET_KEY with a server-only secret key. Set NEXT_PUBLIC_SITE_URL to your public origin without a trailing slash. Leave it as http://localhost:3000 for development. Never put the secret in a NEXT_PUBLIC_ variable, source control or a client bundle.
3. Enable email/password authentication. In Supabase Authentication URL Configuration set the Site URL and allow the exact password recovery redirect, for example http://localhost:3000/reset-password. Add the production equivalent when deploying.
4. Invite a real test user in Supabase Auth. A public directory entry does not create a login. No passwords, sessions or account ownership were scraped or seeded. To enable username login, after verifying the account, run this in SQL Editor with its real UUID.

```sql
insert into public.member_usernames (username,user_id)
values ('example', '00000000-0000-0000-0000-000000000000');
```

5. Restart the development server or rebuild production after changing .env. Verify login by email, optional username login, recovery, logout and a contact message. Confirm the message appears in contact_messages in the Supabase dashboard. Messages are stored privately. This app has no outbound contact email integration.

### Seed from the command line

If you prefer to use the API, run **supabase/schema.sql** in SQL Editor first. Then run the following with .env configured.

```powershell
npm run seed
```

The command upserts articles, member_profiles and site_collections and verifies public reads. Matching content IDs are overwritten. It leaves authentication, aliases and messages alone. Use only one seed method. The SQL files target a dedicated project. Review existing grants and policies before applying them to a shared database.

## Contents

- 74 article URLs and 24 unique members. Two additional public URLs resolve to existing profiles, so the seed includes 26 profile routes. The directory preserves all 24 entries in their original order.
- Nine named collections for the two blog listing pages, carousel, recent posts, sidebar, search index, resources, directory and two gallery formats. Albums contain 34 photos, including six initially hidden photos. The older grid has 20 entries.
- The original /member-guidlines spelling is preserved. Login and forgot-password screens use the public designs. The private account and password update screens are new, limited to Supabase account access. No private member portal, registration approval process, original CMS or billing data was available.
- The page layouts and institutional copy live in components/Pages.jsx. Shared rendering lives in Content.jsx, Header.jsx and Footer.jsx. Interactive.jsx and Effects.jsx handle the interactive portions. Fonts, images and theme styles live under public/. Google Fonts and external links or embeds need internet access.
- The public tables are readable by visitors. Keep private information out of them. The search index, listing summaries and featured lists are snapshots. Update the relevant collections alongside an article edit. Re-seeding replaces matching records with the files in data/.
- Before public deployment configure spam protection and rate limits for contact and login, review public member details, configure production Auth email delivery, and test with authorized accounts. The original site's CAPTCHA keys are not reused.

## Verification

```powershell
node scripts/seed.mjs --check
npm run build
npm start
```

In a second terminal run `npm test` with Google Chrome installed. Set TEST_URL to override the default http://127.0.0.1:3000. Use `npm test -- --routes` for HTTP checks without a browser. The tests do not create real accounts or valid contact submissions.

The public reference is a moving site. Exact results for all devices, authenticated workflows, dynamic post order, slide timing, embedded services and every visual transition are not guaranteed.

Run node scripts/layouts.mjs against a running server to check 390 and 1440 pixel widths with scripts, images and remote assets disabled. Run node scripts/seed.mjs --sql to regenerate seed.sql and setup.sql from the local JSON records and schema.

## Visual comparison pass

The latest public content snapshot preserves the original nonbreaking spaces, search bylines and carousel selection. The original feed varies between visits. Re-run the seed only if you want to replace existing editorial records with this snapshot. Member share buttons are rendered in React once the browser URL is known. They do not load the original ShareThis tracking script. The gallery uses the same Fancybox 5 viewer as the public reference, integrated through a client-side module. Confirm the project's Fancyapps license covers deployment. The npm package includes the license terms.

## Existing installations

For a database already populated before the CHNANJ rename, run supabase/rename-brand.sql in the Supabase SQL Editor before switching traffic. This changes editorial JSON and article IDs without replacing the dataset or touching credentials, usernames or contact submissions. The previous article links redirect to the new URLs. New projects need only supabase/setup.sql.

Set NEXT_PUBLIC_SITE_URL to the deployed origin. Verify administrator@chnanj.com and the LinkedIn company handle chnanj before publishing.
