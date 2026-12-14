# noodlecafe.github.io (the Noodlecafé website), built 20 Nov 2026

**Live:** https://noodlecafe.github.io/ (home) and https://noodlecafe.github.io/free/ (cheat sheets: the NOODLEHUB DM links here).
**Repo:** github.com/noodlecafe/noodlecafe.github.io (public, GitHub Pages from main).
There is no git login on this PC, so update by web upload in the Noodle Chrome: github.com/noodlecafe/noodlecafe.github.io/upload/main/<folder>, then commit.

## The funnel
1. A reel → comment NOODLEHUB → Zorcha "noodlehub" automation.
2. DM 1 → the "Send me the link" button.
3. DM 2: teaser image `funnel/dm_teaser_free_pdf.jpg` + "Get the free PDF" → `/free/?r=ig`.
4. On /free:
   - `?r=NN` puts that reel's sheet first, tagged YOUR REEL.
   - Download → noodle confetti + toast, then the "While it downloads" tour video (`assets/tour.mp4` = promo2.mp4 at 720p).
   - Then "That was Part 1" → Start 7 days free.
5. Every `a[data-join]` → `https://whop.com/checkout/plan_hrnkCXO1bMwRs` + `utm_source=website&utm_medium=<page>&utm_campaign=reel<NN>|pdf<NN>|direct` (set in `assets/site.js`).
6. The PDFs (`sheets/`) carry page 2 "That was Part 1. The full lesson is inside" + a QR code → `/free/?r=pdfNN#join`.

## Add a sheet for a new reel
1. Add an entry to `SHEETS` in `tools/make_sheets.py`: id, reel number, title, diagram crop of the reel's `upload/frame_result.jpg`, 3-4 facts, and Part 2/3 (REAL items inside Whop only).
2. Run `python -I tools/make_sheets.py` → `sheets/noodlecafe-<id>.pdf` + `assets/sheet_<id>.jpg`.
3. Add an `<article class="card sheet" data-reel="NN" ...>` at the top of `free/index.html` (tag "NEW · REEL NN") and drop "NEW" from the previous one.
4. Upload the PDF, the preview and free/index.html. Optional: a per-reel Zorcha automation whose button links `/free/?r=NN`.

## Local preview
`.claude/launch.json` → "noodlecafe-website" (python http.server 8765).

## v2, 20 Nov evening (the user's notes: join button text, "too many options", PDF quality + QR useless on Instagram)
- **Header join button text:** now white (`.nav a.btn{color:#fff}`).
- **One page per reel:**
  - `/<slug>/` is one sheet with one button: 12-notes, 5-5-5-4-5, 3-things.
  - `/<slug>/ready/` is the conversion page: the sheet + Save PDF, the 2-minute drill, "That was Part 1" + Parts 2/3, the tour video, the offer, a note from Noodle, an FAQ ("Will I be charged today? No"), and a sticky join bar.
  - Built by `tools/build_pages.py` from `tools/sheets.json`.
  - `/free/` stays as the library (bio/home); its cards now open the ready pages.
- **PDFs v2:** `tools/sheets_v2.py`.
  - HTML + vector SVG diagrams printed with headless Edge (A4, 2 pages).
  - Page 1: diagram, rules, a "Try it now" drill, a quick-reference strip.
  - Page 2: "You just learned X. That was Part 1." + Parts 2/3 + a CLICKABLE "Start my 7 free days" (checkout `utm_campaign=pdfNN`). No QR code.
  - The old `tools/make_sheets.py` (v1) is retired.
- **Zorcha:** "noodlehub reel45 (3-things)" is tied to reel 45, with teaser `funnel/dm_teaser_3things.jpg` and button → `/3-things/`.
  - The generic "noodlehub" (any reel) → `/free/?r=ig` remains.
  - UNTESTED: whether both fire on reel 45. The user is to test from a 2nd account.
  - Teasers for 43/44 are ready: `funnel/dm_teaser_12notes.jpg`, `dm_teaser_onestring.jpg`.
