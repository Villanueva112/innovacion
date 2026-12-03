# Signalhouse

- Slug: `signal-house`
- Categoría: Technology
- URL: https://sitereel.ai/template/signal-house
- Resumen: A civic signal-intelligence studio concept that translates complex public data into a calm cinematic interface.

---

# SIGNALHOUSE â single-screen hero prototype build prompt

## Build target and scope

Build a **single self-contained HTML prototype** for fictional creative-technology studio **SIGNALHOUSE**. This is a one-viewport, full-bleed hero landing page, not a multi-page marketing site: reproduce the captured Neural Pathway hero composition only. Use no framework, build step, external CSS/JS file, CDN script, backend, login, analytics, or production API. The output must run by opening the HTML locally or from a simple static server, with all client-side navigation and menu behavior working as a prototype. Use newly created/local replacement media; do not hotlink the source's branded assets, portraits, logos, or copy.

Preserve the source's visual system very closely: a dark, cinematic, symmetrical energy field behind centered white typography; fixed desktop geometry; a responsive flow composition below desktop; restrained glass CTA; fine-line SVG controls; and a carefully sequenced entrance. The new subject is materially different: SIGNALHOUSE is a **fictional signal-intelligence studio that turns noisy civic and environmental data into calm, human-readable public alert systems**. It is not a digital-product agency and is not a renamed version of the source.

## Assets to create or source before implementation

Create these assets under an `assets/` directory before coding, and reference them locally in the prototype:

- `assets/media/signalhouse-field.mp4`: a silent, seamless 10-second 1920Ã1080 H.264 video. Art direction: an abstract nocturnal signal field, not a literal logo or interface. Two warm amber/copper streams enter from the upper corners and two electric cyan streams rise from the lower corners, converging on a small ivory-white signal node at the exact center. Add deep navy volumetric haze and sparse particulate glints in the lower half. Use a symmetrical frontal camera, no hard cuts, very slow push-in (about 2â3% over the loop), and a subtle central bloom that increases near the end before returning seamlessly. Keep the brightest area at center so copy remains readable. Do not show readable text, people, branded marks, bikes, products, or source imagery.
- `assets/media/signalhouse-field-poster.jpg`: the video's first frame, same 16:9 composition and dark navy base, so there is no flash before playback. If video generation is unavailable, create an equivalent still and use it as the poster while retaining the video element and a tasteful CSS fallback.
- `assets/fonts/sora-variable.ttf`: Sora variable font, weight axis 100â900. If this local file cannot be supplied, use a locally available equivalent or a clearly documented static fallback; preserve the Sora-like geometric character and fractional weight intent.
- `assets/brand/signalhouse-mark.svg`: a new inline-or-local abstract mark made of four slim offset signal bars/diagonal shards. It must be original, monochrome white, fit approximately a 23Ã17 viewBox, and not copy the source's mark. The wordmark is text: `SIGNALHOUSE`.

Treat assets as not-yet-produced until they exist. Do not pretend the files already exist. If video cannot load, keep the poster and a dark navy background visible; never replace the essential atmospheric moving-field concept with an unrelated flat gradient. Add a visually hidden text alternative describing the artwork as âabstract amber and cyan signal streams converging through dark blue haze.â

## Document structure and visible copy

The body has one fixed viewport and this child order: background `<video class="art">`, `<div class="veil">`, `<header class="bar">`, `<main class="hero">`, and `<footer class="foot">`. Keep one shared markup tree for all breakpoints.

The header contains the brand link with the new signal mark and `SIGNALHOUSE`; a keyboard-focusable checkbox `#nav-open`; a click-away scrim; an accessible burger button implemented as a label/control pairing; and a navigation panel. Desktop navigation labels are **Field Notes**, **Protocols**, and **Capabilities** (the last has a small chevron). The secondary link reads **Open briefing** with a thin arrow, and the outlined pill CTA reads **Partner with us**. All links may use `#` prototype destinations, but they must be visibly interactive and keyboard accessible. The burger opens and closes the panel without JavaScript, using the checkbox and CSS; the scrim closes it when tapped.

Use this exact new hero copy, with the line breaks retained on desktop and phone:

- H1 line 1: **Signals for a changing world**
- H1 line 2: **Clarity when it matters most.**
- Supporting line 1: **We translate complex public data**
- Supporting line 2: **into calm, actionable signals.**
- Main CTA: **Explore the signal map** followed by a right arrow.
- Four feature labels: **Live sensing**, **Clear decisions**, **Public trust**, **Lasting resilience**.
- Footer line 1: **A fictional demo studio for civic signal intelligence.**
- Footer line 2: **2026 Â· Demo data**

These are fictional demo claims and must not imply real customers, live monitoring, emergency authority, or operational outcomes. Do not include testimonials, real client names, real locations, real metrics, or source sentences.

## Palette, type, layering, and global behavior

