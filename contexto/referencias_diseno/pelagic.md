# Pelagic

- Slug: `pelagic`
- Categoría: Creative
- URL: https://sitereel.ai/template/pelagic
- Resumen: An ocean-listening concept with a scroll-led underwater descent, immersive whale imagery, and an interactive signal observatory.

---

Build **PELAGIC â A world below the noise**, a complete cinematic ocean-listening website. This prompt is the entire handoff. **The user has no ZIP archive, HTML file, CSS file, JavaScript file, screenshot, previous conversation, or existing project to give you. Do not request any of those inputs.**

All page copy, styling, responsive rules, motion calculations, SVG graphics, accessibility behavior, demonstration data, audio synthesis, and interaction logic are included in this prompt. Section 12 contains the **complete literal implementation text** for each of the three files you must create. Those are code blocks inside this prompt, not references to attachments or files you are expected to retrieve.

Create a new directory and write the contents of those three embedded code blocks into these newly created files:

```
index.html
css/style.css
js/script.js
```

The filenames describe **your outputs**, not inputs the user must supply. Copy the complete contents from the corresponding code blocks in Section 12, excluding the Markdown fences. Do not omit any line or replace any part with a placeholder. Preserve the source as written, including the final CSS overrides.

**This is an exact implementation task, not a redesign.** The embedded implementation blocks are authoritative. The detailed specification in Sections 1â11 explains what that implementation produces. If a descriptive sentence appears to conflict with an embedded implementation block, use the embedded implementation.

There are only two remote visual dependencies: the publicly accessible photograph URL in Section 2 and the publicly accessible Google Fonts stylesheet. Both URLs are included in this prompt and require no user account, private file access, API key, or access to the original website. The logo, favicon, icons, acoustic diagram, waveform, and audio are all defined within this prompt. No other asset is required.

The finished website must run when the generated `index.html` is opened directly in a browser. Keep the ordinary deferred script tag in the embedded HTML; do not change it to an ES-module script tag for the portable version. Use only vanilla HTML, CSS, and JavaScript. Do not add React, Vue, Tailwind, GSAP, Lenis, Three.js, or another external JavaScript dependency. If your environment requires a scaffold to provide a preview, use the scaffold only as a hosting wrapper, and preserve the three portable output files.

Do not ask the user to upload a reference. Do not browse a previous project, retrieve a source archive, or rely on conversation history. Do not regenerate the photograph, substitute fonts, alter the brand, simplify the instrument, or invent additional sections. The listening console must be working HTML/SVG, not a screenshot.

After creating the files, run the checks in Section 11. Deliver a working preview when your environment supports one and make the three generated files available. Do not stop at a design description or a mockup.

## 1. The concept that must remain intact

The hero and the observatory are **two framings of one photograph**. They are not two backgrounds or two separate photographic sections. Use exactly one `.ocean-photo` image element inside one camera wrapper and one sticky viewport. A tall outer section creates scroll travel. Scroll progress drives a continuous pan across the photograph, with a subtle push-in that peaks midway and returns to neutral.

The visitor begins near a sunlit humpback whale. Large left-aligned editorial copy introduces a world below the noise. As the visitor scrolls, that copy rises, becomes visibly blurred, and only then disappears. The camera moves into deeper water. A short transitional caption appears between the two main framings. The observatory copy and its acoustic console enter on different motion curves, creating depth. The camera finishes its journey before the final UI finishes settling.

There must be no image crossfade, video, second copy of the photograph, scroll hijacking, or abrupt jump between frames. Native scrolling sets the target; a frame-rate-independent smoothing system animates the visual timeline toward it. A hard flick must still allow the camera journey to play out visibly.

## 2. Exact assets and fonts

Use this original photograph directly. Do not generate a replacement, change its color grading, crop it into another asset, or substitute stock photography. Cropping and camera movement must come from the CSS and JavaScript supplied below.[1]

```
https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/UzOGHqnhrWphTAZA.jpg
```

The image is 2304 Ã 1536 pixels. It shows one humpback whale across the upper-right portion, daylight and surface texture above, and continuous dark petrol-blue water below. The exact desktop and mobile framing is determined by the camera formulas included below.

Load these font families through the exact Google Fonts URL in `index.html`: **Space Grotesk** for display type, **DM Sans** for body and interface text, and **IBM Plex Mono** for technical labels. Preserve their requested weights. Do not substitute STIX Two Text, Switzer, General Sans, Inter, or a serif headline.[2]

Use the inline sonar-ring brand mark, SVG icon symbols, and SVG favicon fully defined in the HTML code block in Section 12. No additional image asset is needed. Both the photograph and web fonts require an internet connection; do not describe the three-file version as completely offline.

## 3. Art direction and design tokens

The result must feel like an editorial ocean expedition combined with a restrained scientific instrument. It is atmospheric, quiet, precise, and cinematicânot a generic SaaS landing page. Use a predominantly dark photographic composition with cream typography, muted sea-green labels, thin rules, and a few signal-orange accents.

Preserve these exact base tokens:

```css
--ink: #04191e;
--cream: #f0f2e8;
--muted: #adc1be;
--coral: #fa805b;
--rule: rgba(213,236,225,.2 );
--display: 'Space Grotesk', sans-serif;
--body: 'DM Sans', sans-serif;
--mono: 'IBM Plex Mono', monospace;
--gutter: clamp(24px,4.8vw,100px);
--travel: 300svh;
--ease: cubic-bezier(.16,1,.3,1);
--c: clamp(.64px,.071vw,1.25px);
```

Retain the subtle photographic shading gradients, translucent instrument surface, restrained shadow, and low-contrast dividers in the CSS included in Section 12. Do not add decorative glow blobs, unrelated illustrations, feature-card grids, testimonials, pricing cards, rounded navigation pills, or a separate marketing footer.

## 4. Desktop composition

Use 1440 Ã 900 as the primary desktop inspection viewport, while retaining fluid sizing at other widths.

### Masthead

The masthead is fixed, inset by `--gutter`, 108 pixels high, and separated from the image by a thin horizontal rule. At the left, show the 34-pixel sonar mark and the tightly controlled `PELAGICÂ®` wordmark. After a vertical divider, show this small two-line caption:

```
A CLOSER CONNECTION
TO A DEEPER WORLD
```

At the right, place `The mission`, `Observatory`, and the cream `Start listening` button with a northeast-arrow icon. The button turns coral on hover. There is no centered capsule-shaped navigation. The mission control opens an on-page dialog. Observatory and Start listening move to the signal framing.

### Hero

Position the hero at the left gutter with its vertical origin at 50% of the viewport. Its resting transform is `translateY(-42%)`; scroll adds the upward exit movement. The small coral-dot overline reads:

```
OCEAN INTELLIGENCE, HUMAN CURIOSITY
```

Use exactly these three headline lines, with an orange final period:

```
A world
below the
noise.
```

Use Space Grotesk at weight 400, `clamp(76px,8.65vw,168px)`, line-height `.98`, and letter-spacing `-.065em`, subject to the exact responsive overrides in the source.

Under the headline, place this two-line body text:

```
The ocean never stops speaking.
Itâs time we listened.
```

Beside it on desktop, show a thin circular down-arrow control and `Dive into the signal`. These form one functional link.

Keep the whale visible on the right. A small specimen annotation reads `MEGAPTERA NOVAEANGLIAE` and `One voice. An entire ocean.` It includes a coral plus and a short rule. A separate lower-right annotation reads `38Â° 36â² N 28Â° 37â² W` and `NORTH ATLANTIC Â· OPEN WATER`.

### Shared journey chrome

A narrow depth gauge sits close to the right viewport edge. It includes tiny tick marks, `DEPTH`, a coral moving marker, and an illustrative counter from `000 M` to `240 M`.

The bottom chapter rail is inside the pinned viewport. It has a thin top rule, a left down-arrow with `SCROLL TO DESCEND`, middle chapter controls `01 The surface` and `02 The signal`, and a right `FIELD NOTES` action. A thin progress line connects the chapter controls. When the signal framing becomes active, the left action changes to `BACK TO THE SURFACE` and the arrow reverses. These controls must work, not just look interactive.

Between the two main framings, briefly reveal the centered caption `LESS NOISE. MORE MEANING.` with short rules at either side.

## 5. Observatory composition

At the final framing, retain the same photograph, now panned into deeper dark water. Use an asymmetric split: narrative copy on the left and a larger instrument console on the right. Do not center a dashboard below a centered heading.

The left overline reads `THE PELAGIC OBSERVATORY`. The heading is:

```
Every sound
tells a story.
```

Use muted sea-green for `story.`. Below it, use this exact description:

```
Meet the voices beneath the surface. Explore ocean soundscapes, trace their patterns, and find a deeper connection to the blue.
```

The desktop note below a divider shows `01 â 03` beside:

```
A little curiosity.
A whole new perspective.
```

Include the `Why we listen` action, which opens the mission dialog.

The instrument is one proportionally scaled visual unit. Its width is `750 * --c`; its final height is `551 * --c`. **Use the final 551-unit height, not the earlier 529-unit declaration. Preserve the final CSS overrides that scale the consoleâs parent font size and line-height.** Those overrides prevent clipped disclosure text and overflowing statistics on small screens.

### Instrument content

The top bar contains the sonar mark, `Listening room`, a small `DEMO SIGNAL` status, and a download icon button. The location area shows `STATION Pâ014`, `North Atlantic`, and coordinates `38.60Â° N / 28.62Â° W`.

Next, show three functional tabs: `Humpback whale`, `Blue whale`, and `Fin whale`. Under them, use the SVG acoustic field included below at the left and the signal statistics at the right. Preserve the SVG rings, dashed axes, cardinal directions, subtle sector fill, sparse points, target circles, and `VOICE 01` annotation. This is an illustrative acoustic diagram, not an interactive geographic map.

The statistics show `SIGNAL FREQUENCY`, `ESTIMATED DEPTH`, and `SIGNAL CLARITY`. The bottom player has a circular play/stop control, the selected signal label, an SVG waveform, and elapsed time shown as `00:00 / 00:12`.

The instrumentâs bottom disclosure must remain visible:

```
ILLUSTRATIVE DATA Â· SYNTHESIZED AUDIO
```

On desktop, also show `PELAGIC / EXPLORER 01`. Beneath the frame, show `A SMALL WINDOW INTO A VAST WORLD.` and the `Headphones recommended` action.