- **New reel routine:** add the sheet to `SHEETS` in `sheets_v2.py` → run it → run `build_pages.py` → upload `sheets/`, `assets/sheet_*.png`, `/<slug>/`, `/<slug>/ready/`, `/free/` → duplicate the reel-45 Zorcha automation for the new post.

## v3, 20 Nov night: THE TAKEOVER
The user: "I clicked save the PDF, I'm going. There's no incentive, no pop up... these people are impatient. As soon as he clicks save the PDF, something happens that tells him exactly what to do... no other choice but to join." The tour video is for YouTube people, not Instagram.

**The landing page:**
- `/<slug>/` "Get my free PDF" now downloads the PDF directly (`download`) AND slides up a full-screen panel (`#offer`).
- The panel shows:
  - "✓ Part 1 is downloading", "Now unlock Part 2.";
  - Part 1 ✓ saved, Parts 2 and 3 LOCKED (tap = checkout);
  - one pulsing "Unlock Part 2 free for 7 days" (`utm_medium=popup`);
  - "You're not charged today · then $9.99/month · cancel anytime";
  - a tiny "No thanks, I only want Part 1".

**If Instagram's browser opens the PDF in the same window,** sessionStorage + pageshow reopens the panel when they come back.

**The ready page:** `/<slug>/ready/` is now short (sheet + Save, locked Parts 2-3, CTA, sticky bar). The video and drill were removed from these pages.

**The question still open:** a REAL incentive (an honest deal). See the closing message of 20 Nov: a promo code or a longer trial for reel visitors, which needs the user's OK.

## v4, 20 Nov night: the reels deal + the panel in the viewer's own words
- **The user approved the deal** (14 days free, $4.99 first month, a bonus).
- **Whop:**
  - hidden plan "Reels: 14 days free (website)" = `plan_scpA0tf0ttkQr` ($9.99/mo, 14-day trial, hidden from the store);
  - promo **NOODLE499** = $5 off the first payment, one per user, only that plan;
  - auto-applied with `?promoCode=NOODLE499`; the checkout then shows "14 days free, then $4.99..., then $9.99".
- **site.js:** every `data-join` → that plan + promoCode + UTM.
- **The PDFs (page 2):** the same link, plus "14 free days" and the $4.99 line.
- **The panel copy is per reel** (`HOOK` in `build_pages.py`): an outcome headline in the viewer's words, NEXT/THEN locked cards with plain benefits, a deal line, and the button "🍜 Gimme Part 2, free for 14 days".
  - The button area is sticky so it's always on screen on a phone.
- **Bonus:** "post a recording in the Café and I'll reply with personal tips". It's in the panel and the membership welcome message. **The user must actually reply to those posts.**
- The old 7-day public plan (`plan_hrnkCXO1bMwRs`) still exists for the public Whop page.

## v5, 21 Nov: the PDFs give value, not an ad
- **The user's verdict on page 2:** "an ad in the form of a PDF", not honest.
- **Removed:** the logo image (now a text wordmark), the noodlecafe.github.io links, the "Part 1 of 3" hook, the whole sales page, and every link inside the PDFs.
- **Page 2 is now a real lesson:**
  - 12 notes = "Learn the neck in 7 days": landmark natural notes on E/A, octave shapes, a quiz with upside-down answers, a 7-day plan.
  - 5-5-5-4-5 = "3 ways to use the string code": tune by ear, jump strings, why it works, a quiz.
  - 3 things = "The same 3 things, in 6 keys": a chord table for C G D A E F, 4 progressions in G/C, a quiz, and how to build any key (Bb example).
- **Footer:** "Made by Noodlecafé · reel #NN · @noodlecaffe". The selling happens only on the website panel, never inside the free sheet.