Use a near-black navy page base `#02060f`, white primary ink `#ffffff`, muted supporting text `#a2a9b8`, near-white navigation `#fbfdff`, footer `#f4f8fd`, hairline `rgba(196,214,232,.72)`, chevrons `rgba(214,232,250,.90)`, dim nav `#e8ecf0`, and feature text `#e2ebf5`. Keep `--veil: 6,10,18` as the raw RGB triplet. Declare `@font-face` for Sora with `font-weight:100 900`, `font-display:block`, and use `'Sora', system-ui, -apple-system, 'Segoe UI', sans-serif`; enable antialiasing and geometric text rendering.

The video is fixed at `inset:0`, width/height 100%, `object-fit:cover`, `object-position:50% 50%`, behind everything, muted, autoplay, loop, playsinline, preload auto, and `aria-hidden=true`. Set a dark background to prevent a light flash. Add a fixed, pointer-transparent veil above it: a radial gradient centered around 50% 40% with low-opacity navy-black values (approximately .16 at the center, .057 midway, transparent at the edge), plus a bottom linear gradient to .10. Its purpose is legibility, not obscuring the artwork. On the phone crop, re-aim it with a stronger radial gradient at 50% 45% (approximately .50 then .26) and stronger top/bottom linear shading because the narrow crop sends the streams through the copy.

Use `overflow:hidden` on `html, body`; the page never scrolls. All anchors inherit color and have no underlines. Add a visible `:focus-visible` outline, 2px pale cyan with 3px offset and a small radius. Fixed layers use z-index 0 for artwork/veil and z-index 1 for content. Preserve the shared CTA skin: pill radius 999px; three stacked translucent gradients, warm amber on the left and cool blue on the right; scaled backdrop blur and low saturation; warm upper-left and cool outer glow; and a subtle light inset hairline. Build its gradient hairline with a masked `::before` pseudo-element rather than a plain border. The rule below features is a 1px vertical gradient from cool gray-white to translucent gray.

Set the variable font weights by role: wordmark 531; nav 506; secondary CTA 581; headline 424; supporting text 446; main CTA 497; feature labels 534. Keep fractional letter spacing and optical centering rather than default browser typography.

## Desktop locked composition

For `min-width:1200px`, `min-height:560px`, and `min-aspect-ratio:100/95`, use a 1536Ã1024 design grid. Define `--cover:max(calc(100vw / 1536), calc(100dvh / 1024))`, `--fit:calc(100dvh / 910)`, and `--u:min(var(--cover),var(--fit))`; fall back to `100vh` where dynamic viewport units are unsupported. Scale blur as `calc(var(--u)*26)`, glow as `calc(var(--u)*34)`, and hairline as `max(1px,calc(var(--u)*1.6))`. Center the bar and footer horizontally with width `calc(var(--u)*1536)`; bar top 0 and height `calc(var(--u)*120)`, footer bottom 0 and height `calc(var(--u)*140)`. Center the hero at 50%/50% with height `calc(var(--u)*1024)`. Hide burger, scrim, and checkbox; make the nav panel `display:contents` so its children occupy bar coordinates. Absolutely position bar/hero/footer children.

Use these source-measured desktop coordinates, replacing only labels and brand: brand left 221/top 55, mark 23Ã17 with 7px gap; nav labels around left 477, 568.5, 675 and top 65.66; secondary link around left 1002.5/top 66.16 with arrow near 1163/top 61.6 at 10Ã9; pill left 1191.5/top 43.5 at 144Ã44. Main CTA left 625.8/top 555.2, 279.6Ã46.6; arrow around 230.8/17.8 at 16Ã11. Feature items are 220Ã20 at (360,718), (590,719), (803,721), and (1013,722), each with an 11Ã20 chevron. Center rule at left 767/top 792, 1Ã57. Headline line 1 is centered at top 285.222, line 2 at 335.222; supporting lines at 408.115 and 432.153; CTA label centered within its pill at approximately 23.113px top. Footer lines are centered near bottom 101.344 and 76.344. Preserve these relationships even if text width requires small optical centering.

Desktop type sizes/spacing: wordmark 23.4px with 4.8px letter spacing; nav 13.5px with slight negative tracking; headline 46.8px (line 1 +.532px, line 2 -.398px); supporting lines about 20.6px and 19.1px; CTA 22px; feature labels 14.6px; footer 16.3px. Use `white-space:nowrap` for positioned spans. The artwork, type, CTA, features, rule, and footer must retain the source's centered hierarchy rather than expanding into additional sections.

## Responsive flow architecture

For `max-width:1199px`, `max-height:559px`, or `max-aspect-ratio:100/95`, switch to flex-column flow on a 430Ã860 base canvas: `--c:min(calc(100vw/430),calc(100vh/860))`, body height 100vh with safe-area padding (top 24, sides 22, bottom 22 units), and bar/hero/footer become static full-width flow items. Bar is order 1, relative, z-index 5, flex with space-between and 16-unit gap. The hero is centered flex-column; footer is order 3 centered. Keep the same visual order and no scrolling. The panel is an absolute glass card below the bar, right aligned, width `min(268c,78vw)`, padding 12c, radius 20c; its links are stacked, with the same CTA glass gradients.

