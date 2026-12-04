# Deploying the PixelForge site

**Nothing has been deployed.** This file is the setup, prepared so a deploy is a few clicks once you decide.

Hosting a site publishes it: complete the "Before going live" list first.

## What the build produces

`npm run build` runs three steps in order: type-check, `vite build`, then `scripts/postbuild.mjs`. The output is `dist/`, plain static files:

- `index.html`, plus hashed JavaScript and CSS in `assets/`;
- `img/` (49 photographs × 3 sizes) and `shots/` (14 screenshots × 3 sizes), about 15 MB in total;
- `_redirects`: the single-page fallback, `/* /index.html 200` (Netlify and Cloudflare Pages);
- `_headers`: security headers and caching (Netlify and Cloudflare Pages);
- `robots.txt`, plus `sitemap.xml` once a domain is set;
- `og.jpg` (link-preview image), `apple-touch-icon.png` and `favicon.svg`.

Vercel uses `vercel.json`, which holds the same fallback and headers. Netlify uses `netlify.toml` for build settings.

## Settings for any host

| Setting | Value |
|---|---|
| Repository | `GaneshKotyala/Webpage` (git root is `G:\website`) |
| Base / root directory | `pixelforge-lab/prototype` |
| Build command | `npm run build` |
| Publish / output directory | `dist` |
| Node version | 20 (`.nvmrc`; Netlify also reads `NODE_VERSION` in `netlify.toml`) |
| `SITE_URL` | Your real domain, for example `https://yourdomain.in`. Without it, link previews use a relative image path, which some apps (including WhatsApp) may not show. |
| `INDEX` | Leave unset while reviewing. Set to `true` only when the site should appear in search. The landing page then becomes indexable; concept pages stay `noindex` whatever this is set to. |

## Decision: Netlify, with Netlify Forms and a published email

The enquiry form posts each brief to Netlify Forms. Netlify stores it, and can email it to you as a notification.

- **When it is on:** only in a build with `VITE_FORMS=netlify`. `netlify.toml` sets this, so it is on for every Netlify deploy and off everywhere else. Locally, the form still prepares a brief to copy.
- **Code:** `src/components/Contact.tsx` posts to `/__forms.html`. `public/__forms.html` is the static copy of the form that Netlify needs to register it, and the field names must match.
- **Spam:** a hidden honeypot field (`bot-field`) catches simple bots. Netlify also filters spam.
- **If sending fails:** the visitor sees "We could not send your brief just now", keeps the brief to copy, and can edit and retry. Nothing they typed is lost.
- **Email on the site:** `ganeshkotyala7@gmail.com`, set in `SITE.email` with `SITE.confirmed = true` in `src/data/content.ts`. It appears beside the form ("Prefer email?"), in the failed-send message and in the footer. The old placeholder is gone.

**One-time setup in Netlify** (you do these; they need your account):
1. Add a new project from Git: repository `GaneshKotyala/Webpage`, base directory `pixelforge-lab/prototype`. The rest comes from `netlify.toml`.
2. Project configuration > Forms: **enable form detection**, then trigger a new deploy. The "brief" form should then be listed.
3. Forms > Form notifications: **add an email notification** for the "brief" form, sent to `ganeshkotyala7@gmail.com`.
4. Send one test brief from the live site and check that it arrives in the Netlify dashboard and in your inbox.

## Choosing a host (research)

Researched 3 December 2026:

| | Netlify | Cloudflare Pages | Vercel |
|---|---|---|---|
| SPA fallback | `_redirects` (included) | Automatic when there is no top-level `404.html` (our case); `_redirects` also read | `vercel.json` rewrite (included) |
| Headers file | `_headers` | `_headers` | `vercel.json` |
| Contact form without publishing an email | **Yes: Netlify Forms.** Submissions became free and unlimited on the Free plan in April 2026. React forms need a static copy of the form in the built HTML. | No built-in forms | No built-in forms |
| Free plan | Credit-based (300 credits a month). Bandwidth costs credits, and published rates differ (10–20 credits per GB), so check before relying on it. | 500 builds a month, up to 20,000 files, 25 MiB per file | Hobby plan, non-commercial use only |

**Chosen: Netlify**, because it fixes the biggest problem a visitor hit: before this, someone who wanted a website could not reach you, because the contact form only prepared text to copy.

This is now built (see above).

Without Netlify Forms, the published email alone still works on any of the three hosts (the form then opens the visitor's email app). Vercel's free plan does not allow commercial use, so it does not fit a studio site.

## Before going live

1. **Contact:**
   - Complete the Netlify Forms setup above (form detection and an email notification).
   - Send a test brief.
2. **Domain:** set `SITE_URL`. Point the domain's DNS at the host, which issues HTTPS automatically.
3. **Search:** set `INDEX=true` when you want the landing page in search results.
4. **Check on the deployed URL:**
   - open a deep link such as `/concepts/kronos/monolith` directly and refresh it;
   - open an unknown URL;
   - share the home link in WhatsApp to see the preview;
   - run `node qa/suite.mjs https://your-url` from `pixelforge-lab/qa`.
5. **Production site:** this lab is separate from `pixelforge-rebuild`. Decide whether this site replaces it or lives at a new address.

## Known limits

- Unknown URLs show the site's own 404 page but return HTTP 200. That is normal for a single-page app on static hosting. The 404 page is `noindex`.
- Fonts and images are served from the same host. There are no third-party scripts, analytics or cookies, so no cookie banner is needed.
- Only Chromium was tested; see `../reports/QA_REPORT.md`.
