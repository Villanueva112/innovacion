# DUSTLINE 300

- Slug: `dustline`
- Categoría: Landing Page
- URL: https://sitereel.ai/template/dustline
- Resumen: A 300 km self-supported desert gravel race, with a scroll-scrubbed route of checkpoints, an elevation profile, a hotspot rig check and a live start list.

---

Build a single-page event site for "DUSTLINE 300", a 300 km self-supported gravel race across high desert. Use Tailwind CSS (CDN) and Lenis (lerp 0.085). Use IntersectionObserver with class .io for entry animations.

TYPOGRAPHY (MANDATORY - match exactly, no substitutes)
- Load only these fonts in the document head: <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,100..900&family=Archivo:wght@400;500;600&family=Martian+Mono:wght@300;400;500&display=swap">
- Delete every font import that is not listed here, including the starter template's default font. Set Tailwind theme.fontFamily to { display: ['Anybody', 'sans-serif'], sans: ['Archivo', 'sans-serif'], mono: ['"Martian Mono"', 'monospace'] } and set Archivo on html and body.
- Roles:
  - Wordmark "DUSTLINE": Anybody with font-variation-settings "wdth" 150, "wght" 900, uppercase, line-height 0.9.
  - Section headings: Anybody "wdth" 110, "wght" 800. Type scale ratio 1.333. Heading line-height 0.98.
  - Condensed labels and checkpoint names: Anybody "wdth" 60, "wght" 600, uppercase, letter-spacing 0.04em.
  - Body: Archivo 400, line-height 1.55.
  - Times, distances, HUD values, and table numbers: Martian Mono 400, 11-13px, font-variant-numeric: tabular-nums.
- Check before you finish: open the Preview console and run [...document.querySelectorAll('h1,h2,h3,p,nav a,button,label')].map(e=>e.tagName+': '+getComputedStyle(e).fontFamily), then run document.fonts.check('16px "<Family>"') for each family above. Every element must resolve to the font in the role list, and every check must return true. Fix any mismatch before you report done.

PALETTE
- Ground #120E0A, surface #1B1612, text sand #F2E6D0, action cyan #3EE6FF, alert red #FF3D5A, lines rgba(242,230,208,.14).
- Photos are graded warm and high-contrast.

SECTIONS
1. Cover: a timed opening. At 0.00s, a cyan "timing beam" scales on x from 0 to 1. At 0.15s, the canyon photo scales from 1.14 to 1. At 0.55s, the wordmark "DUSTLINE" rises from a mask. At 0.95s, a cut-out rider rises 70px into place in front of the wordmark. At 1.25s, tick marks appear. At 1.35s, the UI fades in. Counters: Riders 140, Climbing 4,860 m, Distance 300 km, Cut-off 36 h.
2. The Route: a 600vh section with a sticky 100svh child. Six checkpoints (Start, Salt Flat, Red Wash, Mesa Climb, Dry Lake, Finish) crossfade images and text as scroll progresses. A vertical index on the left sizes each segment by its share of the 300 km.
3. The Profile: an SVG elevation chart (1200Ã460 viewBox) with a grid and km labels. Its line draws itself with stroke-dashoffset when it enters.
4. The Rig: a flat-lay photo of a loaded gravel bike with 8 hotspots (tyres, frame bag, lights, GPS, water, shoes, helmet, repair kit). Clicking a hotspot opens a popover with a looping clip and a small data table. The popover repositions to stay inside the image and the viewport.
5. Start List: 140 riders in a table. The first 12 ("Contenders") show a hover card with past finishes and best time. The card follows the cursor.
6. Basecamp: an aerial map with four zones (Start Village, Feed Zone, Finish Arena, Campground). Clicking a zone pans and zooms the image with transform: scale(var(--z)) translate(var(--x), var(--y)) and updates the HUD (Alt, Pos). The campground is marked "Full" in red.
7. Register: a CTA, entry fee, and footer.

QUALITY
Disable all transforms under reduced motion. Do not add hover states to text-only elements.
