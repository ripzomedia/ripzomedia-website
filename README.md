# Ripzo Media - Website

Static website for **Ripzo Media** (ripzomedia.com), a premium video editing and content repurposing partner for doctors, private clinics and healthcare specialists in Europe.

Brand line: *Clinical precision. Creative storytelling.*

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home - dark hero, selected work, positioning, showreel, services, process, proof, contact CTA |
| `about.html` | About - the studio, founder Hasibur Rahman, values |
| `services.html` | Services - short-form editing, podcast repurposing, long-form editing, content management, process |
| `work.html` | Work - Global Joy Mission, Wellbeing Face, Smile Stories, Dr S R Khan, TestoLife BD |
| `contact.html` | Contact - enquiry form and contact details |
| `404.html` | Custom not-found page (served automatically by GitHub Pages) |

Everything is plain HTML/CSS/JS with relative asset paths. There is **no server-side code** - the site works as-is on GitHub Pages or any static host.

## Deploying on GitHub Pages

1. Create a new GitHub repository (for example `ripzomedia-site`). It can be public or private (Pages on a private repo needs a paid plan for the account/organization in some cases - a public repo is simplest and free).
2. Push **all files in this folder to the root of the repository**, including:
   - the `assets/` folder,
   - `favicon.ico`,
   - the `CNAME` file (it contains exactly `ripzomedia.com` - do not rename or edit it).
3. In the repository, go to **Settings > Pages**.
4. Under **Build and deployment**, set **Source: Deploy from a branch**, then choose the branch you pushed (usually `main`) and folder **`/ (root)`**. Save.
5. Under **Custom domain**, enter `ripzomedia.com` and save (the `CNAME` file in the repo does the same thing - both should agree).
6. Wait for the first deployment to finish (Settings > Pages shows the live URL), then complete the DNS steps below.
7. After DNS has propagated and the certificate is issued, tick **Enforce HTTPS** in Settings > Pages.

## DNS at Namecheap (pointing ripzomedia.com to GitHub Pages)

In Namecheap: **Domain List > ripzomedia.com > Manage > Advanced DNS**.

### Apex domain (ripzomedia.com)

Add four **A records** with host `@`:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

Remove any old A records or URL redirects for `@` that conflict with these.

### www subdomain

Add one **CNAME record**:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | www | `<username>.github.io` |

Replace `<username>` with the GitHub account name that owns the repository (just the account domain, no `https://`, no repository name).

### Notes

- DNS changes usually propagate within 30 minutes to a few hours (Namecheap TTL can make it up to 24h in rare cases).
- GitHub issues the HTTPS certificate automatically once DNS points correctly. Only after the certificate shows as approved should you tick **Enforce HTTPS**.
- You can verify DNS with: `dig ripzomedia.com +noall +answer` - it should return the four IPs above.

## Pre-launch checklist

- [ ] Open every page on a phone: hero text readable, menu works, buttons tappable.
- [ ] Check titles and meta descriptions on all 5 pages (already set - confirm they read well).
- [ ] OpenGraph/Twitter tags are present on all pages (og:title, og:description, og:type, og:url). Test the live URL in a sharing debugger after launch.
- [ ] Favicon loads: `favicon.ico` at the root plus the SVG icon at `assets/img/favicon.svg`.
- [ ] Visit `https://ripzomedia.com` and confirm the padlock (SSL) works and **Enforce HTTPS** is on.
- [ ] Click every nav and footer link on every page - no 404s.
- [ ] Test the contact form behaviour (see the form note below) and confirm enquiries reach `ripzomedia@gmail.com`.
- [ ] Watch the showreel links - they point to the current intro video on YouTube.

## Replacing placeholders later

- **Showreel / intro video:** the site links to `https://youtu.be/P-lOTmK66Q0` (60-second intro). When a full showreel exists, find-and-replace that URL in `index.html` and `work.html`.
- **Logo:** the header uses a text wordmark (Manrope, "RIPZO MEDIA" with a small geometric mark in CSS) because the final vector logo is not ready. When the vector master is finished, either replace the `.ripzo-logo` spans in the header of each page with the logo image/SVG, or drop the SVG into `assets/img/` and update the header markup on all pages.
- **Work samples:** the Work page uses generic template studio/portfolio images as placeholders for the five engagements. Replace the images in `assets/img/portfolio/800/` (and the matching `400/` versions used on the home page) with real stills or thumbnails, keeping the same filenames, or update the `src` paths in `work.html` / `index.html`.
- **Contact form backend:** the form is static-safe and currently has no working backend (the original template used a PHP mailer, which GitHub Pages cannot run, so it was removed). To make it send:
  - **Formspree (recommended):** create a form at formspree.io, then set the form's `action="https://formspree.io/f/<your-id>"` and `method="POST"` in `contact.html`. Note: the theme JavaScript intercepts `#tt-contact-form` and tries to post to `mail.php`; either remove/adjust that handler in `assets/js/theme.js`, or let the form submit natively to Formspree.
  - **Mailto fallback:** if no backend is wanted, change the submit button into a mail link to `ripzomedia@gmail.com`, or simply rely on the email address shown on the contact page.
- **Colors and fonts:** brand tokens live in `assets/css/theme.css` (CSS variables at the top) and `assets/css/ripzo.css` (brand overrides: IBM Plex Mono headings, Inter body, logo, dark sections). Change values there, not page by page.

## Brand reference

- Colors: Deep Obsidian `#0B0D10`, Graphite `#171C22`, Warm Off-White `#F2F0E9`, White `#FFFFFF`, Muted Teal `#4F9D96` (accent, sparingly), Mist Grey `#DCE5E4`, Silver Grey `#A9B5B5`.
- Fonts: IBM Plex Mono (headings and labels), Inter (body), Manrope (wordmark) - loaded from Google Fonts.
- Full guide: *Ripzo Media Complete Brand Guidelines v1.2*.
