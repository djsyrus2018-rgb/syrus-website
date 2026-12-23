# AI Handoff Guide — SYRUS Official Portfolio Website

Read this file first before making any edits to this project. It captures the architecture, live infrastructure, design rules, and non-negotiable invariants for **SYRUS** (`https://www.djsyrus1996.com`).

---

## 1. Live URLs & Hosting

- **Primary Custom Domain:** `https://www.djsyrus1996.com` (purchased and verified on Vercel; apex `djsyrus1996.com` 308-redirects to `www.djsyrus1996.com`)
- **Vercel Production Alias:** `https://syrus-website.vercel.app`
- **GitHub Repository:** `https://github.com/djsyrus2018-rgb/syrus-website` (`main` branch)
- **Auto-Deploy:** Every push to `origin/main` automatically builds and deploys on Vercel within ~10 seconds.

---

## 2. Tech Stack

- Pure static HTML, CSS, and vanilla JavaScript — **zero frameworks, zero build step, no Node/npm required**.
- Bilingual (**English / Burmese** `EN / မြန်မာ`) with `localStorage` persistence (`syrus_lang`).
- Preview locally with:
  ```bash
  python3 -m http.server 8765
  ```
  Then open `http://localhost:8765`.

---

## 3. File Map

| Path | Purpose |
| --- | --- |
| `index.html` | Page structure (`01`–`07` sections), SEO metadata, Open Graph/Twitter tags, JSON-LD `@graph`, Google Search Console verification tags |
| `css/styles.css` | Complete **Midnight Sky** design system, responsive layout, Burmese typography (`Noto Sans Myanmar`) |
| `js/content.js` | **Single source of truth** for all bilingual EN/MY text, URLs, embeds, gallery photos, ventures, Press Kit Google Drive links, and phone numbers |
| `js/app.js` | UI controller: language switcher, Music/Social renderer, 2-per-page paginated Visuals gallery + Lightbox, Ventures, Press Kit, Contact form (FormSubmit AJAX) |
| `robots.txt` | Crawler rules pointing to `https://www.djsyrus1996.com/sitemap.xml` |
| `sitemap.xml` | XML sitemap for `https://www.djsyrus1996.com/` |
| `assets/images/` | Optimized web photos (Hero portraits, About profile portrait, 8 Visuals gallery photos) |
| `assets/logos/` | Artist and business logos (`syrus-logo-3d.png`, `syrus-logo-white.png`, `lumina.png`, `syrus-tv.jpg`, `the-mixing-academy.png`, `emc-dj.png`) |
| `assets/syrus-press-kit.jpg` | Official press kit sheet linked from `#about` |
| `photo/` *(ignored)* | Local raw high-resolution photos — excluded from git and Vercel |
| `SYRUS-Website-Backup.zip` *(ignored)* | Local backup archive generated via `git archive` |

---

## 4. Strict Rules & Invariants (DO NOT BREAK)

1. **Permanent Midnight Sky Theme:**
   - `--bg: #0A101B`, `--bg-soft: #101928`, `--surface: #152134`, `--sky: #38BDF8`, `--text: #F8FAFC`, `--text-muted: #B6C7DC`.
   - Use `Noto Sans Myanmar` for Burmese (`html[lang="my"]`). Do not revert to light/white theme.
2. **Artist Positioning & SEO Entity Priority:**
   - **SYRUS** is the primary artist: well-known DJ & **Future Bass / Melodic Bass** Music Producer from Myanmar (also Open Format).
   - **1996** is his secondary alias for **Afro House / Afro Tech** (with Beatport release *LUMINA — Original Mix*).
   - Do **not** lead with `"SYRUS aka 1996"` in SEO titles, descriptions, or primary headings.
3. **Keep Both Google Search Console Verification Meta Tags in `index.html`:**
   - `Sc1KIW8uiYKZjmcVixfPZL7iRiV14iDAeKZ8i0casrI` (for `syrus-website.vercel.app`)
   - `HVz8oz_m4-Ybf-KAXka-u6HWw-BYJPGeRbH04zrjD7o` (for `www.djsyrus1996.com`)