## v6, 21 Nov: ONE page per sheet (`tools/sheets_v3.py`), replaces v2's 2 pages
- **The user:** v2 was "nothing" and too busy (boxes, squares, rules, quizzes). "Something in between, one page, really well."
- **Pixel style ONLY for the art** (the noodle bowl). All text stays SF Pro / JetBrains Mono, which the user likes.
- **Layout:**
  - a text wordmark;
  - title + subtitle;
  - ONE big diagram (square-tile fretboard / string code / 3 stacked blocks);
  - "Remember" (3 lines) + "Try it now";
  - the Easter egg, bottom right: the pixel bowl + a "Psst…" bubble naming one REAL thing inside + the button "🍜 Join the café · 14 days free" (checkout + NOODLE499, `utm_medium=easter_egg`).
- **Rule:** the bubble only names things that really exist in Whop (Fretboard Fluency, the 7-tunings maps, the theory video lessons).

## v7, 21 Nov: `tools/sheets_v4.py` is THE sheet generator (v2 look, ONE page, all advice)
- **The user:** "I like the old design better... populate the page so every advice we can give is inside this one page." No "free cheat sheet" label, no reel number, no @handle.
- **12 notes:** the fretboard map + the 12 notes + 3 rules + octave shapes + a "Try it now" + the low E fret by fret + the 7-day plan.
- **5 5 5 4 5:** the strings diagram + the code + rules + why it works + a "Try it now" + tune by ear in 5 steps + jump-strings examples.
- **3 things:** scale / 7 chords / the numbers table for 5 keys + 4 progressions + a "Try it now".
- **The Easter egg (kept):** the pixel bowl + a "Psst…" bubble (real content only) + "🍜 Join the café · 14 days free".

## v8, 21 Nov: THE cheat sheet = `tools/sheets_v6.py` (panel grid, modelled on the C-major reference sheet the user sent)
- One A4 page of titled panels tiled edge to edge: ink header bars, pink/mustard accents, tables + diagrams, no empty space.
- **12 notes:** title + 12 notes / the map / quick reference (incl. sharp = flat) / a natural-note fret table for all 6 strings / octave shapes / a 7-day plan / try it / the pass.
- **5 5 5 4 5:** title + code / the strings diagram / rules / an intervals table / a "same note, next string up" fret table / tune by ear / try it / the pass.
- **3 things:** title + G scale / the moveable major-scale shape / the 3 formulas / an every-key notes|chords table / the 7 chords of G as diagrams (roots pink, notes + roman numerals) / 4 progressions in G C D / try it / the pass.
- **The pass** = a slim pink-header strip: the pixel bowl + the real "next" item + "Claim 🍜" (checkout + NOODLE499, `utm_medium=pass`).
- **Gotcha:** grid-template-areas must sit in `<style>`, not in an inline `style="..."` attribute, because the double quotes break the attribute.