All numbers and signals are demonstration content. Do not label them as actual live readings or genuine whale recordings.

## 6. Exact scroll and camera behavior

Use the complete JavaScript embedded in Section 12 without changing constants or easing curves. These are the critical relationships:

```
p = clamp((scrollY - scene.offsetTop) / (scene.offsetHeight - viewport.clientHeight), 0, 1)
q = clamp(p / 0.86, 0, 1)
cameraProgress = easeInOutCubic(q)
```

The photoâs width is `max(112%, 247.5svh)`, with its intrinsic aspect ratio preserved. Measure the rendered photo and viewport without including transformed scale. At widths above 900 pixels, the initial image x-offset is `(viewportWidth - imageWidth) * .16`. At 900 pixels and below, it is multiplied by `.57`. The final x multiplier is `.58` on desktop and `.71` on mobile. The initial y-offset is `(viewportHeight - imageHeight) * .025`; the final y-offset is `viewportHeight - imageHeight`.

Interpolate x and y using `cameraProgress`. Normal-motion zoom is `1 + .11 * sin(PI * q)`. The camera lands at 86% progress and holds. Reduced-motion zoom is exactly 1.

Use these timeline windows and preserve their independent curves:

| Property | Progress window | Curve or behavior |
| --- | --- | --- |
| Hero exit | `.297` to `.508` | Linear exit value, shaped separately below |
| Hero glow exit | `.55` to `.95` | In-out cubic |
| Deep-water shading | `.3` to `.9` | In-out cubic, multiplied by `.85` |
| Product opacity | `.557` to `.665` | Out cubic |
| Product visibility | After `.54` | Hidden before this threshold |
| Product copy arrival | `.563` to `.967` | Out quart, from 360 pixels below |
| Console arrival | `.557` to `.984` | Out cubic, from 520 pixels below |
| Interlude caption | In `.4` to `.46`; out `.51` to `.59` | Multiply the two linear tracks |

Hero lift is `exit^1.75 * 163px`. Hero blur is `exit^.9 * 18px` while it is exiting. Opacity holds initially, then follows `(1 - clamp((exit - .38) / .62))^1.25`. The wrapper handles the lift; the title and introductory blocks handle their own blur and opacity. At rest, the filter must resolve to `none`, not `blur(0px)`.

Do not map progress directly to the scrollbar without smoothing. In each animation frame:

```
dt = clamp(elapsedSeconds, .001, .05)
step = (target - current) * (1 - exp(-9 * dt))
current += clamp(step, -.40 * dt, .40 * dt)
if abs(target - current) < .0004: current = target
```

Run the camera requestAnimationFrame loop only while the target and current values differ. Scroll listeners are passive. Recalculate geometry on resize and image load. Chapter navigation may immediately set the native scroll target, but the rate-capped visual timeline must still play the journey. Do not lock the wheel or intercept ordinary touch scrolling.

Remove the moving-state performance hints at the timeline endpoints. The camera must return to `will-change: auto`. A completed journey must not retain blurred text.

## 7. Entrance animation and reduced motion

Add the `js` class to the root immediately. Wait for `document.fonts.ready`, with a 1200-millisecond fallback. If reduced motion is active or the page is already scrolled beyond `.02`, skip the intro and show the settled composition.

The three headline lines reveal upward inside individual clips. Use a 1.1-second `cubic-bezier(.16,1,.3,1)` animation with delays `.08s`, `.21s`, and `.34s`. Each line starts at `translateY(115%)`. Opacity reaches full visibility early in the reveal. Introductory copy fades without moving. Masthead, specimen annotation, coordinates, and chapter rail follow the exact timings in the embedded CSS.

Finish the intro by removing the clipping and filled-animation influence through the `is-open` class. Use the existing animation-end handler and 1800-millisecond backstop. Finish it early when scroll progress exceeds `.05` so the exit timeline takes precedence.

For reduced motion, use 120svh of scene travel, no intro, no push-in, no smoothing, no hero blur, and effectively disabled decorative transitions. Keep the reader-controlled camera framing change and all controls functional.

## 8. Responsive behavior

Preserve the complete responsive cascade in the CSS rather than approximating it with one generic mobile breakpoint. The supplied implementation contains rules for large screens, widths below 1100 pixels, navigation collapse at 900 pixels, narrow screens below 600 pixels, and short viewport heights.

At 900 pixels and below, replace desktop navigation with the circular two-line menu button. The dropdown contains `The mission`, `Observatory`, and `Field notes`. Opening it focuses its first control. Escape closes it and restores focus to the menu button. Close it after selection, on outside click, and when resizing above 900 pixels.

On narrow screens, keep the three-line hero headline, place the description and descent link below it, and retain the whale as the photographic subject. Hide the lower-right coordinates. Reduce the width of the depth ruler. Recompose the bottom rail into its exact two-row arrangement.

Stack observatory copy above the proportionally scaled instrument. Do not reflow its internal diagram and statistics into unrelated cards. Under the small-screen instrument, show a **readable native species selector and a full-size Play sample/Stop sample button**. Keep these synchronized with the instrument tabs and audio state. Hide the desktop console caption on these narrow screens.

The content must not overflow horizontally or overlap the fixed masthead and chapter rail. Check at least 320 Ã 640, 393 Ã 852, 768 Ã 1024, 900 Ã 700, 1440 Ã 900, and 1920 Ã 1080. Use `svh` for scene sizing so mobile browser chrome does not break the pinned composition.

## 9. Functional behavior

### Species selection

Use the exact demonstration dataset and waveform formula in the JavaScript. The initial species is humpback.

| Selection | Frequency | Estimated depth | Signal description | Clarity | Signal ID |
| --- | --- | --- | --- | --- | --- |
| Humpback | 124 Hz | 240 m | A complex, melodic song | Excellent | HBâ0082 |
| Blue whale | 21 Hz | 180 m | A slow, resonant pulse | Strong | BLâ0036 |
| Fin whale | 20 Hz | 310 m | A repeating rhythmic call | Clear | FNâ0019 |

Changing the selected species stops existing audio and updates the frequency, depth, description, clarity, signal ID, waveform, and target position. Preserve the precise seeds, target offsets, and oscillator tone arrays in the source. The tablist supports left/right arrows and Home/End, with correct selected state and roving tab index.

### Audio

Use only the native Web Audio API. Each sample is 12 seconds and consists of the exact six softly enveloped sine tones in the source. Create or resume the AudioContext only after user activation. Do not autoplay, fetch audio from a service, request microphone permission, or claim the audio is an authentic animal recording.

The play button changes to a stop/pause symbol while audio runs. Elapsed time advances, and waveform bars turn coral as playback progresses. Desktop and mobile controls share one state. Stop playback on species change, opening an information dialog, leaving the product framing, hiding the browser tab, or leaving the page. Show the existing error messages if playback is unavailable.

### Downloads and dialogs

The download button creates a real CSV Blob for the selected illustrative signal and triggers a download named `pelagic-[species]-illustrative-signal.csv`. Preserve the header, explanatory comment, data formulas, and success toast.

The mission and field-notes controls open the native HTML dialog with the exact titles, paragraphs, disclaimers, and actions embedded in the embedded JavaScript. Do not replace these with dead links or coming-soon alerts. Escape and the close button dismiss the dialog. Clicking outside its bounds also dismisses it. Restore focus appropriately and unlock body scrolling when it closes.

The headphone action shows its explanatory toast. Toasts dismiss automatically. Do not invent a login flow, backend, account creation, or data collection.

## 10. Accessibility and implementation quality

Keep all semantic HTML, accessible names, decorative-image attributes, SVG labeling, focus styles, dialog labeling, tab semantics, and the skip link defined in the embedded implementation. The off-stage product must be both visually hidden and inert until its reveal reaches the specified threshold. The exited hero must also become inert. The skip link takes the user to the observatory and focuses its heading after the motion settles.

Preserve the no-JavaScript message. The page must remain a frontend-only design concept, with no application API keys, analytics additions, live-data integration, or permissions requests.

## 11. Acceptance criteria

The delivered files must reproduce the embedded implementation, not merely resemble it. Confirm that there is exactly one photographic image element, that the image URL loads, and that the three local files work together when `index.html` is opened directly.

Check both camera directions. At an intermediate progress near `.42`, the headline should still be visible but substantially blurred and lifted. At the endpoints, the headline filter is `none`, the camera zoom returns to 1, and the camera has no active `will-change` hint. The final camera framing holds after `.86` while the product finishes arriving.

Test species tabs, keyboard tab navigation, native mobile selection, audio start/stop, elapsed-time progress, CSV download, mission dialog, field-notes dialog, Escape handling, mobile-menu focus, outside click, and return-to-surface controls. There should be no JavaScript exceptions. The instrumentâs disclosure and statistics must fit inside its frame, including at 320 pixels wide. Large mobile controls must remain above the chapter rail.

A production build or hosting wrapper must not alter the portable source. Do not insert framework bootstraps or environment-specific `/manus-storage/` paths into the downloadable `index.html`; it uses the public photograph URL specified above.

## 12. Complete implementation included inside this prompt

The following three blocks contain all the HTML, CSS, and JavaScript you need. They are not examples, downloads, or references to unavailable files. Create each output file from the full corresponding block below. Preserve UTF-8 punctuation and newline endings. Do not remove later CSS overrides as duplicates: their order is intentional.

### `index.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#051f26">
  <meta name="description" content="A world below the noise. Descend into PELAGIC, an immersive concept for discovering the hidden soundscapes of our ocean.">
  <title>PELAGIC â A world below the noise</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23051f26'/%3E%3Cg fill='none' stroke='%23f97751' stroke-width='3'%3E%3Ccircle cx='32' cy='32' r='20'/%3E%3Ccircle cx='32' cy='32' r='11'/%3E%3C/g%3E%3Ccircle cx='32' cy='32' r='3' fill='%23f97751'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;600&family=IBM+Plex+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="preload" as="image" href="https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/UzOGHqnhrWphTAZA.jpg">
  <link rel="stylesheet" href="./css/style.css">
  <script>document.documentElement.classList.add('js' );</script>
  <script defer src="./js/script.js"></script>