4. **Zero Captions on Photos:**
   - No text captions beneath Hero dual portraits, About profile portrait, Visuals gallery photos, or inside the Lightbox.
5. **Music & Releases (`#music`) Layout Order:**
   - Top: `#youtube-featured` (*A YOON x SYRUS — 4 Leaf (Original Mix)*)
   - Middle: 3-card `.music-grid` (SoundCloud SYRUS, SoundCloud 1996, Beatport 1996 *LUMINA*)
   - Bottom: `#music-socials-block` with 3-column `.socials-strip` on desktop (`YouTube @thesyrus5510`, `TikTok @syrus_1996`, `Facebook Page DJ SYRUS`)
6. **Press Kit (`#press-kit`) Layout:**
   - `.presskit-grid` **must stay strictly 3-across** (`grid-template-columns: repeat(3, minmax(0, 1fr))`) at **all** viewport widths (desktop, tablet, and mobile). Never stack vertically to `1fr`.
7. **LUMINA Ticket / Call Button:**
   - Currently dimmed/disabled via `ventures.lumina.ticketEnabled: false` (`Call +959666133531`).
   - Do **not** enable it until the user asks to launch an event.
8. **Booking Form:**
   - Uses FormSubmit AJAX (`https://formsubmit.co/ajax/djsyrus2018@gmail.com`) with `mailto:` fallback.
   - Direct booking phone: `+959 984830023`.
9. **Git & Deploy Hygiene:**
   - Never commit `photo/` or `SYRUS-Website-Backup.zip`.
   - Keep `AI-HANDOFF.md` and `README.md` listed in `.vercelignore` so internal docs are not served publicly.

---

## 5. Common Edit Recipes

- **Enable LUMINA call button:** In `js/content.js`, change `ventures.lumina.ticketEnabled` from `false` to `true` (or paste a live checkout URL into `ventures.lumina.externalTicketUrl`).
- **Update SoundCloud / Beatport / YouTube links:** Edit `musicPlatforms`, `featuredYoutube`, `socialLinks`, and `socials` inside `js/content.js`.
- **Add / replace gallery photos:** Save optimized JPGs into `assets/images/`, then update the `photos` array in `js/content.js` (`layout`: `"wide"`, `"tall"`, or `"landscape"`). Keep `photosPerPage: 2`.
- **Update Press Kit Google Drive links:** Edit `pressKitDownloads` in `js/content.js` (`pk-syrus`, `pk-1996`, `pk-vj`).
- **Update Business phone numbers:** Edit `businessContacts` in `js/content.js` (The Mixing Academy & EMC DJ Sales & Services Yangon/Naypyidaw).
- **Update `SYRUS TV` playlist:** Edit `ventures.syrusTv.playlistUrl` and `ventures.syrusTv.youtubePlaylistId` in `js/content.js`.

---

## 6. Deploy & Backup Commands

```bash
# 1. Stage and commit changes (never commit photo/ or zip)
git add <changed-files>
git commit -m "Describe the change"

# 2. Push to GitHub (Vercel auto-deploys main branch to www.djsyrus1996.com)
git push origin main
# On this Mac, if git prompts for username/password, use GitHub CLI helper:
# git -c credential.helper='!gh auth git-credential' push origin main

# 3. Refresh the local backup zip
git archive --format=zip --prefix=SYRUS-Website/ HEAD -o "SYRUS-Website-Backup.zip"
```

---

## 7. Quick Verification Checklist After Edits

- Check `git status` to ensure `photo/` and `SYRUS-Website-Backup.zip` are untouched/ignored.
- Confirm both `google-site-verification` meta tags are still present in `index.html`.
- Check live deployment at `https://www.djsyrus1996.com/` and `https://syrus-website.vercel.app/` after push.