## v9, 21 Nov: the invite strip = C1 (the user: "c1 use it")
- Replaces "the pass" (name + pink bowl on a pink button didn't work for the user). Patch: `tools/_patch_invite_c1.py`.
- Soft yellow strip `#FFF4CC`, NO logo, NO header bar. Headline "Liked this sheet? There's a whole café behind it."
- Ticks: ✓ 197 video lessons ✓ 11 guitar guides ✓ people to ask. Pink button "Try it free for 14 days →", "then $4.99 your first month · cancel anytime" under it.
- Link: plan_scpA0tf0ttkQr + NOODLE499, `utm_source=pdf&utm_medium=invite&utm_campaign=pdf<reel>`. Live and md5-checked 21 Nov.

## v10, 21 Nov: funnel analytics (Whop pixel + /go/ gateway), see docs/30_ANALYTICS.md
- `assets/px.js` (Whop pixel) is on every page. It fires a page view plus `view_sheet_*`, `pdf_save_*`, `popup_open/close_*`.
- Every join button (including the PDF strip) → `/go/?s=<sheet>&p=<button>&src=<channel>`. That page counts the click in Whop, then opens the checkout with NOODLE499 + UTM.
- Buttons carry `data-medium`, pages carry `data-sheet`. Backup of the old site.js: `tools/_print/site_bak_pre_pixel.js`.

## 24 Nov 2026 · own domain
- The site now lives at **https://noodlecafemusic.com** (GitHub Pages custom domain, set in repo Settings → Pages; GitHub added a CNAME file to the repo root, never delete it).
- DNS in Cloudflare (account noodlecafe10): 4 A records to GitHub Pages (185.199.108-111.153) + www CNAME, all proxied; SSL mode Full; Always Use HTTPS on.
- Old links (noodlecafe.github.io/...) 301 to the new domain with path + query kept, so Zorcha / Facebook / PDF links keep working.
- The counter's SITE is the new domain (redeployed 24 Nov). Build tools now write the new domain; already-uploaded pages still carry the old og:image URL (harmless, it redirects).
- Email: noodle@noodlecafemusic.com forwards to the noodlecafe10 gmail (Cloudflare Email Routing).

## 29 Nov 2026: song-maker landing (with the reel 56 "entire system" format)
- **Join page:**
  - headline "Make your own songs from scratch. Everything I've learned, in one place.";
  - "What's inside": the real Whop sidebar (sections + real course icons in `assets/icons/`);
  - "What you get" leads with the 197 lessons ("from your first chord to writing, recording and mixing");
  - the over-35/guitar line is gone;
  - the FAQ asks "Do I need an instrument?";
  - the buttons say 🎶;
  - the free lesson plays IN PLACE (`#jp-lesson`, beacon `lesson`) with the new `lesson/why-chords-pull/thumb_v2.jpg`;
  - the play triangle is optically centred.
- **Sheet pages:** kicker "Free cheat sheet · from the reel" (no reel numbers), "a few short lessons" (not guitar-only). CHORDMAP title: "The entire chord system". Privacy: "music lessons".
- **DMs:**
  - all 9 sheet words in Zorcha say "Here's your cheat sheet + the link to the community 🍜 Tap below 👇", and the opening message mentions the community link;
  - the 9 Facebook comment-to-message DMs say the same with the noodlecafemusic.com link (they take a few minutes to show after saving).
- **One change at a time:** compare trials and join clicks for 21-28 Nov vs 29 Nov-6 Dec on the Monday scoreboard.

## 29 Nov 2026: week 2 sheets live (the "Entire X in 60 seconds" reels 59-76)
- 16 new sheet pages uploaded: /theory-map/ (THEORYMAP gets its own page, no longer the shared 3-things page) + /write-map/ ... /groove-map/. index.html only (ready/ pages are off the flow).
- 16 PDFs in sheets/ (noodlecafe-<id>.pdf, sheet design v7: diagram row, kicker + underlined titles, the "ticket" invite, no price line) + 16 PNGs in assets/.
- sheets.json entries have `format: "entire"`; counter SHEETS has their welcome-email words (deployed 29 Nov).
- Cloudflare served a cached 404 for a few PDFs/PNGs right after upload (max-age 600); they cleared on their own.

## 14 Dec 2026: the YouTube home (long-form only, no more reels / Instagram)
- `/` is now the YouTube landing page: `index.html` + `assets/home.css` + `assets/home.js` + `assets/home/` (course covers, memes, `og.jpg`, `tour.vtt` captions for `/join/look-inside.mp4`). Old reels home kept at `tools/_print/index_reels_home_2026-11-25.html`.
- Every `data-join` link is rewritten to `go.noodlecafemusic.com/go?s=yt&p=<spot>&src=<src>&pg=home`. `src` = `yt-<slug>` from `?v=<slug>` (use one per video description, e.g. `noodlecafemusic.com/?v=piano`), else `youtube` for a youtube.com referrer, else `direct`.
- Stats on the page (view counts, 670k+, comments) are a 14 Dec snapshot, typed in by hand.
- `assets/px.js` now runs the Whop pixel on noodlecafemusic.com too (it only allowed noodlecafe.github.io, so the pixel was silent since the domain move).
- Bump `?v=1` on home.css / home.js in index.html when you change them (Cloudflare caches 10 min).

### 14 Dec 2026, rounds 2 and 3 (home only)
- **Logo:** the user's own pixel logo ("noodlecafé sessions", ramen bowl). The source had a typo ("sesssions"); `build_logo.py` (in that session's scratchpad) cut the 3rd s. It ships as full-canvas layers in `assets/brand/` (`logo-bowl/word/steam/sparks/notes.png`, 532x180 = 3x of the ~60px header logo) so CSS can animate them: the steam flips like a 2-frame sprite, 5 sparkles twinkle (one `sparks.png`, each `<img>` clipped to one sparkle), the notes bounce on a 110 bpm beat, the bowl hops on hover. `assets/brand/logo.png` = the still logo for images; `favicon-64.png` / `apple-touch-icon.png` = the bowl.
- **Courses:** card covers are the native 192x108 pixel GIFs shown with `image-rendering:pixelated`; clicking a card opens a lesson-by-lesson window built from `assets/home/courses.json`.
- **Free lesson:** `lesson/what-makes-a-hook/` (Write Better Songs 5.01). Plays are counted as `view` with page `lesson-home` (the counter dropped the old `lesson` event).
- **Tour:** custom play bar + "skip to" chapters (times in `index.html`, `data-t`); picking a chapter turns the sound on.
- **Offer on the home page (final, 14 Dec):** 7 days free, then $10/month, no promo code. Hidden Whop plan `plan_to1DKGThLQor6` (internal name 'YouTube site: 7 days free, then $10/mo'). Every join link adds `&o=t7`; the counter sends that to `T7_PLAN`. The reel pages and PDFs keep `plan_scpA0tf0ttkQr` + NOODLE499 (14 days free, $4.99 first month), because that is what they promise. Members already paying $9.99 keep $9.99.
- **Live YouTube numbers:** elements with `data-yt` / `data-yt-v` are filled from `go.noodlecafemusic.com/yt?v=<ids>` (channel subs + views, views per video; cached 6 h; always rounded down). It needs the worker secret `YT_KEY` (YouTube Data API v3 key): `cd ~/noodle-counter && npx wrangler secret put YT_KEY`. Without it the typed-in numbers stay.
- **Page title:** "Noodlecafé Sessions | Learn Music in the Right Order 🍜".
- Local preview: `python ../serve_site.py <website> 8797` (supports video seeking; `python -m http.server` does not).