</head>
<body>
  <svg class="icon-defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></symbol>
    <symbol id="i-down" viewBox="0 0 24 24"><path d="M12 4v16m-6-6 6 6 6-6"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path d="m9 5 11 7-11 7Z"/></symbol>
    <symbol id="i-pause" viewBox="0 0 24 24"><path d="M9 5v14M16 5v14"/></symbol>
    <symbol id="i-sound" viewBox="0 0 24 24"><path d="m11 5-6 4H2v6h3l6 4V5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></symbol>
    <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
  </defs></svg>
  <a class="skip-link" href="#observatory" data-progress="1" data-focus-product>Skip to the observatory</a>
  <header class="site-header">
    <a class="brand" href="#surface" data-progress="0" aria-label="Pelagic, back to the surface">
      <svg class="brand-mark" viewBox="0 0 38 38" fill="none" aria-hidden="true"><circle cx="19" cy="19" r="16"/><circle cx="19" cy="19" r="10"/><circle cx="19" cy="19" r="4"/><path d="M19 0v10M19 28v10M0 19h10M28 19h10"/></svg>
      <span>PELAGIC<span class="brand-dot">Â®</span></span>
    </a>
    <span class="header-caption mono">A CLOSER CONNECTION  
TO A DEEPER WORLD</span>
    <nav class="desktop-nav" aria-label="Primary">
      <button class="nav-link" data-dialog="mission">The mission</button>
      <a class="nav-link" href="#observatory" data-progress="1">Observatory</a>
      <button class="header-cta" data-progress="1">Start listening <svg class="icon"><use href="#i-arrow"/></svg></button>
    </nav>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
    <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation" hidden>
      <button data-dialog="mission">The mission <span>â</span></button>
      <a href="#observatory" data-progress="1">Observatory <span>â</span></a>
      <button data-dialog="notes">Field notes <span>â</span></button>
    </nav>
  </header>

  <main>
    <section class="scene" id="surface" aria-label="A journey from the ocean surface to its soundscape">
      <div class="scene-viewport">
        <div class="backdrop" aria-hidden="true">
          <div class="camera"><img class="ocean-photo" src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/UzOGHqnhrWphTAZA.jpg" alt="" width="2304" height="1536" fetchpriority="high" decoding="async"></div>
          <div class="photo-shade"></div><div class="surface-glow"></div><div class="deep-shade"></div>
        </div>

        <div class="hero" id="hero">
          <p class="eyebrow hero-intro"><span class="signal-dot"></span> OCEAN INTELLIGENCE, HUMAN CURIOSITY</p>
          <h1 class="hero-title"><span class="line"><span class="line-inner">A world</span></span><span class="line"><span class="line-inner">below the</span></span><span class="line"><span class="line-inner">noise<span class="coral">.</span></span></span></h1>
          <div class="hero-bottom hero-intro"><p>The ocean never stops speaking.  
Itâs time we listened.</p><a class="dive-link" href="#observatory" data-progress="1"><span class="circle-button"><svg class="icon"><use href="#i-down"/></svg></span><span>Dive into the signal</span></a></div>
        </div>

        <div class="specimen" aria-hidden="true"><span class="specimen-cross">+</span><div><span class="mono">MEGAPTERA NOVAEANGLIAE</span><span>One voice. An entire ocean.</span></div><span class="specimen-line"></span></div>
        <div class="surface-coordinates mono" aria-hidden="true">38Â° 36â² N &nbsp; 28Â° 37â² W  
<span>NORTH ATLANTIC Â· OPEN WATER</span></div>

        <aside class="depth-gauge" aria-label="Illustrative descent depth"><span class="mono gauge-title">DEPTH</span><div class="gauge-track"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><span class="gauge-marker"></span></div><span class="mono gauge-value"><span id="depth-value">000</span> M</span></aside>

        <div class="transition-caption mono" aria-hidden="true"><span></span> LESS NOISE. MORE MEANING. <span></span></div>

        <section class="product" id="observatory" aria-labelledby="product-title" inert aria-hidden="true">
          <div class="product-copy">
            <p class="eyebrow"><span class="signal-dot"></span> THE PELAGIC OBSERVATORY</p>
            <h2 id="product-title" tabindex="-1">Every sound  
tells a <span class="soft">story.</span></h2>
            <p class="product-description">Meet the voices beneath the surface. Explore ocean soundscapes, trace their patterns, and find a deeper connection to the blue.</p>
            <div class="product-note"><span class="note-number mono">01 â 03</span><p>A little curiosity.  
A whole new perspective.</p></div>
            <button class="text-link" data-dialog="mission">Why we listen <svg class="icon"><use href="#i-arrow"/></svg></button>
          </div>

          <div class="console-wrap">
            <div class="console" aria-label="Interactive illustrative ocean listening console">
              <div class="console-header"><div class="console-brand"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 0v5M12 19v5M0 12h5M19 12h5"/></svg><span>Listening room</span></div><span class="demo-indicator mono"><i></i> DEMO SIGNAL</span><button class="download-button" id="download-data" aria-label="Download illustrative signal data as CSV" title="Download illustrative data"><svg class="icon"><use href="#i-download"/></svg></button></div>
              <div class="console-location"><div><span class="mono location-label">STATION Pâ014</span><h3>North Atlantic <span>â</span></h3></div><span class="mono location-coords">38.60Â° N  
28.62Â° W</span></div>
              <div class="species-tabs" role="tablist" aria-label="Choose an illustrative whale signal"><button id="tab-humpback" role="tab" aria-selected="true" aria-controls="signal-panel" tabindex="0" data-species="humpback">Humpback whale</button><button id="tab-blue" role="tab" aria-selected="false" aria-controls="signal-panel" tabindex="-1" data-species="blue">Blue whale</button><button id="tab-fin" role="tab" aria-selected="false" aria-controls="signal-panel" tabindex="-1" data-species="fin">Fin whale</button></div>
              <div id="signal-panel" class="signal-panel" role="tabpanel" aria-labelledby="tab-humpback">
                <div class="sonar-panel"><div class="sonar-label mono"><span>ACOUSTIC FIELD</span><span>5 KM</span></div>
                  <svg class="sonar" viewBox="0 0 430 270" role="img" aria-label="Illustrative acoustic field with a detected whale signal">
                    <defs><radialGradient id="sonar-fill"><stop offset="0" stop-color="#71ad9e" stop-opacity=".08"/><stop offset="1" stop-color="#71ad9e" stop-opacity="0"/></radialGradient><linearGradient id="scan-fill" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#f97751" stop-opacity="0"/><stop offset="1" stop-color="#f97751" stop-opacity=".12"/></linearGradient></defs>
                    <circle cx="215" cy="136" r="117" fill="url(#sonar-fill )"/><g class="sonar-grid"><circle cx="215" cy="136" r="29"/><circle cx="215" cy="136" r="58"/><circle cx="215" cy="136" r="87"/><circle cx="215" cy="136" r="116"/><path d="M70 136h290M215 10v252M133 54l164 164M133 218 297 54"/></g>
                    <g class="sonar-sweep"><path d="M215 136 329 111A117 117 0 0 0 298 53Z" fill="url(#scan-fill)"/><path d="m215 136 83-83" stroke="#f97751" stroke-opacity=".45"/></g>
                    <g fill="#76a8a1"><circle cx="153" cy="175" r="2"/><circle cx="193" cy="87" r="2"/><circle cx="311" cy="156" r="2"/><circle cx="178" cy="126" r="1.5"/></g>
                    <path d="M211 136h8m-4-4v8" stroke="#d3e4de" stroke-width="1.5"/>
                    <g id="sonar-target"><circle class="target-ring" cx="266" cy="92" r="15"/><circle class="target-ring inner" cx="266" cy="92" r="7"/><circle cx="266" cy="92" r="3" fill="#f97751"/><path d="m278 86 19-14h36" stroke="#f97751" stroke-opacity=".5" fill="none"/><text x="299" y="64" class="sonar-target-label">VOICE 01</text></g>
                    <text x="215" y="10" text-anchor="middle" class="sonar-direction">N</text><text x="364" y="139" class="sonar-direction">E</text><text x="215" y="268" text-anchor="middle" class="sonar-direction">S</text><text x="58" y="139" class="sonar-direction">W</text>
                  </svg>
                  <div class="sonar-foot mono"><span><i></i> VOICE DETECTED</span><span id="signal-id">HBâ0082</span></div>
                </div>
                <div class="signal-stats"><div><span class="mono">SIGNAL FREQUENCY</span><p><span id="frequency">124</span><small>Hz</small></p><span class="stat-caption" id="signal-type">A complex, melodic song</span></div><div><span class="mono">ESTIMATED DEPTH</span><p><span id="species-depth">240</span><small>m</small></p></div><div class="signal-quality"><span class="mono">SIGNAL CLARITY</span><p><span class="clarity-bars"><i></i><i></i><i></i><i></i><i></i></span><span id="clarity">Excellent</span></p></div></div>
              </div>
              <div class="audio-panel"><button class="play-button" id="play-sample" aria-label="Play synthesized humpback-inspired sample" aria-pressed="false"><svg class="icon"><use href="#i-play"/></svg></button><div class="waveform-wrap"><div class="waveform-meta mono"><span id="sample-title">HUMPBACK / SONG PATTERN</span><span id="sample-time">00:00 / 00:12</span></div><svg class="waveform" id="waveform" viewBox="0 0 520 42" preserveAspectRatio="none" aria-hidden="true"></svg></div></div>
              <div class="console-footer mono"><span>ILLUSTRATIVE DATA Â· SYNTHESIZED AUDIO</span><span>PELAGIC / EXPLORER 01</span></div>
            </div>
            <div class="console-caption"><span class="mono">A SMALL WINDOW INTO A VAST WORLD.</span><button id="headphone-hint">Headphones recommended <svg class="icon"><use href="#i-sound"/></svg></button></div>
            <div class="mobile-listening-controls"><select id="mobile-species" aria-label="Choose a whale signal"><option value="humpback">Humpback whale</option><option value="blue">Blue whale</option><option value="fin">Fin whale</option></select><button id="mobile-play" aria-label="Play synthesized audio sample" aria-pressed="false"><svg class="icon"><use href="#i-play"/></svg><span>Play sample</span></button></div>
          </div>
        </section>

        <footer class="scene-footer">
          <a class="scroll-cue" href="#observatory" data-progress="1"><svg class="icon"><use href="#i-down"/></svg><span class="mono" id="scroll-cue-text">SCROLL TO DESCEND</span></a>
          <div class="chapters" aria-label="Journey chapters"><button class="chapter active" data-progress="0" aria-label="Chapter one, the surface" aria-current="step"><span class="mono">01</span> The surface</button><span class="chapter-track"><i></i></span><button class="chapter" data-progress="1" aria-label="Chapter two, the signal"><span class="mono">02</span> The signal</button></div>
          <button class="field-notes mono" data-dialog="notes">FIELD NOTES <svg class="icon"><use href="#i-arrow"/></svg></button>
        </footer>
      </div>
    </section>
    <noscript><p class="no-script">Enable JavaScript to take the scroll-driven journey and explore the interactive listening room.</p></noscript>
  </main>

  <dialog class="info-dialog" id="info-dialog" aria-labelledby="dialog-title"><div class="dialog-inner"><button class="dialog-close" aria-label="Close dialog"><svg class="icon"><use href="#i-close"/></svg></button><p class="eyebrow" id="dialog-eyebrow">THE PELAGIC MISSION</p><h2 id="dialog-title">A quieter way  
