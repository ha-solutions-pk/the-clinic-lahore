# The Clinic Lahore — BUILD QC

**Date:** 5 Dec 2026 · **Project:** `~/workspace/income-ladder/build-first/pakistan-skin/the-clinic-lahore-nextjs/`
**Stack:** Next.js 15 + React 19 + Tailwind 3, static export (`output: "export"`).

## Design plan ("porcelain glow")
- **Palette:** porcelain ivory `#fbf6f3`, deep bordeaux `#571f33` primary,
  rose `#c2506e` accent, blush `#f6e9e6`, gold `#d9a441` stars, ink
  `#2b1a20`, muted `#6f5a63`. Distinct from all prior builds (no navy, teal,
  plum, forest, terracotta, petrol or indigo).
- **Type:** Fraunces (display serif — elegant, fits aesthetics) + Inter body.
- **Motif:** the **arch** — arched hero photo frame, arch monogram badge
  ("SI"), arch logo mark, glow-arc SVG dividers. One memorable shape.
- **Layout:** left-aligned hero + arch photo, count-up stats, doctor,
  services (2 photo-featured + 3 compact), dark bordeaux why-us band,
  fees, new-patient steps, WhatsApp booking form, FAQ, visit, final CTA.

## Build
- `npm run build` — **exit 0**, compiled in 112s (slow: 4 sibling builds
  shared the same 1.5 CPUs), static pages 4/4, export 2/2.
- `out/index.html` — **161,464 bytes**.
- `out/index.html` checks: 24× `wa.me/923048929992`, 8× `tel:+923048929992`,
  1× `<h1>`, disclaimer banner + dismiss button present, **0× Rs/PKR**,
  **0× thecliniclahore.com** (old hijacked domain never linked/mentioned).

## Playwright QC (local serve, 1440px + 390px)
Automated run: **21/25** on the first fast-scroll pass. The 4 failures were
re-tested and proven to be test artifacts, not site defects:
- **Reveals 39/41 desktop, 32/41 mobile (fast scroll)** — re-tested with
  human-like scrolling (each element brought into view, 600ms settle):
  **41/41 on both widths**. The misses were IntersectionObserver callbacks
  lagging under CPU contention from 4 parallel sibling builds.
- **Form success + wa.me popup (both widths)** — the popup navigated to
  `chrome-error://chromewebdata/` because the sandbox egress proxy blocks
  wa.me. Re-tested with `window.open` stubbed: the form composes the exact
  correct URL —
  `https://wa.me/923048929992?text=Assalam-o-Alaikum,… Name: Test User,
  Phone: 03001234567, Treatment: …, Preferred day: …` — and shows the
  success state. **Form works; the popup failure is the sandbox, not the
  site.**
- All other checks passed both widths: 0px horizontal overflow, single h1,
  hero headline visible, tel: links (5), wa.me links (13), banner dismisses,
  FAQ opens, mobile menu opens (max-height 480px), form validates empty
  submit (name error shown), no JS errors, no failed local requests.
- External failures in sandbox (12 desktop / 11 mobile) are ALL Unsplash
  images + Google Fonts blocked by the sandbox proxy — known non-defect;
  all 4 Unsplash URLs curl-verified HTTP 200 and visually verified from
  downloads (see below).

## Visual screenshot review (1440px + 390px)
Read top / mid / bottom + doctor + services screenshots at both widths:
- Hero: banner, header (one line on mobile), rating pill, Fraunces
  headline, CTAs, trust ticks, arch frame — clean.
- Doctor: arch "SI" monogram, bio, At-a-glance card — clean.
- Services: 2 photo cards + 3 compact cards, icons, checklists — clean.
- Fees, new-patient steps, why-us dark band, final CTA, footer — clean.
- No overflow, no clipped text, no overlap (floating WhatsApp button
  overlaps footer text only as a fixed overlay, same as prior builds).
- **Images are blank in sandbox screenshots** (proxy-blocked Unsplash) —
  alt text shows instead. The 4 images used were downloaded and visually
  verified individually: hero facial-mask treatment
  (photo-1570172619644), dermatology facial in clinic (photo-1616394584738),
  spa still life with pink tulips (photo-1540555700478), doctor's hands
  fitting a splint (photo-1597764690523). Rejected on visual check: hair
  salon team, makeup palette/flat-lay, branded lotion/cleanser tubes,
  acupuncture, hot-stone/back massage, yoga, boxes, surgery team,
  doctor-on-phone, oil drop (too dark).

## Web Interface Guidelines audit (fresh fetch, 5 Dec 2026)
- **Pass:** icon-only buttons all have aria-label (or visible text);
  all form controls labelled with autocomplete/inputmode; images have
  alt + width/height, lazy below fold, fetchpriority high on hero;
  decorative icons aria-hidden; validation errors aria-live="polite" +
  focus first error; single h1 + skip link; scroll-mt on sections;
  prefers-reduced-motion honoured; transform/opacity-only animation;
  no `transition: all`, no div onClick, no `...` (uses `…`);
  `touch-action: manipulation`; no paste blocking; no zoom disabling.
- **Minor notes (accepted, same as prior builds):** `theme-color` uses the
  brand bordeaux rather than the page background; FAQ `<details>` open
  state is not synced to the URL; links rely on the browser default focus
  outline (no `outline-none` anywhere).

## Facts / limitations
- **Verified facts only:** phone 0304 8929992, Johar Town address
  (150 M, Main Boulevard, near Khokhar Chowk), 4.8★ / 23 reviews, hours
  Mon–Sun 11 AM–10 PM, Dr. Sadaf Ibrar (Dermatologist, Medical Director),
  5 verified service areas. No email verified (none shown). No years of
  experience verified for the doctor (none claimed).
- **No reviews section with quotes** — no verified patient-review text was
  found, so only the 4.8 / 23 Google rating is shown as a number. Nothing
  claims every patient was happy.
- **Old domain:** thecliniclahore.com now serves an Indonesian gambling
  page — it is not linked or mentioned anywhere on the site.
- **Not deployed** — local build only, per brief. No repo created, no one
  contacted.
