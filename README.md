# SYRUS — Official DJ & Music Producer Portfolio

Official **Midnight Sky** bilingual (**English / မြန်မာ**) static portfolio website for **SYRUS** (`https://www.djsyrus1996.com`) — Future Bass / Melodic Bass Music Producer & Open-Format DJ from Myanmar, also performing and producing Afro House & Afro Tech under the **1996** alias.

- **Live Website:** https://www.djsyrus1996.com
- **Vercel Preview/Alias:** https://syrus-website.vercel.app
- **GitHub Repository:** https://github.com/djsyrus2018-rgb/syrus-website
- **AI / Developer Continuity Guide:** See `AI-HANDOFF.md` before making changes with another AI tool or editor.

---

## Sections

1. **Hero** — Dual masked portraits, SYRUS logo, EN/MY bilingual intro, Open Format / Future Bass / Melodic Bass / Afro House / Afro Tech status
2. **`01` — Music & Releases** — Featured YouTube track (*A YOON x SYRUS — 4 Leaf*), SoundCloud (SYRUS & 1996), Beatport (*1996 — LUMINA Original Mix*), and 3-column Social Media cards (YouTube `@thesyrus5510`, TikTok `@syrus_1996`, Facebook Page `DJ SYRUS`)
3. **`02` — Visuals** — Paginated 2-photo gallery (`All | 1 | 2 | 3 | 4`) with full-screen Lightbox (zero captions)
4. **`03` — Ventures & Projects** — **LUMINA** (Naypyidaw organizer, `Call +959666133531` toggleable via `ticketEnabled`), **SYRUS TV** (YouTube playlist embed), **The Mixing Academy**, **EMC DJ Sales & Services**
5. **`04` — Played At** — Clubs, venues, and festivals across Myanmar
6. **`05` — About** — SYRUS bio, `ABOUT 1996` section, artist portrait, Press Kit profile specs
7. **`06` — Press Kit (Logos, Press Photos & Visuals)** — Compact 3-across Google Drive download cards (`SYRUS`, `1996`, `VJ`)
8. **`07` — Contact & Booking** — Direct booking phone/email, FormSubmit AJAX booking form, and Business Contacts logo/phone cards

---

## Edit Content (`js/content.js`)

All text (EN/MY), links, embeds, gallery photos, Press Kit Drive links, and phone numbers live in **`js/content.js`**:

- **Music & Socials:** `musicPlatforms`, `featuredYoutube`, `socialLinks`, `socials`
- **SYRUS TV Playlist:** `ventures.syrusTv.playlistUrl` & `youtubePlaylistId`
- **LUMINA Call / Ticket Toggle:** `ventures.lumina.ticketEnabled` (`false` = dimmed/disabled, `true` = active tap-to-call) and optional `externalTicketUrl`
- **Press Kit Downloads:** `pressKitDownloads` (`SYRUS`, `1996`, `VJ` Google Drive folders)
- **Business Contacts:** `businessContacts` (The Mixing Academy & EMC Yangon/Naypyidaw)

---

## Local Preview, Deploy & Backup

```bash
# Preview locally
python3 -m http.server 8765

# Deploy (pushing to main triggers automatic Vercel deploy)
git push origin main

# Regenerate backup zip
git archive --format=zip --prefix=SYRUS-Website/ HEAD -o "SYRUS-Website-Backup.zip"
```