### 14 Dec 2026, round 6: Noodle Pulse (tracking) + two-typeface headline
- **The reels tracking is gone.** Cloudflare blocked D1 reads because the old dashboard ran full-table GROUP BY queries on every refresh. The old `events` table was exported to `counter/backup/reels_events_2026-12-14.sql` (14,247 rows) and dropped. `/dm` and `/pdf` links still redirect but are no longer counted. Only the home page is tracked now.
- **`assets/pulse.js`** (port of CyberFlow Pulse) posts events to `go.noodlecafemusic.com/e` → D1 table `pulse`. The dashboard (`dashboard/`, http://localhost:8790) pulls only new rows. Clicks are named by `data-pt="..."` (not `data-t`, which is the tour chapter time). Anything unnamed shows up as `other:<text>`, so name new buttons.
- **Links:** description `?v=<tag>`, pinned comment `?v=<tag>&at=pin`, channel page `?s=yt-channel`. `?pulse=off` stops counting you in that browser, `?pulse=on` undoes it, and `?pulse=test` marks your visit as a test.
- **Join links:** home.js builds `/go?…&src=<pulse source>&sid=<visit id>&o=t7`. The Worker logs a `go` row itself, so "Start free" clicks count even when an ad blocker stops pulse.js.
- **Headline:** the second line is pink *Instrument Serif* italic (Google Fonts), under the heavy SF Pro first line, like the CyberFlow academy title.
- **Offer wording (14 Dec, later):** the short lines by the buttons (hero, bottom, phone bar), the meta descriptions and `og.jpg` say only "7 days free, cancel anytime". The $10/month price appears only in the pricing card and the FAQ answer. `og.jpg` was re-rendered with the serif headline (builder page `og.html` is in that session's scratchpad).