to understand.</h2><div id="dialog-content"></div><button class="dialog-action" id="dialog-action">Explore the observatory <svg class="icon"><use href="#i-arrow"/></svg></button></div></dialog>
  <div class="toast" role="status" aria-live="polite" id="toast"></div>
</body>
</html>
```

### `css/style.css`

```css
/* PELAGIC â original art direction. No framework or external JS dependencies. */
:root{--ink:#04191e;--cream:#f0f2e8;--muted:#adc1be;--coral:#fa805b;--rule:rgba(213,236,225,.2);--display:'Space Grotesk',sans-serif;--body:'DM Sans',sans-serif;--mono:'IBM Plex Mono',monospace;--gutter:clamp(24px,4.8vw,100px);--travel:300svh;--ease:cubic-bezier(.16,1,.3,1);--hero-o:1;--hero-filter:none;--hero-rise:0px;--product-o:0;--product-vis:hidden;--copy-y:220px;--panel-y:460px;--cam-z:1;--cam-x:0px;--cam-y:0px;--depth-p:0;--glow-o:1;--deep-o:0;--transition-o:0;--c:clamp(.64px,.071vw,1.25px);color-scheme:dark}
*{box-sizing:border-box}html{margin:0;background:var(--ink);scroll-behavior:auto}body{margin:0;color:var(--cream);font-family:var(--body);-webkit-font-smoothing:antialiased}button,a{-webkit-tap-highlight-color:transparent}button,input{font:inherit}button{cursor:pointer;border:0;color:inherit;background:none}a{color:inherit;text-decoration:none}button,a{touch-action:manipulation}button:active{transform:scale(.97)}button:focus-visible,a:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--coral);outline-offset:6px;border-radius:2px}button:disabled{cursor:wait}::selection{background:var(--coral);color:var(--ink)}h1,h2,h3,p{margin:0}svg{display:block}.icon{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}.icon-defs{width:0;height:0;position:absolute;overflow:hidden}.mono,.eyebrow{font-family:var(--mono);font-size:10px;font-weight:400;letter-spacing:.07em;line-height:1.7}.coral{color:var(--coral)}.soft{color:#92b4af}.signal-dot{width:6px;height:6px;background:var(--coral);display:inline-block;border-radius:50%;margin-right:10px;box-shadow:0 0 12px #fa805b25}.eyebrow{display:flex;align-items:center;font-size:10px;letter-spacing:.11em}.skip-link{position:fixed;top:12px;left:12px;z-index:100;padding:15px;background:var(--cream);color:var(--ink);transform:translateY(-160%)}.skip-link:focus{transform:none}
/* Persistent, deliberately asymmetric masthead. */
.site-header{position:fixed;z-index:20;left:var(--gutter);right:var(--gutter);height:108px;top:0;display:flex;align-items:center;border-bottom:1px solid var(--rule);gap:42px}.brand{display:flex;align-items:center;gap:12px;flex-shrink:0}.brand>span{font:600 25px/1 var(--display);letter-spacing:.08em}.brand-dot{font:400 10px var(--body);vertical-align:top;margin-left:4px;letter-spacing:0}.brand-mark{width:34px;height:34px;stroke:var(--cream);stroke-width:1.1}.header-caption{font-size:8px;letter-spacing:.12em;color:#d1e0d5aa;line-height:1.5;padding-left:30px;border-left:1px solid var(--rule)}.desktop-nav{margin-left:auto;display:flex;gap:32px;align-items:center}.nav-link{font-size:12px;padding:14px 0;position:relative}.nav-link::after{content:'';height:1px;background:var(--cream);left:0;right:0;position:absolute;bottom:9px;transform:scaleX(0);transform-origin:left;transition:transform .25s var(--ease)}.nav-link:hover::after{transform:scaleX(1)}.header-cta{background:var(--cream);color:#08252a;display:flex;align-items:center;gap:26px;padding:13px 19px;font-size:12px;transition:background .2s,transform .16s;border-radius:3px}.header-cta:hover{background:var(--coral)}.header-cta .icon{width:18px;height:18px}.menu-toggle{display:none}.mobile-menu[hidden]{display:none}
/* Exactly one photo. A sticky camera, not two image sections. */
.scene{height:calc(100svh + var(--travel));position:relative}.scene-viewport{height:100svh;position:sticky;top:0;overflow:hidden;isolation:isolate}.backdrop{position:absolute;inset:0;z-index:-2;background:#04202a;overflow:hidden}.camera{position:absolute;inset:0;transform:scale(var(--cam-z));transform-origin:center}.ocean-photo{display:block;position:absolute;left:0;top:0;width:max(112%,247.5svh);height:auto;max-width:none;transform:translate3d(var(--cam-x),var(--cam-y),0)}.photo-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(1,21,26,.45) 0%,rgba(1,21,26,.14) 40%,transparent 67%),linear-gradient(180deg,rgba(1,19,24,.58) 0%,transparent 28%,transparent 57%,rgba(2,20,23,.8) 100%)}.surface-glow{position:absolute;inset:0;opacity:var(--glow-o);background:linear-gradient(90deg,rgba(7,45,44,.08),transparent 65%)}.deep-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,16,20,.55),rgba(0,16,20,.25));opacity:var(--deep-o)}.is-moving .camera,.is-moving .ocean-photo{will-change:transform}.is-moving .hero{will-change:transform}.is-moving .hero-title,.is-moving .hero-intro{will-change:filter,opacity}.is-moving .product-copy,.is-moving .console-wrap{will-change:transform,opacity}
/* Surface framing: open composition with the animal given its own space. */
.hero{position:absolute;left:var(--gutter);top:50%;transform:translateY(calc(-42% - var(--hero-rise)));visibility:var(--hero-vis,visible);max-width:65%;z-index:1}.hero-title{font-family:var(--display);font-weight:400;font-size:clamp(76px,8.65vw,168px);line-height:.98;letter-spacing:-.065em;margin-top:30px;opacity:var(--hero-o);filter:var(--hero-filter)}.hero-title .line{display:block;clip-path:inset(-.2em -.15em -.08em -.05em)}.line-inner{display:block}.hero-intro{opacity:var(--hero-o);filter:var(--hero-filter)}.hero-bottom{display:flex;align-items:center;gap:48px;margin-top:38px}.hero-bottom>p{font-size:14px;line-height:1.65;color:#c0d1cc}.dive-link{display:flex;align-items:center;gap:13px;font-size:12px}.circle-button{display:flex;align-items:center;justify-content:center;border:1px solid #dce5d757;width:45px;height:45px;border-radius:50%;transition:background .2s,color .2s,border-color .2s}.circle-button .icon{width:18px;height:18px}.dive-link:hover .circle-button{background:var(--coral);border-color:var(--coral);color:var(--ink)}.specimen{position:absolute;top:58%;right:13.5%;display:flex;align-items:flex-start;gap:15px;opacity:var(--hero-o);visibility:var(--hero-vis,visible);transform:translateY(calc(var(--hero-rise)*-.3))}.specimen-cross{color:var(--coral);font:300 26px/.7 var(--display)}.specimen>div{display:flex;flex-direction:column;gap:7px}.specimen .mono{font-size:8px;letter-spacing:.08em;color:#e4e9dc}.specimen>div>span:last-child{font-size:11px;color:#a9c0ba}.specimen-line{height:1px;width:54px;background:var(--coral);opacity:.65;margin-top:5px}.surface-coordinates{position:absolute;bottom:155px;right:var(--gutter);color:#e0eadd;opacity:var(--hero-o);visibility:var(--hero-vis,visible);font-size:10px;line-height:2;text-align:right}.surface-coordinates span{font-size:8px;color:#8fa8a5}.depth-gauge{position:absolute;right:22px;top:50%;transform:translateY(-50%);display:flex;align-items:center;flex-direction:column;gap:18px;color:#9db7b3;z-index:5}.gauge-title{font-size:7px;writing-mode:vertical-rl;letter-spacing:.15em}.gauge-track{height:182px;width:16px;display:flex;flex-direction:column;justify-content:space-between;position:relative;align-items:flex-end}.gauge-track i{width:6px;height:1px;background:#a3c3bc5e}.gauge-track i:nth-child(5n+1){width:13px;background:#b1c8c487}.gauge-marker{position:absolute;right:0;top:0;width:18px;height:2px;background:var(--coral);transform:translateY(calc(var(--depth-p)*180px));box-shadow:0 0 9px #f9775140}.gauge-value{font-size:7px;writing-mode:vertical-rl;letter-spacing:.06em}.transition-caption{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:25px;opacity:var(--transition-o);font-size:10px;letter-spacing:.16em;pointer-events:none}.transition-caption span{width:32px;height:1px;background:#c5d8cd4d}
/* Signal framing: the story at left, the instrument at right. */
.product{position:absolute;inset:0;display:grid;grid-template-columns:minmax(250px,.8fr) minmax(0,1.5fr);gap:5vw;align-items:center;padding:140px calc(var(--gutter) + 20px) 116px var(--gutter);visibility:var(--product-vis);opacity:var(--product-o)}.product-copy{transform:translateY(var(--copy-y))}.product-copy h2{font-family:var(--display);font-size:clamp(42px,4.65vw,83px);font-weight:400;line-height:1.04;letter-spacing:-.06em;margin:25px 0}.product-description{font-size:14px;line-height:1.8;color:#adc4be;max-width:330px}.product-note{display:flex;align-items:start;gap:20px;padding:23px 0;margin-top:28px;border-top:1px solid var(--rule);max-width:330px}.note-number{font-size:9px;color:var(--coral);padding-top:3px}.product-note p{font-size:12px;line-height:1.6;color:#adc4be}.text-link{font-size:12px;display:flex;align-items:center;gap:30px;padding:12px 0}.text-link:hover{color:var(--coral)}.text-link .icon{width:17px;height:17px}.console-wrap{transform:translateY(var(--panel-y));min-width:0;justify-self:end;width:calc(750 * var(--c))}.console{height:calc(529 * var(--c));border:1px solid #a6c8bd38;border-radius:calc(12 * var(--c));background:linear-gradient(135deg,#183a3fd6,#08262be8 66%);box-shadow:0 20px 100px #00131870,inset 0 1px 0 #ffffff08;overflow:hidden;position:relative;color:#dce8dd}.console-header{height:calc(58 * var(--c));padding:0 calc(23 * var(--c));display:flex;align-items:center;gap:calc(19 * var(--c));border-bottom:1px solid var(--rule)}.console-brand{display:flex;align-items:center;gap:calc(10 * var(--c));font-size:calc(14 * var(--c))}.console-brand svg{width:calc(23 * var(--c));height:calc(23 * var(--c));stroke:#c2d5ca;stroke-width:1;fill:none}.demo-indicator{margin-left:auto;font-size:calc(8 * var(--c));letter-spacing:.08em;color:#a1bdb1;display:flex;align-items:center;gap:calc(7 * var(--c))}.demo-indicator i{width:calc(4 * var(--c));height:calc(4 * var(--c));background:#9fc6b5;border-radius:50%}.download-button{display:flex;justify-content:center;align-items:center;width:calc(28 * var(--c));height:calc(30 * var(--c));border-left:1px solid var(--rule);padding-left:calc(12 * var(--c))}.download-button:hover{color:var(--coral)}.download-button .icon{width:calc(15 * var(--c));height:calc(15 * var(--c))}.console-location{display:flex;align-items:center;justify-content:space-between;padding:calc(21 * var(--c)) calc(25 * var(--c)) calc(19 * var(--c))}.location-label{font-size:calc(8 * var(--c));color:#9ab5b0;letter-spacing:.1em}.console-location h3{font:400 calc(27 * var(--c))/1.3 var(--display);letter-spacing:-.035em;margin-top:calc(5 * var(--c))}.console-location h3 span{font-size:calc(18 * var(--c));color:#809e97;margin-left:calc(7 * var(--c))}.location-coords{color:#9ab5b0;font-size:calc(9 * var(--c));text-align:right;line-height:1.7}.species-tabs{display:flex;gap:calc(24 * var(--c));height:calc(38 * var(--c));margin:0 calc(25 * var(--c));border-bottom:1px solid var(--rule)}.species-tabs button{font-size:calc(11 * var(--c));color:#9cb4ae;padding:0 0 calc(10 * var(--c));position:relative;transition:color .2s;white-space:nowrap}.species-tabs button:hover{color:#f3f3e7}.species-tabs button[aria-selected=true]{color:var(--cream)}.species-tabs button[aria-selected=true]::after{content:'';position:absolute;height:2px;left:0;right:0;bottom:-1px;background:var(--coral)}.signal-panel{display:grid;grid-template-columns:1.64fr 1fr;height:calc(240 * var(--c));padding:calc(15 * var(--c)) calc(25 * var(--c)) calc(14 * var(--c))}.sonar-panel{position:relative;border-right:1px solid var(--rule);padding-right:calc(19 * var(--c))}.sonar-label{display:flex;justify-content:space-between;font-size:calc(7 * var(--c));color:#8daaa2;position:relative;z-index:2}.sonar{position:absolute;top:calc(1 * var(--c));left:calc(6 * var(--c));height:calc(205 * var(--c));width:calc(350 * var(--c));overflow:visible}.sonar-grid{fill:none;stroke:#90b2a6;stroke-opacity:.18;stroke-width:.7}.sonar-grid path{stroke-dasharray:2 4}.sonar-sweep{transform-origin:215px 136px}.target-ring{fill:none;stroke:var(--coral);stroke-width:.7;opacity:.22}.target-ring.inner{opacity:.55}.sonar-target-label{fill:var(--coral);font-family:var(--mono);font-size:8px;letter-spacing:1px}.sonar-direction{fill:#6e9287;font-family:var(--mono);font-size:8px}.sonar-foot{position:absolute;bottom:0;left:0;right:calc(19 * var(--c));display:flex;justify-content:space-between;font-size:calc(7 * var(--c));color:#a8bcb0;letter-spacing:.05em}.sonar-foot i{display:inline-block;width:calc(3 * var(--c));height:calc(3 * var(--c));margin-right:calc(6 * var(--c));border-radius:50%;background:var(--coral)}.signal-stats{padding-left:calc(29 * var(--c));display:flex;flex-direction:column;justify-content:space-between}.signal-stats .mono{font-size:calc(7 * var(--c));color:#8faea5;letter-spacing:.05em}.signal-stats p{font-family:var(--display);font-size:calc(34 * var(--c));font-weight:400;line-height:1.2;margin-top:calc(3 * var(--c));letter-spacing:-.045em}.signal-stats small{font:400 calc(13 * var(--c)) var(--body);color:#abc1b8;margin-left:calc(5 * var(--c))}.stat-caption{font-size:calc(9 * var(--c));color:#a1b8ae;line-height:1.6}.signal-quality p{font:400 calc(10 * var(--c)) var(--body);display:flex;align-items:center;gap:calc(10 * var(--c));letter-spacing:0;margin-top:calc(9 * var(--c))}.clarity-bars{display:flex;align-items:flex-end;gap:calc(3 * var(--c));height:calc(13 * var(--c))}.clarity-bars i{display:block;background:#abd0b7;width:calc(3 * var(--c));height:40%}.clarity-bars i:nth-child(2){height:55%}.clarity-bars i:nth-child(3){height:70%}.clarity-bars i:nth-child(4){height:85%}.clarity-bars i:nth-child(5){height:100%}.audio-panel{margin:0 calc(25 * var(--c));padding-top:calc(14 * var(--c));border-top:1px solid var(--rule);display:flex;align-items:center;gap:calc(15 * var(--c));height:calc(76 * var(--c))}.play-button{border:1px solid #97b4a357;border-radius:50%;width:calc(40 * var(--c));height:calc(40 * var(--c));display:flex;justify-content:center;align-items:center;transition:background .2s,color .2s;flex-shrink:0}.play-button .icon{width:calc(17 * var(--c));height:calc(17 * var(--c))}.play-button:hover,.play-button[aria-pressed=true]{background:var(--coral);color:var(--ink);border-color:var(--coral)}.waveform-wrap{flex:1;min-width:0}.waveform-meta{display:flex;justify-content:space-between;font-size:calc(7 * var(--c));color:#a3b9b0;letter-spacing:.05em}.waveform{width:100%;height:calc(34 * var(--c));margin-top:calc(2 * var(--c));color:#91b6a5}.waveform line{stroke:currentColor;stroke-width:2.2;stroke-linecap:round}.waveform line.played{stroke:var(--coral)}.console-footer{padding:calc(13 * var(--c)) calc(25 * var(--c)) 0;display:flex;justify-content:space-between;font-size:calc(6.5 * var(--c));color:#83a298;letter-spacing:.04em}.console-caption{display:flex;justify-content:space-between;align-items:center;margin-top:calc(17 * var(--c));color:#8fada5;gap:10px}.console-caption>.mono{font-size:calc(7 * var(--c));letter-spacing:.06em}.console-caption button{display:flex;align-items:center;gap:8px;font-size:calc(9 * var(--c));padding:0}.console-caption button:hover{color:var(--cream)}.console-caption .icon{width:calc(12 * var(--c));height:calc(12 * var(--c))}
/* A restrained chapter rail, shared by both framings. */
.scene-footer{position:absolute;bottom:0;left:var(--gutter);right:var(--gutter);height:95px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--rule);z-index:5}.scroll-cue{display:flex;align-items:center;gap:15px;min-width:180px}.scroll-cue .icon{width:16px;height:16px;color:var(--coral);transition:transform .3s}.scroll-cue.is-return .icon{transform:rotate(180deg)}.scroll-cue .mono{font-size:8px;letter-spacing:.12em}.chapters{display:flex;align-items:center;gap:18px}.chapter{font-size:11px;color:#8ea8a2;padding:15px 0;display:flex;gap:10px;align-items:center}.chapter .mono{font-size:8px;color:#86a39a}.chapter.active{color:var(--cream)}.chapter.active .mono{color:var(--coral)}.chapter-track{width:80px;height:1px;background:#a2bfb43b;position:relative}.chapter-track i{display:block;width:100%;height:1px;background:var(--coral);transform-origin:left;transform:scaleX(var(--depth-p))}.field-notes{display:flex;align-items:center;gap:18px;font-size:8px;letter-spacing:.1em;padding:15px 0;min-width:180px;justify-content:flex-end}.field-notes .icon{width:15px;height:15px}.field-notes:hover{color:var(--coral)}
/* One-shot entrance. Filled animations are removed before the scroll exit. */
.js:not(.is-open) .site-header,.js:not(.is-open) .hero-intro,.js:not(.is-open) .scene-footer,.js:not(.is-open) .specimen,.js:not(.is-open) .surface-coordinates{opacity:0}.js:not(.is-open) .line-inner{transform:translateY(115%);opacity:0}.is-ready:not(.is-open) .site-header{animation:fade-in .65s linear forwards}.is-ready:not(.is-open) .line-inner{animation:line-reveal 1.1s var(--ease) forwards}.is-ready:not(.is-open) .line:nth-child(1) .line-inner{animation-delay:.08s}.is-ready:not(.is-open) .line:nth-child(2) .line-inner{animation-delay:.21s}.is-ready:not(.is-open) .line:nth-child(3) .line-inner{animation-delay:.34s}.is-ready:not(.is-open) .hero-intro{animation:fade-in .55s linear .8s forwards}.is-ready:not(.is-open) .scene-footer,.is-ready:not(.is-open) .specimen,.is-ready:not(.is-open) .surface-coordinates{animation:fade-in .55s linear 1s forwards}.is-open .line{clip-path:none}.is-open .line-inner{transform:none;opacity:1;animation:none}.is-open .hero-intro{animation:none}@keyframes fade-in{to{opacity:1}}@keyframes line-reveal{0%{transform:translateY(115%);opacity:0}25%{opacity:1}100%{transform:translateY(0);opacity:1}}
/* Native dialog: keyboard trap and Escape behavior are supplied by the browser. */
.info-dialog{padding:0;border:1px solid #5e7e734f;background:#0a282c;color:var(--cream);width:min(590px,calc(100% - 32px));max-height:calc(100svh - 48px);border-radius:10px;box-shadow:0 30px 120px #0009}.info-dialog::backdrop{background:#00171bba;backdrop-filter:blur(10px)}.info-dialog[open]{animation:dialog-in .25s var(--ease)}.dialog-inner{padding:52px;position:relative}.dialog-close{position:absolute;right:17px;top:17px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;border:1px solid var(--rule);border-radius:50%}.dialog-close:hover{background:#ffffff10}.dialog-inner .eyebrow{color:var(--coral);font-size:9px}.dialog-inner h2{font:400 48px/1.05 var(--display);letter-spacing:-.05em;margin:25px 0}.dialog-inner p:not(.eyebrow){font-size:14px;line-height:1.85;color:#b3c8bf;margin:16px 0}.dialog-inner h3{font:500 17px var(--display);margin-top:25px}.dialog-inner .fine-print{font-size:11px!important;border-top:1px solid var(--rule);padding-top:20px}.dialog-action{display:flex;align-items:center;justify-content:space-between;width:100%;padding:16px 18px;background:var(--coral);color:var(--ink);font-size:13px;margin-top:27px;border-radius:3px}.dialog-action .icon{width:18px;height:18px}.toast{position:fixed;z-index:60;bottom:30px;left:50%;transform:translate(-50%,15px);opacity:0;pointer-events:none;background:var(--cream);color:var(--ink);padding:14px 21px;border-radius:4px;box-shadow:0 10px 35px #0004;font-size:12px;transition:opacity .2s,transform .2s;width:max-content;max-width:calc(100% - 40px);text-align:center}.toast.is-visible{opacity:1;transform:translate(-50%,0)}.no-script{padding:30px;background:var(--ink)}@keyframes dialog-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
@media(min-width:1800px){:root{--c:1.3px}.hero-title{font-size:157px}}
@media(max-width:1100px){.header-caption{display:none}.desktop-nav{gap:25px}.hero-bottom{gap:25px}.hero-bottom>p{font-size:12px}.hero-title{font-size:9.1vw}.product{gap:3vw;grid-template-columns:1fr 1.6fr}.product-copy h2{font-size:4.7vw}.product-description{font-size:12px}.product-note{margin-top:18px;padding:17px 0}.product-note p{font-size:11px}.console-wrap{--c:calc((100vw - 2 * var(--gutter) - 20px) * .594 / 750)}.specimen{right:11%;top:59%}.specimen-line{display:none}}
@media(max-width:900px){:root{--gutter:30px;--travel:270svh}.site-header{height:88px}.brand>span{font-size:22px}.brand-mark{width:29px;height:29px}.desktop-nav{display:none}.menu-toggle{display:flex;margin-left:auto;width:42px;height:42px;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:1px solid var(--rule);border-radius:50%}.menu-toggle span{width:15px;height:1px;background:var(--cream);transition:transform .2s}.menu-toggle[aria-expanded=true] span:first-child{transform:translateY(3.5px) rotate(45deg)}.menu-toggle[aria-expanded=true] span:last-child{transform:translateY(-3.5px) rotate(-45deg)}.mobile-menu{position:absolute;top:76px;right:0;width:min(320px,100%);padding:14px;background:#08282af5;border:1px solid var(--rule);border-radius:6px;box-shadow:0 10px 30px #00111588;display:flex;flex-direction:column;animation:dialog-in .2s var(--ease)}.mobile-menu button,.mobile-menu a{padding:16px 12px;display:flex;align-items:center;justify-content:space-between;font-size:14px;text-align:left}.mobile-menu button:hover,.mobile-menu a:hover{background:#ffffff08}.mobile-menu span{color:var(--coral)}.hero{top:47%;max-width:90%;transform:translateY(calc(-30% - var(--hero-rise)))}.hero-title{font-size:clamp(75px,11.5vw,108px)}.hero .eyebrow{font-size:8px}.hero-bottom{margin-top:29px;gap:30px}.specimen{top:32%;right:10%;gap:9px}.specimen .mono{font-size:7px}.specimen>div>span:last-child{font-size:10px}.depth-gauge{right:10px}.surface-coordinates{bottom:132px;font-size:9px}.product{display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:27px;padding:110px var(--gutter) 102px}.product-copy h2{font-size:48px;margin:16px 0}.product-copy h2 br{display:none}.product-description{font-size:13px;line-height:1.7;max-width:430px}.product-note,.product-copy .text-link{display:none}.product-copy .eyebrow{font-size:8px}.console-wrap{align-self:center;width:calc(750 * var(--c));--c:min(calc((100vw - 2 * var(--gutter)) / 750),calc((100svh - 355px) / 555));max-width:100%}.console-caption{margin-top:12px}.scene-footer{height:80px}.scroll-cue{min-width:0}.field-notes{min-width:0}.chapter-track{width:40px}.chapters{gap:12px}.field-notes{font-size:7px;gap:8px}.scroll-cue .mono{font-size:7px}.scroll-cue{gap:9px}}
@media(max-width:600px){:root{--gutter:24px}.site-header{height:80px}.brand{gap:9px}.brand>span{font-size:20px;letter-spacing:.08em}.brand-mark{width:28px;height:28px}.hero{top:auto;bottom:144px;transform:translateY(calc(-1 * var(--hero-rise)));max-width:calc(100% - 2 * var(--gutter))}.hero .eyebrow{font-size:6.5px;letter-spacing:.08em}.signal-dot{width:4px;height:4px;margin-right:7px}.hero-title{font-size:clamp(62px,15.8vw,94px);line-height:1.01;margin-top:21px;letter-spacing:-.065em}.hero-bottom{align-items:flex-start;flex-direction:column;gap:21px;margin-top:25px}.hero-bottom>p{font-size:12px}.dive-link{font-size:11px;gap:11px}.circle-button{width:38px;height:38px}.circle-button .icon{width:16px;height:16px}.specimen{top:26%;right:12%;gap:8px;max-width:190px}.specimen .mono{font-size:6px}.specimen-cross{font-size:20px}.specimen>div>span:last-child{font-size:8px}.surface-coordinates{display:none}.depth-gauge{right:8px;top:52%;gap:12px}.gauge-track{height:120px}.gauge-marker{transform:translateY(calc(var(--depth-p)*118px));width:12px}.gauge-title,.gauge-value{font-size:6px}.gauge-track i{width:4px}.gauge-track i:nth-child(5n+1){width:9px}.scene-footer{height:108px;align-items:flex-start;padding-top:20px;flex-wrap:wrap}.scroll-cue{width:58%;height:20px;gap:9px}.scroll-cue .mono{font-size:7px}.scroll-cue .icon{height:14px;width:14px}.field-notes{order:2;height:20px;width:42%;justify-content:flex-end;font-size:7px;gap:9px;padding:0}.field-notes .icon{width:13px;height:13px}.chapters{order:3;width:100%;gap:15px;justify-content:center;height:40px;margin-top:6px}.chapter{font-size:9px;padding:8px 0;gap:8px}.chapter .mono{font-size:7px}.chapter-track{width:65px}.transition-caption{font-size:7px;gap:10px;letter-spacing:.06em}.transition-caption span{width:18px}.product{padding:103px var(--gutter) 129px;gap:25px;justify-content:center}.product-copy h2{font-size:clamp(37px,10.5vw,53px);line-height:1.05;margin:15px 0 13px}.product-copy h2 br{display:block}.product-copy .eyebrow{font-size:7px;letter-spacing:.06em}.product-description{font-size:11px;line-height:1.7;max-width:310px}.console-wrap{--c:min(calc((100vw - 2 * var(--gutter)) / 750),calc((100svh - 443px) / 555));align-self:center}.console-caption>.mono{display:none}.console-caption{justify-content:center;margin-top:10px}.console-caption button{font-size:8px;min-height:28px}.console-caption .icon{width:10px;height:10px}.download-button{min-height:26px;min-width:24px;padding-left:5px}.species-tabs{gap:calc(20 * var(--c))}.species-tabs button{min-height:28px;top:-5px;padding-bottom:5px}.console-footer{font-size:calc(7.5 * var(--c))}.console-footer>span:last-child{display:none}.dialog-inner{padding:40px 26px}.dialog-inner h2{font-size:40px}.dialog-inner p:not(.eyebrow){font-size:13px}}
@media(max-width:600px) and (min-height:740px){.hero{bottom:160px}.specimen{top:27%}.hero-title{font-size:16.5vw}.console-wrap{--c:calc((100vw - 2 * var(--gutter)) / 750)}}
@media(max-width:600px) and (max-height:690px){.hero{bottom:133px}.hero-title{font-size:14.8vw}.hero-bottom{flex-direction:row;gap:17px;align-items:center;margin-top:20px}.hero-bottom>p{font-size:10px}.dive-link{font-size:0}.circle-button{width:34px;height:34px}.specimen{top:22%}.product{gap:15px;padding-top:90px;padding-bottom:120px}.product-copy h2{font-size:34px;margin:12px 0}.product-copy h2 br{display:none}.product-description{font-size:10px;line-height:1.55}.console-wrap{--c:min(calc((100vw - 2 * var(--gutter)) / 750),calc((100svh - 350px) / 555))}.product-copy .eyebrow{font-size:6px}}
@media(min-width:901px) and (max-height:720px){.site-header{height:85px}.hero-title{font-size:min(8.5vw,15svh)}.hero{top:49%}.hero-title{margin-top:20px}.hero-bottom{margin-top:23px}.scene-footer{height:75px}.product{padding-top:103px;padding-bottom:93px}.console-wrap{--c:min(.071vw,calc((100svh - 210px) / 555))}.product-copy h2{font-size:min(4.6vw,8.5svh)}.product-note{display:none}.product-description{font-size:12px}.product-copy .text-link{margin-top:15px}.specimen{top:62%}.surface-coordinates{bottom:113px}}
@media(prefers-reduced-motion:reduce){:root{--travel:120svh}*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}.hero-title,.hero-intro{filter:none!important}.info-dialog::backdrop{backdrop-filter:none}}

/* Scale parent line boxes as well as the labels inside the proportional instrument. */
.console{font-size:calc(12 * var(--c));line-height:1.4;height:calc(551 * var(--c))}
.console-footer{padding-top:calc(10 * var(--c));line-height:1.5}
.mobile-listening-controls{display:none}
@media(max-width:600px){
  .console-wrap{--c:min(calc((100vw - 2 * var(--gutter)) / 750),calc((100svh - 461px) / 570))}
  .console-caption{display:none}
  .mobile-listening-controls{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;min-height:44px}
  .mobile-listening-controls select{font:400 10px var(--body);color:var(--cream);background:#0c2d31;border:1px solid var(--rule);border-radius:3px;height:40px;padding:0 24px 0 10px;width:55%;max-width:175px}
  .mobile-listening-controls select:focus-visible{outline:2px solid var(--coral);outline-offset:3px}
  .mobile-listening-controls button{display:flex;align-items:center;justify-content:center;gap:7px;font-size:10px;min-height:44px;padding:0 8px;white-space:nowrap}
  .mobile-listening-controls button .icon{width:15px;height:15px;color:var(--coral)}
}
@media(max-width:600px) and (min-height:740px){.console-wrap{--c:calc((100vw - 2 * var(--gutter)) / 750)}}
@media(max-width:600px) and (max-height:690px){.console-wrap{--c:min(calc((100vw - 2 * var(--gutter)) / 750),calc((100svh - 383px) / 570))}}
```

### `js/script.js`

```javascript
/* PELAGIC: vanilla, dependency-free. One photograph, two framings. */
(() => {
  'use strict';
  const root = document.documentElement;
  const scene = document.querySelector('.scene');
  const viewport = document.querySelector('.scene-viewport');
  const photo = document.querySelector('.ocean-photo');
  const hero = document.querySelector('.hero');
  const product = document.querySelector('.product');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
  const lerp = (a, b, t) => a + (b - a) * t;
  const outCubic = t => 1 - (1 - t) ** 3;
  const outQuart = t => 1 - (1 - t) ** 4;
  const inOut = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
  const track = (p, a, b, ease = t => t) => ease(clamp((p - a) / (b - a)));
  const set = (key, value) => root.style.setProperty(key, value);
  let geometry = { travel: 1, top: 0, x0: 0, x1: 0, y0: 0, y1: 0 };
  let current = 0, target = 0, frame = 0, lastTime = 0, focusProduct = false;
  let productVisible = false, heroHidden = false;
  const chapters = [...document.querySelectorAll('.chapter')];
  const cue = document.querySelector('.scroll-cue');
  const cueText = document.getElementById('scroll-cue-text');
  const depth = document.getElementById('depth-value');
  let lastDepth = -1, lastChapter = -1;

  function measure() {
    const w = viewport.clientWidth, h = viewport.clientHeight;
    const imageWidth = photo.offsetWidth, imageHeight = photo.offsetHeight;
    const mobile = w <= 900;
    geometry = {
      travel: Math.max(1, scene.offsetHeight - h), top: scene.offsetTop,
      x0: (w - imageWidth) * (mobile ? .57 : .16),
      x1: (w - imageWidth) * (mobile ? .71 : .58),
      y0: (h - imageHeight) * .025, y1: h - imageHeight
    };
    target = progress();
  }
  function progress() { return clamp((window.scrollY - geometry.top) / geometry.travel); }
  function finishIntro() { root.classList.add('is-open'); }

  function paint(p) {
    if (p > .05) finishIntro();
    const q = clamp(p / .86);
    const cameraProgress = inOut(q);
    set('--cam-x', `${lerp(geometry.x0, geometry.x1, cameraProgress).toFixed(3)}px`);
    set('--cam-y', `${lerp(geometry.y0, geometry.y1, cameraProgress).toFixed(3)}px`);
    set('--cam-z', reducedMotion.matches ? '1' : (1 + .11 * Math.sin(Math.PI * q)).toFixed(5));
    set('--glow-o', 1 - track(p, .55, .95, inOut));
    set('--deep-o', track(p, .3, .9, inOut) * .85);
    const exit = track(p, .297, .508);
    const opacity = (1 - clamp((exit - .38) / .62)) ** 1.25;
    set('--hero-rise', `${(exit ** 1.75 * 163).toFixed(2)}px`);
    set('--hero-o', opacity.toFixed(4));
    set('--hero-filter', exit > 0 && exit < 1 && !reducedMotion.matches ? `blur(${(exit ** .9 * 18).toFixed(2)}px)` : 'none');
    set('--hero-vis', exit >= 1 ? 'hidden' : 'visible');
    set('--product-o', track(p, .557, .665, outCubic).toFixed(4));
    set('--product-vis', p > .54 ? 'visible' : 'hidden');
    set('--copy-y', `${((1 - track(p, .563, .967, outQuart)) * 360).toFixed(2)}px`);
    set('--panel-y', `${((1 - track(p, .557, .984, outCubic)) * 520).toFixed(2)}px`);
    set('--depth-p', p.toFixed(5));
    set('--transition-o', (track(p, .4, .46) * (1 - track(p, .51, .59))).toFixed(4));
    root.classList.toggle('is-moving', p > .001 && p < .999);
    if (productVisible !== (p > .62)) {
      productVisible = p > .62;
      product.inert = !productVisible;
      product.setAttribute('aria-hidden', String(!productVisible));
      if (!productVisible) stopAudio();
    }
    if (heroHidden !== (exit >= 1)) {
      heroHidden = exit >= 1;
      hero.inert = heroHidden;
      hero.setAttribute('aria-hidden', String(heroHidden));
    }
    const depthValue = Math.round(p * 240);
    if (lastDepth !== depthValue) { depth.textContent = String(depthValue).padStart(3, '0'); lastDepth = depthValue; }
    const chapter = p >= .6 ? 1 : 0;
    if (lastChapter !== chapter) {
      chapters.forEach((button, i) => {
        button.classList.toggle('active', i === chapter);
        if (i === chapter) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
      });
      cue.dataset.progress = chapter === 1 ? '0' : '1';
      cue.href = chapter === 1 ? '#surface' : '#observatory';
      cue.classList.toggle('is-return', chapter === 1);
      cueText.textContent = chapter === 1 ? 'BACK TO THE SURFACE' : 'SCROLL TO DESCEND';
      lastChapter = chapter;
    }
    if (focusProduct && p > .98) {
      document.getElementById('product-title').focus({ preventScroll: true });
      focusProduct = false;
    }
  }
  function tick(time) {
    const dt = Math.min(.05, Math.max(.001, (time - lastTime) / 1000));
    lastTime = time;
    if (reducedMotion.matches) current = target;
    else {
      const step = (target - current) * (1 - Math.exp(-9 * dt));
      current += clamp(step, -.40 * dt, .40 * dt);
      if (Math.abs(target - current) < .0004) current = target;
    }
    paint(current);
    if (current !== target) frame = requestAnimationFrame(tick); else frame = 0;
  }
  function requestTick() {
    if (!frame) { lastTime = performance.now(); frame = requestAnimationFrame(tick); }
  }
  function goTo(p, shouldFocus = false) {
    focusProduct = shouldFocus;
    // Jump the scroll position; the rate-capped camera supplies the smooth journey.
    window.scrollTo({ top: geometry.top + p * geometry.travel, behavior: 'instant' });
    target = progress();
    requestTick();
  }
  window.addEventListener('scroll', () => { target = progress(); requestTick(); }, { passive: true });
  window.addEventListener('resize', () => { measure(); paint(current); requestTick(); if (innerWidth > 900) closeMenu(); }, { passive: true });
  window.addEventListener('pageshow', () => { measure(); target = progress(); requestTick(); });
  reducedMotion.addEventListener('change', () => { finishIntro(); measure(); requestTick(); });
  photo.addEventListener('load', () => { measure(); paint(current); });
  photo.addEventListener('error', () => { showToast('The ocean image could not load. Please check your connection.'); });

  // Mobile navigation: explicit focus restoration and complete close behavior.
  const menuToggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  function closeMenu(restoreFocus = false) {
    menu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    if (restoreFocus) menuToggle.focus();
  }
  menuToggle.addEventListener('click', () => {
    if (!menu.hidden) return closeMenu(true);
    menu.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    menu.querySelector('button, a').focus();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) closeMenu(true); });
  document.addEventListener('click', event => {
    const progressLink = event.target.closest('[data-progress]');
    if (progressLink) {
      event.preventDefault();
      goTo(Number(progressLink.dataset.progress), progressLink.hasAttribute('data-focus-product'));
      closeMenu();
    }
    if (!menu.hidden && !menu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });

  // Meaningful supporting content, kept inside this single-page experience.
  const dialog = document.getElementById('info-dialog');
  const dialogContent = {
    mission: {
      eyebrow: 'THE PELAGIC MISSION', title: 'A quieter way  
to understand.',
      html: '<p>There is a world we rarely see, but can begin to understand by listening. PELAGIC imagines a closer connection between people and the ocean through sound.</p><p>Our observatory concept brings hidden acoustic patterns into view: a song, a pulse, a voice crossing the blue. It is an invitation to slow down, pay attention, and stay curious.</p><p class="fine-print">PELAGIC is an independent design concept, not a live scientific service. All signals, coordinates, depth estimates, and measurements in the console are illustrative. Audio is synthesized in your browser, not a field recording.</p>'
    },
    notes: {
      eyebrow: 'FIELD NOTES / VOLUME 01', title: 'Listen a  
little closer.',
      html: '<h3>01 / Choose a voice</h3><p>At the observatory, switch between three illustrative whale signal patterns. Each selection changes the acoustic field, frequency readout, and waveform.</p><h3>02 / Make room for quiet</h3><p>Use headphones and a comfortable volume. Tap play to hear a short, synthesized interpretation. No sound plays until you ask it to.</p><h3>03 / Follow your curiosity</h3><p>Download the illustrative signal data as a CSV, or return to the surface and take the journey again.</p><p class="fine-print">This is an artistic interactive demo. The sounds are not authentic animal recordings, and the example values are not research measurements.</p>'
    }
  };
  let dialogTrigger = null;
  document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => {
    dialogTrigger = button.closest('.mobile-menu') ? menuToggle : button;
    const content = dialogContent[button.dataset.dialog];
    document.getElementById('dialog-eyebrow').textContent = content.eyebrow;
    document.getElementById('dialog-title').innerHTML = content.title;
    document.getElementById('dialog-content').innerHTML = content.html;
    closeMenu();
    stopAudio();
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  }));
  function closeDialog() { dialog.close(); }
  document.querySelector('.dialog-close').addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) closeDialog();
  });
  dialog.addEventListener('close', () => { document.body.style.overflow = ''; if (dialogTrigger) dialogTrigger.focus({ preventScroll: true }); });
  document.getElementById('dialog-action').addEventListener('click', () => { closeDialog(); goTo(1, true); });

  // Demonstration dataset: deliberately synthetic, no API or live-data claims.
  const species = {
    humpback: { name: 'Humpback', frequency: 124, depth: 240, type: 'A complex, melodic song', clarity: 'Excellent', id: 'HBâ0082', pattern: 'SONG PATTERN', seed: 2.1, dx: 0, dy: 0, tones: [124, 180, 98, 155, 110, 82] },
    blue: { name: 'Blue whale', frequency: 21, depth: 180, type: 'A slow, resonant pulse', clarity: 'Strong', id: 'BLâ0036', pattern: 'LOW-FREQUENCY PULSE', seed: 4.7, dx: -71, dy: 50, tones: [63, 52, 68, 48, 57, 44] },
    fin: { name: 'Fin whale', frequency: 20, depth: 310, type: 'A repeating rhythmic call', clarity: 'Clear', id: 'FNâ0019', pattern: 'RHYTHMIC CALL', seed: 7.3, dx: 20, dy: 73, tones: [80, 62, 80, 62, 80, 62] }
  };
  let selected = 'humpback';
  const tabs = [...document.querySelectorAll('[data-species]')];
  const waveform = document.getElementById('waveform');
  const play = document.getElementById('play-sample');
  const mobilePlay = document.getElementById('mobile-play');
  const mobileSpecies = document.getElementById('mobile-species');
  const sampleTime = document.getElementById('sample-time');
  const sampleLength = 12;
  let amplitudes = [], waveBars = [];
  let audioContext = null, audioMaster = null, audioNodes = [], audioFrame = 0, audioStart = 0, playing = false;

  function makeWaveform(seed) {
    amplitudes = Array.from({ length: 104 }, (_, i) => {
      const envelope = .13 + .87 * Math.sin(i * .092 + seed) ** 4;
      return Math.max(2, Math.round((5 + 29 * Math.abs(Math.sin(i * 1.71 + seed) * Math.cos(i * .32))) * envelope));
    });
    waveform.innerHTML = amplitudes.map((a, i) => `<line x1="${i * 5 + 2}" x2="${i * 5 + 2}" y1="${21 - a / 2}" y2="${21 + a / 2}"/>`).join('');
    waveBars = [...waveform.children];
  }
  function chooseSpecies(key) {
    stopAudio();
    selected = key;
    mobileSpecies.value = key;
    const data = species[key];
    tabs.forEach(tab => { const active = tab.dataset.species === key; tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; });
    document.getElementById('signal-panel').setAttribute('aria-labelledby', `tab-${key}`);
    document.getElementById('frequency').textContent = data.frequency;
    document.getElementById('species-depth').textContent = data.depth;
    document.getElementById('signal-type').textContent = data.type;
    document.getElementById('clarity').textContent = data.clarity;
    document.getElementById('signal-id').textContent = data.id;
    document.getElementById('sample-title').textContent = `${data.name.toUpperCase()} / ${data.pattern}`;
    document.getElementById('sonar-target').setAttribute('transform', `translate(${data.dx} ${data.dy})`);
    play.setAttribute('aria-label', `Play synthesized ${data.name.toLowerCase()}-inspired sample`);
    makeWaveform(data.seed);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => chooseSpecies(tab.dataset.species));
    tab.addEventListener('keydown', event => {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault(); tabs[next].focus(); chooseSpecies(tabs[next].dataset.species);
    });
  });
  function stopAudio(reset = true) {
    if (audioFrame) cancelAnimationFrame(audioFrame);
    audioFrame = 0;
    if (audioMaster && audioContext) {
      audioMaster.gain.cancelScheduledValues(audioContext.currentTime);
      audioMaster.gain.setTargetAtTime(0, audioContext.currentTime, .02);
    }
    audioNodes.forEach(node => { try { node.stop(); } catch (_) { /* already ended */ } });
    audioNodes = [];
    playing = false;
    play.setAttribute('aria-pressed', 'false');
    play.setAttribute('aria-label', `Play synthesized ${species[selected].name.toLowerCase()}-inspired sample`);
    play.querySelector('use').setAttribute('href', '#i-play');
    mobilePlay.setAttribute('aria-pressed', 'false');
    mobilePlay.setAttribute('aria-label', 'Play synthesized audio sample');
    mobilePlay.querySelector('use').setAttribute('href', '#i-play');
    mobilePlay.querySelector('span').textContent = 'Play sample';
    if (reset) {
      sampleTime.textContent = '00:00 / 00:12';
      waveBars.forEach(bar => bar.classList.remove('played'));
    }
  }
  function audioTick() {
    if (!playing) return;
    const elapsed = Math.min(sampleLength, audioContext.currentTime - audioStart);
    sampleTime.textContent = `00:${String(Math.floor(elapsed)).padStart(2, '0')} / 00:12`;
    waveBars.forEach((bar, i) => bar.classList.toggle('played', i / waveBars.length <= elapsed / sampleLength));
    if (elapsed >= sampleLength) { stopAudio(false); return; }
    audioFrame = requestAnimationFrame(audioTick);
  }
  async function playAudio() {
    if (playing) { stopAudio(); return; }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { showToast('Audio is not supported in this browser. Try a current browser.'); return; }
    play.disabled = true;
    mobilePlay.disabled = true;
    try {
      if (!audioContext) audioContext = new AudioCtx();
      await audioContext.resume();
      if (!productVisible || document.hidden) return;
      audioMaster = audioContext.createGain();
      audioMaster.gain.value = .22;
      audioMaster.connect(audioContext.destination);
      audioStart = audioContext.currentTime + .04;
      species[selected].tones.forEach((frequency, index) => {
        const start = audioStart + index * 2;
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(frequency, start);
        osc.frequency.exponentialRampToValueAtTime(frequency * .65, start + 1.7);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(.34, start + .35);
        gain.gain.exponentialRampToValueAtTime(.001, start + 1.9);
        osc.connect(gain); gain.connect(audioMaster);
        osc.start(start); osc.stop(start + 1.95);
        audioNodes.push(osc);
      });
      playing = true;
      play.setAttribute('aria-pressed', 'true');
      play.setAttribute('aria-label', 'Stop synthesized audio sample');
      play.querySelector('use').setAttribute('href', '#i-pause');
      mobilePlay.setAttribute('aria-pressed', 'true');
      mobilePlay.setAttribute('aria-label', 'Stop synthesized audio sample');
      mobilePlay.querySelector('use').setAttribute('href', '#i-pause');
      mobilePlay.querySelector('span').textContent = 'Stop sample';
      audioTick();
    } catch (_) { showToast('Audio could not start. Please try again.'); stopAudio(); }
    finally { play.disabled = false; mobilePlay.disabled = false; }
  }
  play.addEventListener('click', playAudio);
  mobilePlay.addEventListener('click', playAudio);
  mobileSpecies.addEventListener('change', () => chooseSpecies(mobileSpecies.value));
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopAudio(); });
  window.addEventListener('pagehide', () => { stopAudio(); if (audioContext) audioContext.suspend(); });

  document.getElementById('download-data').addEventListener('click', () => {
    const data = species[selected];
    const rows = ['# PELAGIC illustrative demo data â not research measurements', 'species,illustrative_frequency_hz,illustrative_depth_m,time_seconds,relative_amplitude', ...amplitudes.map((a, i) => `${data.name},${data.frequency},${data.depth},${(i * sampleLength / amplitudes.length).toFixed(3)},${(a / 34).toFixed(4)}`)];
    const url = URL.createObjectURL(new Blob([rows.join('\n') + '\n'], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a'); link.href = url; link.download = `pelagic-${selected}-illustrative-signal.csv`;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Illustrative signal data downloaded.');
  });
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message; toast.classList.add('is-visible');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 4000);
  }
  document.getElementById('headphone-hint').addEventListener('click', () => showToast('Use headphones at a comfortable volume. Audio is synthesized, not a field recording.'));

  makeWaveform(species[selected].seed);
  measure(); current = target = progress(); paint(current);
  const fontReady = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fontReady, new Promise(resolve => setTimeout(resolve, 1200))]).then(() => {
    if (reducedMotion.matches || progress() > .02) finishIntro();
    else { root.classList.add('is-ready'); setTimeout(finishIntro, 1800); }
  });
  document.querySelector('.hero-bottom').addEventListener('animationend', finishIntro, { once: true });
})();
```

## 13. Exact-source verification

For an unchanged UTF-8 copy of the three embedded implementation blocks above, these SHA-256 checksums verify byte-for-byte reproduction. Do not count the Markdown code fences as part of the files. Preserve each source blockâs final newline. These checksums apply to the standalone files, not a hosting platformâs transformed output.

```
a4946b4c635d119d9d595f4b8c395dbd0730f38f751bc2590428f87884131e5a  index.html
dd9e92e8bec8d3fbd13a83fe9e8030a542f28c1963eeccb96c2a8403fee35f37  css/style.css
f3eb955fa08183f65fc2c5e90bc636bb2993d13cd2feba5844578004a2451fc3  js/script.js
```

## 14. Final delivery â no additional user inputs

Deliver the working preview when available and the three files you generated from this prompt. Briefly confirm that the one-photo camera journey, mobile controls, and reduced-motion behavior were tested. State that the signal data is illustrative and the audio is synthesized. The user should not need to supply anything else. Exact implementation means preserving the included code and assets; minor text rasterization differences can still occur across browsers and operating systems. Do not claim that a redesigned approximation is an exact reproduction.

## References

[1]: https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/UzOGHqnhrWphTAZA.jpg "PELAGIC original underwater photograph"

[2]: https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;600&family=IBM+Plex+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap "PELAGIC exact Google Fonts stylesheet"