The burger is a visible 42cÃ30c pill with a hairline border, faint white fill, blur, and a 19c three-line SVG. Use three paths at y=1,7,13; checked state rotates the first/third lines into an X and fades the middle over roughly .24s/.18s. Keep the hidden checkbox focusable, and provide a 44px minimum tap target. Panel open/close should use a short opacity/translate transition, disabled under reduced motion. Menu links and the pill are at least 44px tall on phone.

On phones (`max-width:599px` or `max-height:429px`), use a 360Ã770 canvas with `--c:min(calc(100vw/360),calc(100vh/770),1px)` and `--rise:6px`; safe-area padding is 28c horizontal 26c bottom. Mark is 24c and wordmark 19c. Burger visible pill is 46cÃ33c with a pseudo-element guaranteeing a 44px hit area, SVG 21c. Panel is max 300c/82vw, padding 15c, radius 22c; links and pill use 16c type, 13c vertical padding, 44px minimum height. Headline is 32c, line-height 1.2, balanced, still two blocks; supporting text 16c/1.45; CTA 16.5c with 15c/28c padding; features are a centered two-column grid at 13c; rule 30c tall with 28c top margin; footer 13.5c/1.65 with balanced wrapping.

On short landscape phones (`max-height:429px` and landscape), use a 760Ã430 canvas, hero gap 12c, headline 31c max-width 26ch, supporting copy 16c max-width 44ch and inline spans, CTA 15.5c, four feature columns, 20c rule, and 13c footer. On tablets (`min-width:600px` and `min-height:430px`), use an 860Ã1120 portrait canvas with 40c top/44c side/36c bottom padding, mark 34c, wordmark 30c, burger 60Ã44c, panel max 330c/56vw with 16c padding and 26c radius, headline approximately 46c/1.15, supporting 21c/1.34, CTA 21c, and two-column features. In tablet landscape, use a 1040Ã780 canvas and four feature columns with about 40c gaps.

Guard a complete dynamic viewport override inside `@supports(height:100dvh)`: use 100dvh in every `--c` calculation and body height; retain nested 360Ã770, 760Ã430, 860Ã1120, and 1040Ã780 formulas so mobile browser chrome cannot cause overflow. Never add a second page or scrollable panel.

## Motion and interaction behavior

The 10.04-second background video loops silently and autoplays legally on mobile (`muted` and `playsinline` are mandatory). The entrance runs once at load for about 2.1 seconds inside `@media(prefers-reduced-motion:no-preference)`. Define `--ent-line:cubic-bezier(.16,1,.3,1)`, `--ent-soft:cubic-bezier(.25,.8,.35,1)`, and `--rise:9px` (6px on phone). Use keyframes: `en-wipe` reveals type downward with `clip-path:inset(-.78em 0 calc(100% + .78em) 0)` and translate rise to a fully open inset; `en-lift` fades and rises; `en-settle` fades/rises from scale .99; `en-draw` scales a vertical rule from scaleY(0). Prefix animation selectors with `html:not(.is-entered)` and always use `animation-fill-mode:backwards`, so delayed elements never flash and the authored layout returns after completion. Animate independent `translate`, `scale`, `opacity`, and `clip-path` properties only; do not overwrite the desktop transform calibration.

Sequence: brand .60s at .12s; nav labels .55s at .20/.25/.30; secondary link .55s at .35; pill .60s at .40; burger .60s at .40; headline lines use wipe .95s at .34/.44; supporting lines .70s at .74/.80; main CTA .80s at .94; feature items .60s at 1.08/1.15/1.22/1.29; rule draw .55s at 1.34; footer lines .60s at 1.42/.48. Preserve these timings and easing, adapting only selectors to the new IDs.

Use two small JavaScript IIFEs only. First, observe `matchMedia('(prefers-reduced-motion:reduce)')`, pause the video when matched, and resume it when motion is allowed; support both `addEventListener('change')` and legacy `addListener`, swallowing autoplay promise rejection. Second, listen once for the last footer animation's `animationend`, with a 4000ms safety timeout; both call a cleanup that clears the timer, removes the listener, and adds `is-entered` to `document.documentElement`. Do not use resize handlers, observers, loops, or libraries. CSS checkbox behavior handles navigation.

The final stylesheet rule must be `@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`. In this mode the panel changes instantly, entrance animation is absent, and the video is paused on its poster/first frame. Ensure focus order is logical, labels have accessible names, the decorative video and SVGs are hidden from assistive technology, and all essential copy remains available as real text. Acceptance: one viewport, no layout shift (poster occupies the frame before video paints), no scroll at any size, responsive nav works, CTA and links visibly respond to hover/focus/active states, and the signal-field video remains the central visual effect.