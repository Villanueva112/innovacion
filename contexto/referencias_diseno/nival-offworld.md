# Nival â Offworld Collection

- Slug: `nival-offworld`
- Categoría: Creative
- URL: https://sitereel.ai/template/nival-offworld
- Resumen: An interactive digital-identity concept with olive and lime styling, a spotlight portrait reveal, and five selectable character finishes.

---

# Copy-paste prompt: Nival â The Offworld Collection

Build and deliver the complete **Nival â The Offworld Collection** website from this message alone. The entire implementation is embedded below, including its HTML, CSS, JavaScript, interface copy, SVG icons, public artwork URLs, animation settings, responsive layouts, local identity storage, and JSON export.

**Do not ask for an HTML upload, ZIP archive, screenshot, previous conversation, or another reference file. None is needed.** Copy the complete HTML block below into a UTF-8 file called `index.html`, preserving its contents. Run and verify that file, then deliver the working webpage and its full source. The embedded code is the authoritative specification, not a starting point for a redesign.

Do not abbreviate the code, replace it with a mockup, omit secondary sections, or generate a different site from the description. Do not introduce a framework, backend, account system, new analytics, or extra features. If your environment creates a framework scaffold automatically, make the supplied standalone HTML its rendered entry point without changing the original interface or behavior.

This is a **naturally scrolling, dark editorial character website**, not a fixed-height poster or a single-screen observatory. The design must reproduce the exact reveal animation, layout, finish selector, dialogs, typography, hover states, and mobile behavior described and implemented below.

## Visual design to preserve

Use the warm charcoal background `#151713`, dark olive panels, off-white text `#eeeee6`, muted gray-green text `#a2a69a`, fine dividing rules `#34382e`, and pale lime accent `#d5f87a`. The contrasting lower editorial section uses a pale surface `#e8e9de`. Preserve the precise gradients, shadows, borders, filters, spacing, and proportions in the implementation.

The typography combines **Space Grotesk** for navigation, body text, and most headings; **Instrument Serif** for expressive italic heading lines; and **IBM Plex Mono** for small uppercase technical labels. Do not substitute other fonts. Keep the lowercase `nivalÂ®` wordmark and its exact typographic styling rather than creating a new logo.

The page uses a centered container with a maximum width of 1600px and fluid side padding. At desktop sizes, the main experience has a left text column and a larger right specimen column. The headline reads:

```text
Thereâs more
to you.
Uncover it.
```

The last line is italic Instrument Serif in lime. Beneath it, retain the description, lime `Reveal your other side` button, collection link, and small globe-style annotation. The right column contains the Voyager portrait in a scientific specimen display with an olive circular backdrop, fine circular ring, measurement marks, vertical annotation, live-status dot, selected-finish name, layer label, and finish counter.

After the hero, preserve the edition strip, the five-finish collection, the pale `A surface is only / the beginning.` section, and the footer. These sections are essential to the design. Do not reduce the site to just the hero.

On mobile, the header becomes compact with a hamburger menu. The hero text appears above the portrait. The collection becomes two columns, with the final Lunar card spanning both columns as a horizontal card. The pale editorial section and footer stack vertically. Preserve all the embedded width breakpoints at 1600px, 1150px, 850px, 650px, and 360px, including their order. Allow normal document scrolling; do not scale the entire page to fit one viewport.

## Public assets and network requirements

Use the following two existing transparent character images directly. They are the exact portrait layers for this page, not prompts for generating new artwork.

| Image | Public URL |
|---|---|
| Pearl explorer / front asset | `https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/pleyoyiezrvAVwXT.webp` |
| Obsidian explorer / alternate asset | `https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/nhzjKZYyJIwLKYZu.webp` |

Use this exact Google Fonts stylesheet, already present in the code:

```text
https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400;500&display=swap
```

All required code, copy, and icons are included here. The two public artwork URLs and the Google Fonts stylesheet require internet access, but do not require credentials or separate uploads. This prompt is self-contained for reconstruction, not an offline distribution. If an external asset fails to load, identify that failure; do not silently substitute artwork and claim it is identical.

## Exact animation and reveal behavior

Preserve the one-time entrance animation: 0.75 seconds, cubic-bezier `(.22,1,.36,1)`, from opacity 0 and `translateY(18px)` to opacity 1 and no translation. Preserve the stagger delays of 0.08, 0.17, 0.25, and 0.32 seconds on their original elements. Do not replace this with a different motion library or add continuous floating, spinning, parallax, or particle effects. The specimen ring is a static visual element, not a rotating orbital animation.

The portrait has two aligned transparent image layers. The lower layer shows the selected surface; the upper layer is visible only through a soft circular alpha mask. A hidden canvas generates the mask without drawing or sampling remote image pixels. Use both standard and WebKit CSS mask properties. The mask must continue to work when the HTML is opened directly from disk.

The radius is `max(105,min(180,portraitWidth*0.29))` in local element pixels. Use gradient alpha stops of 1 at 0 and 0.62, 0.5 at 0.8, and 0 at 1. Pointer following advances 12% of the remaining distance per animation frame. Stop requesting frames when both remaining coordinate differences are at most 0.15 pixels. Compute coordinates relative to the rendered portrait bounds and its local dimensions, as implemented below.

On fine-pointer devices, hide the native cursor within the portrait and show the custom lime crosshair with a 38px circular outline. Moving away hides the unheld reveal. Clicking the portrait, tapping it, pressing Enter or Space while focused, activating `Hold reveal`, or clicking the main reveal button toggles a held reveal. The held mask is centered at 59% of the portrait width and 29% of its height.

Synchronize all pressed states. When held, change the main button to `Return to the surface` and the layer label to `Hidden layer â 02`. When released, restore `Reveal your other side` and `Surface layer â 01`. On phones at or below 650px, the main reveal action also scrolls the specimen into view. Touch devices receive the appropriate tap instruction.

Keep the original hover behavior: navigation underlines reveal from the left, finish cards lift by 4px, buttons change color, the primary button moves down 2px when pressed, and the small hold-toggle knob moves 10px. Preserve the source durations, including 0.2-second interface transitions and the 0.35-second front-image filter transition. Toasts remain visible for 2400ms. Preserve the native dialog behavior rather than adding an invented modal animation.

Respect `prefers-reduced-motion`: disable CSS animations, transitions, and smooth scrolling, and update the spotlight immediately rather than easing it. The interface must remain fully usable.

## Five finishes and synchronized UI

The initial unsaved state is Pearl, with the reveal released. Reuse the two images and the exact filter data below to produce the five finishes; do not generate five new characters.

| Finish | Hue rotation | Saturation | Surface image | Hidden image | Description |
|---|---|---|---|---|---|
| Pearl | 0Â° | 1 | Pearl | Obsidian | Quiet confidence |
| Obsidian | 0Â° | 1 | Obsidian | Pearl | After dark |
| Glacier | 155Â° | 0.8 | Pearl | Obsidian | A cooler state |
| Nebula | 65Â° | 1.1 | Obsidian | Pearl | Beautifully unknown |
| Lunar | 0Â° | 0.08 | Pearl | Obsidian | Less, but more |

Selecting a finish updates the live portrait, both layer assignments, hue and saturation, the finish name everywhere it appears, the two-digit counter, the selected card border and checkmark, and the identity-dialog preview. Preserve the card-specific background glows and the original DOM order. Selecting a finish must not silently save it or reset an already held reveal. Preserve the live selection toast.

## Navigation, identity saving, and dialogs

Keep all desktop and mobile navigation links functional. The mobile menu opens in document flow, focuses its first link, closes after choosing a link, closes on outside click or Escape, and closes when resizing out of the mobile breakpoint. Preserve focus restoration and accessible labels.

`Make it yours` and `Save your identity` open the identity editor. Its preview reflects the current finish. The call sign is required, trimmed on submission, and limited to 24 characters. Save the profile only in the current browser using localStorage key `nival.offworld.identity.v1`. No name or preference is sent to a server.

The stored JSON fields are `version`, `callSign`, `character`, `collection`, `finishIndex`, `finish`, and `savedAt`. Use version 1, character `Voyager`, collection `Offworld`, the selected finish values, and an ISO timestamp. A valid saved profile restores its finish and call sign when the page opens again. If browser storage is unavailable, keep the experience functional and allow downloading the generated profile.

The export action downloads `nival-offworld-identity.json` containing the last saved profile. Retain the exact save feedback, export-button visibility, empty-input handling, and validation-reset logic in the implementation. Do not replace local saving with account registration or add a backend.

Preserve the separate interaction-guide dialog with its mouse, touchscreen, keyboard, and personalization instructions. Both dialogs have the original dark surface, blurred backdrop, close button, outside-backdrop click handling, and native Escape behavior. Keep visible focus outlines, the skip link, all ARIA labels, pressed and expanded states, and live feedback regions.

## Complete implementation

The following single HTML block contains the whole website. Copy **all** of it into `index.html`. It is authoritative when a written summary leaves out a small detail. Do not request a separate source file and do not recreate the appearance approximately when the exact code is already embedded here.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#151713">
  <meta name="description" content="There's more to you. Uncover it. Discover Voyager, an interactive offworld identity with a hidden side and five distinct finishes.">
  <title>Nival â The Offworld Collection</title>
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='4' fill='%23d5f87a'/%3E%3Cpath d='M10 30V10h5l10 13V10h5v20h-5L15 17v13z' fill='%23151713'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    :root { --bg:#151713; --panel:#1c1f19; --text:#eeeee6; --muted:#a2a69a; --line:#34382e; --lime:#d5f87a; --serif:'Instrument Serif',Georgia,serif; --mono:'IBM Plex Mono',monospace; --sans:'Space Grotesk',Arial,sans-serif; }
    * { box-sizing:border-box; }
    html { scroll-behavior:smooth; scroll-padding-top:24px; background:var(--bg); }
    body { margin:0; color:var(--text); font-family:var(--sans); -webkit-font-smoothing:antialiased; }
    button,input,select { font:inherit; }
    button,a,input,select { -webkit-tap-highlight-color:transparent; }
    button { cursor:pointer; color:inherit; border:0; background:none; padding:0; }
    a { color:inherit; text-decoration:none; }
    svg { display:block; flex-shrink:0; }
    img { display:block; max-width:100%; }
    button,a,input,select { touch-action:manipulation; }
    :focus-visible { outline:2px solid var(--lime); outline-offset:5px; }
    ::selection { color:var(--bg); background:var(--lime); }
    [hidden] { display:none!important; }
    .wrap { width:min(100%,1600px); padding-inline:clamp(22px,4.2vw,72px); margin-inline:auto; }
    .mono { font-family:var(--mono); font-size:10px; line-height:1.6; font-weight:400; letter-spacing:.08em; text-transform:uppercase; }
    .arrow { width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:1.5; stroke-linecap:round; stroke-linejoin:round; }
    .skip { position:fixed; top:12px; left:12px; padding:12px 18px; z-index:100; color:var(--bg); background:var(--lime); transform:translateY(-160%); }
    .skip:focus { transform:none; }
    .site-header { border-bottom:1px solid var(--line); }
    .header-inner { display:flex; align-items:center; justify-content:space-between; gap:24px; height:92px; }
    .wordmark { display:flex; align-items:baseline; font-weight:700; font-size:31px; letter-spacing:-2px; line-height:1; }
    .wordmark sup { align-self:flex-start; font-size:11px; letter-spacing:0; margin-left:3px; margin-top:3px; font-weight:400; }
    .brand-lockup { display:flex; align-items:center; gap:28px; }
    .brand-caption { color:var(--muted); font-size:9px; letter-spacing:.1em; border-left:1px solid var(--line); padding-left:23px; }
    .desktop-nav { display:flex; align-items:center; gap:30px; margin-left:auto; margin-right:30px; }
    .desktop-nav a { font-size:12px; color:#bbc0b1; position:relative; padding-block:10px; transition:color .2s; }
    .desktop-nav a:hover { color:var(--lime); }
    .desktop-nav a::after { content:""; position:absolute; bottom:0; left:0; width:100%; height:1px; background:var(--lime); transform:scaleX(0); transform-origin:left; transition:transform .2s; }
    .desktop-nav a:hover::after { transform:scaleX(1); }
    .header-cta { display:flex; align-items:center; justify-content:center; gap:22px; border:1px solid #666d5a; min-height:43px; padding:0 17px; font-size:12px; transition:background .2s,color .2s; }
    .header-cta:hover { background:var(--lime); border-color:var(--lime); color:var(--bg); }
    .menu-toggle { display:none; width:42px; height:42px; border:1px solid var(--line); align-items:center; justify-content:center; }
    .menu-toggle svg { width:20px; height:20px; }
    .mobile-nav { padding-block:16px 22px; border-top:1px solid var(--line); }
    .mobile-nav a { display:block; padding:15px 0; border-bottom:1px solid var(--line); font-size:16px; }
    .mobile-nav button { margin-top:20px; }

    /* A fluid editorial split â not a transform-scaled poster canvas. */
    .experience { display:grid; grid-template-columns:minmax(0,.94fr) minmax(0,1.06fr); gap:30px; border-bottom:1px solid var(--line); min-height:760px; }
    .hero-copy { padding:64px 0 44px; display:flex; flex-direction:column; align-items:flex-start; position:relative; z-index:2; }
    .eyebrow { display:flex; align-items:center; gap:11px; color:#c8cdbd; margin:0; }
    .square { display:inline-block; width:6px; height:6px; background:var(--lime); }
    h1 { font-size:clamp(64px,6.45vw,104px); line-height:.99; font-weight:400; letter-spacing:-.067em; margin:34px 0 0; }
    h1>span { display:block; white-space:nowrap; }
    h1 .serif-line { font-family:var(--serif); font-style:italic; font-size:1.15em; font-weight:400; letter-spacing:-.035em; color:var(--lime); margin-top:5px; }
    .lede { max-width:340px; font-size:15px; color:var(--muted); line-height:1.75; margin:28px 0 29px; }
    .primary { display:inline-flex; align-items:center; justify-content:space-between; gap:35px; min-height:54px; padding:0 22px; background:var(--lime); color:var(--bg); font-weight:500; font-size:13px; border:1px solid var(--lime); transition:background .2s,transform .2s; }
    .primary:hover { background:#e7ffb0; }
    .primary:active { transform:translateY(2px); }
    .text-link { display:inline-flex; align-items:center; gap:10px; color:#c7ccbe; font-size:12px; border-bottom:1px solid #5e6554; padding-bottom:5px; transition:color .2s; }
    .text-link:hover { color:var(--lime); }
    .secondary-link { margin-top:20px; }
    .hero-footnote { display:flex; gap:16px; align-items:center; margin-top:auto; padding-top:46px; color:#979e8a; font-size:9px; }
    .index-symbol { width:34px; height:34px; color:#cad0be; }
    .hero-footnote b { display:block; color:#c8cfbc; font-weight:400; }
    .specimen { min-width:0; display:flex; flex-direction:column; padding-top:28px; }
    .specimen-top { display:flex; justify-content:space-between; align-items:center; gap:16px; color:#a5ae95; }
    .status { display:flex; align-items:center; gap:8px; }
    .status i { width:5px; height:5px; border-radius:50%; background:var(--lime); box-shadow:0 0 9px #d5f87a55; }
    .exhibit { position:relative; flex:1; min-height:610px; display:flex; align-items:flex-end; justify-content:center; isolation:isolate; overflow:hidden; }
    .exhibit::before { content:""; position:absolute; width:92%; aspect-ratio:1; border-radius:50%; background:radial-gradient(circle at 38% 32%,#5a6250 0%,#424b34 36%,#30382a 66%,#23291e 100%); left:6%; top:55px; z-index:-2; }
    .exhibit::after { content:""; position:absolute; inset:auto 0 0; height:130px; background:linear-gradient(transparent,var(--bg)); z-index:5; pointer-events:none; }
    .orbit { position:absolute; width:107%; aspect-ratio:1; border:1px solid #626c464a; border-radius:50%; left:-1%; top:13px; pointer-events:none; z-index:-1; }
    .orbit::after { content:""; position:absolute; width:8px; height:8px; background:var(--lime); border-radius:50%; left:13%; top:15%; box-shadow:0 0 20px #d5f87a55; }
    .axis-label { position:absolute; top:39%; right:6px; writing-mode:vertical-rl; color:#7c876a; font-size:8px; letter-spacing:.12em; z-index:6; }
    .scale-mark { position:absolute; left:0; top:28%; height:33%; width:8px; border-left:1px solid #58614c; background:repeating-linear-gradient(to bottom,#58614c 0px,#58614c 1px,transparent 1px,transparent 16px); opacity:.65; }
    .character-stack { width:min(100%,565px); aspect-ratio:4 / 5; position:relative; margin-top:17px; z-index:2; flex-shrink:0; outline-offset:-8px; }
    .character-stack:focus-visible { outline:1px dashed var(--lime); }
    .character-stack img { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; max-width:none; pointer-events:none; user-select:none; }
    .character-front { z-index:1; filter:drop-shadow(0 14px 24px #05070266) hue-rotate(var(--hue,0deg)) saturate(var(--sat,1)); transition:filter .35s; }
    .character-back { z-index:2; filter:hue-rotate(var(--hue,0deg)) saturate(var(--sat,1)); mask-image:linear-gradient(transparent,transparent); -webkit-mask-image:linear-gradient(transparent,transparent); mask-size:100% 100%; -webkit-mask-size:100% 100%; mask-repeat:no-repeat; -webkit-mask-repeat:no-repeat; mask-mode:alpha; }
    .mask-canvas { display:none; }
    .scan-cursor { position:absolute; width:38px; height:38px; margin:-19px; z-index:4; pointer-events:none; opacity:0; transition:opacity .2s; color:var(--lime); }
    .scan-cursor::before,.scan-cursor::after { content:""; position:absolute; background:currentColor; }
    .scan-cursor::before { width:18px; height:1px; left:10px; top:19px; }
    .scan-cursor::after { width:1px; height:18px; left:19px; top:10px; }
    .scan-cursor span { position:absolute; width:100%; height:100%; border:1px solid #d5f87a70; border-radius:50%; }
    .character-stack.is-pointing .scan-cursor { opacity:1; }
    @media (pointer:fine) { .character-stack { cursor:none; } }
    .scan-label { position:absolute; z-index:6; left:15px; bottom:17px; color:var(--text); pointer-events:none; }
    .scan-label strong { display:block; font-size:23px; line-height:1.25; letter-spacing:-1px; font-weight:400; }
    .scan-label small { display:block; margin-top:7px; color:#a7b196; }
    .specimen-counter { position:absolute; bottom:22px; right:12px; color:#a0aa8d; z-index:6; font-size:11px; }
    .control-strip { border-top:1px solid var(--line); display:flex; align-items:center; justify-content:space-between; gap:15px; min-height:77px; }
    .scan-instruction { display:flex; align-items:center; gap:11px; color:#a9b099; font-size:9px; }
    .scan-instruction svg { width:23px; height:23px; color:#d9dfcc; }
    .hold-reveal { display:flex; align-items:center; justify-content:center; gap:12px; border:1px solid #626b52; height:38px; padding:0 13px; font-size:11px; white-space:nowrap; transition:background .2s,color .2s; }
    .hold-reveal[aria-pressed="true"] { color:var(--bg); background:var(--lime); border-color:var(--lime); }
    .hold-reveal:hover { border-color:var(--lime); }
    .toggle-track { display:block; width:23px; height:12px; border:1px solid currentColor; border-radius:9px; padding:2px; }
    .toggle-track::after { content:""; display:block; width:6px; height:6px; border-radius:50%; background:currentColor; transition:transform .2s; }
    .hold-reveal[aria-pressed="true"] .toggle-track::after { transform:translateX(10px); }

    .edition-strip { display:flex; align-items:center; justify-content:space-between; gap:25px; min-height:68px; border-bottom:1px solid var(--line); color:#929b83; font-size:9px; }
    .edition-strip .edition-description { color:#d5dbcb; }
    .edition-strip .edition-description span { color:var(--lime); margin-right:9px; }
    .strip-right { display:flex; align-items:center; gap:35px; }
    .collection { padding-block:77px 72px; }
    .section-heading { display:flex; align-items:flex-end; justify-content:space-between; gap:30px; margin-bottom:29px; }
    .section-number { color:#a4ae91; margin:0 0 13px; }
    h2 { font-size:clamp(30px,3.3vw,48px); font-weight:400; letter-spacing:-.05em; margin:0; line-height:1.08; }
    h2 em { font-family:var(--serif); font-weight:400; font-size:1.16em; }
    .collection-note { color:var(--muted); font-size:12px; max-width:243px; line-height:1.7; margin:0 0 3px; }
    .finish-grid { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:13px; }
    .finish-card { min-width:0; text-align:left; padding:0; border:1px solid var(--line); background:#1d211a; position:relative; transition:border-color .2s,transform .2s; }
    .finish-card:hover { border-color:#9da987; transform:translateY(-4px); }
    .finish-card[aria-pressed="true"] { border-color:var(--lime); }
    .finish-art { height:193px; position:relative; overflow:hidden; background:radial-gradient(ellipse at 50% 95%,var(--card-glow,#515a3c),transparent 76%); }
    .finish-art::after { content:""; position:absolute; inset:auto 0 0; height:30px; background:linear-gradient(transparent,#1d211a); }
    .finish-art img { position:absolute; width:170px; max-width:none; height:212.5px; object-fit:contain; left:50%; top:12px; transform:translateX(-50%); filter:hue-rotate(var(--card-hue,0deg)) saturate(var(--card-sat,1)); }
    .finish-code { position:absolute; top:14px; left:14px; color:#b0b8a1; font-size:9px; }
    .selected-mark { display:grid; place-items:center; position:absolute; top:13px; right:13px; width:18px; height:18px; border:1px solid #69755a; color:transparent; }
    .finish-card[aria-pressed="true"] .selected-mark { color:var(--bg); background:var(--lime); border-color:var(--lime); }
    .selected-mark svg { width:12px; height:12px; }
    .finish-info { display:flex; align-items:flex-end; justify-content:space-between; gap:8px; padding:15px 16px 16px; border-top:1px solid #343c2a; }
    .finish-name { display:block; font-size:16px; font-weight:400; letter-spacing:-.4px; }
    .finish-description { display:block; color:#8e997e; font-size:8px; margin-top:6px; letter-spacing:.05em; }
    .finish-info .arrow { width:16px; height:16px; color:#a8b495; margin-bottom:2px; }
    .collection-foot { display:flex; align-items:center; justify-content:space-between; gap:20px; margin-top:20px; }
    .selection-readout { color:#9ca78b; font-size:9px; }
    .selection-readout strong { color:var(--lime); font-weight:400; }
    .collection-foot .text-link { font-size:10px; }

    .idea { background:#e8e9de; color:#22271b; padding-block:64px 66px; }
    .idea-inner { display:grid; grid-template-columns:1.05fr 1fr; gap:80px; }
    .idea .section-number { color:#69725c; }
    .idea h2 { font-size:clamp(46px,5.5vw,78px); font-family:var(--serif); line-height:.96; letter-spacing:-.035em; margin-top:27px; }
    .idea h2 em { font-size:1em; }
    .idea-copy>p { font-size:15px; color:#657059; line-height:1.8; max-width:470px; margin:0 0 24px; }
    .method-list { margin:0; padding:0; list-style:none; }
    .method-list li { display:grid; grid-template-columns:33px 1fr auto; align-items:baseline; gap:12px; border-top:1px solid #c7cdba; padding:14px 0; }
    .method-list li:last-child { border-bottom:1px solid #c7cdba; }
    .method-list .mono { font-size:9px; color:#737d66; }
    .method-list strong { font-size:13px; font-weight:500; }
    .method-list small { color:#737d66; font-size:11px; }
    .site-footer { padding-block:30px; }
    .footer-inner { display:flex; align-items:center; justify-content:space-between; gap:30px; }
    .footer-brand { display:flex; align-items:center; gap:22px; }
    .footer-brand .wordmark { font-size:25px; }
    .footer-caption { color:#838e75; font-size:8px; }
    .footer-links { display:flex; align-items:center; gap:25px; font-size:10px; color:#9daa8a; }
    .footer-links button:hover,.footer-links a:hover { color:var(--lime); }
    .toast { position:fixed; z-index:60; left:50%; bottom:24px; transform:translate(-50%,15px); opacity:0; pointer-events:none; background:var(--lime); color:var(--bg); padding:13px 19px; border:1px solid #ecffbb; font-size:12px; box-shadow:0 10px 35px #0005; max-width:calc(100% - 32px); width:max-content; transition:opacity .2s,transform .2s; }
    .toast.show { opacity:1; transform:translate(-50%,0); }

    dialog { width:min(540px,calc(100% - 32px)); padding:0; color:var(--text); background:#20251b; border:1px solid #5b6945; box-shadow:0 30px 120px #0008; max-height:calc(100svh - 40px); overflow:auto; }
    dialog::backdrop { background:#080b08c9; backdrop-filter:blur(8px); }
    .dialog-inner { padding:32px; }
    .dialog-header { display:flex; justify-content:space-between; align-items:center; gap:20px; margin-bottom:30px; }
    .dialog-header p { margin:0; color:#b2bf9c; }
    .dialog-close { width:34px; height:34px; border:1px solid #59664b; display:grid; place-items:center; }
    .dialog-close svg { width:16px; height:16px; }
    dialog h2 { font-size:43px; margin-bottom:16px; }
    .dialog-description { color:#b0bba1; font-size:13px; line-height:1.7; margin:0 0 24px; }
    .saved-preview { display:flex; align-items:center; gap:18px; border:1px solid #46513a; margin-bottom:26px; min-height:103px; background:#2a3420; padding:0 20px 0 5px; overflow:hidden; }
    .saved-preview img { width:100px; height:113px; object-fit:contain; align-self:flex-end; margin-top:6px; }
    .saved-preview p { margin:0; font-size:17px; }
    .saved-preview .mono { margin-top:7px; font-size:8px; color:#aab895; }
    label { display:block; font-size:11px; color:#c5ceb8; margin-bottom:9px; }
    input { display:block; width:100%; padding:13px; background:#151b11; border:1px solid #546344; color:var(--text); font-size:14px; border-radius:0; }
    input::placeholder { color:#768668; }
    .field-note { color:#9aa98a; font-size:10px; line-height:1.7; margin:9px 0 20px; }
    .dialog-action { width:100%; }
    .save-feedback { min-height:18px; margin:15px 0 0; color:var(--lime); font-size:11px; line-height:1.6; }
    .export-button { margin-top:15px; }
    .instructions { padding:0; list-style:none; margin:24px 0 0; }
    .instructions li { padding:16px 0; border-top:1px solid #46523a; color:#bdc8af; line-height:1.65; font-size:13px; }
    .instructions strong { color:var(--lime); font-weight:500; }

    @media (prefers-reduced-motion:no-preference) {
      .arrive { animation:arrive .75s both cubic-bezier(.22,1,.36,1); }
      .delay-1 { animation-delay:.08s; }.delay-2 { animation-delay:.17s; }.delay-3 { animation-delay:.25s; }.delay-4 { animation-delay:.32s; }
      @keyframes arrive { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:none; } }
    }
    @media (min-width:1600px) { .character-stack { width:610px; } .exhibit { min-height:730px; } .hero-copy { padding-top:85px; } .experience { gap:50px; } }
    @media (max-width:1150px) {
      .brand-caption { display:none; }
      .desktop-nav { margin-right:12px; gap:23px; }
      .experience { gap:20px; min-height:670px; }
      h1 { font-size:6.35vw; }
      .hero-copy { padding-top:53px; }
      .exhibit { min-height:510px; }
      .character-stack { width:100%; }
      .lede { font-size:14px; max-width:305px; }
      .hero-footnote { padding-top:31px; }
      .control-strip { gap:8px; }
      .scan-instruction { font-size:8px; gap:7px; }
      .hold-reveal { padding-inline:9px; gap:8px; }
      .finish-art { height:169px; }
      .finish-art img { width:148px; height:185px; }
      .finish-info { padding:13px 12px; }
      .finish-description { font-size:7px; }
      .idea-inner { gap:50px; }
    }
    @media (max-width:850px) {
      .header-inner { height:76px; gap:14px; }
      .desktop-nav { gap:20px; margin-right:0; }
      .desktop-nav a { font-size:11px; }
      .header-cta { font-size:11px; gap:12px; padding-inline:12px; }
      .experience { gap:15px; min-height:620px; }
      .hero-copy { padding-top:43px; padding-bottom:30px; }
      .eyebrow { font-size:8px; gap:8px; }
      h1 { margin-top:28px; font-size:6.5vw; }
      .lede { font-size:13px; max-width:260px; margin-block:24px; }
      .primary { min-height:49px; padding-inline:16px; gap:20px; font-size:11px; }
      .secondary-link { font-size:10px; }
      .hero-footnote { font-size:8px; }
      .exhibit { min-height:450px; }
      .exhibit::before { top:65px; }
      .orbit { top:48px; }
      .specimen-top { font-size:8px; gap:8px; }
      .axis-label { display:none; }
      .scan-instruction svg { display:none; }
      .scan-instruction { max-width:110px; line-height:1.6; }
      .hold-reveal { font-size:10px; }
      .specimen-counter { font-size:9px; right:0; }
      .scan-label { left:5px; }
      .scan-label strong { font-size:21px; }
      .scan-label small { font-size:8px; }
      .strip-right { gap:22px; }
      .edition-strip { font-size:8px; }
      .finish-grid { gap:8px; }
      .finish-name { font-size:14px; }
      .finish-art { height:139px; }
      .finish-art img { width:123px; height:153.75px; }
      .finish-info { padding:11px 9px; }
      .finish-description { display:none; }
      .finish-code { left:9px; top:9px; font-size:8px; }
      .selected-mark { top:8px; right:8px; width:15px; height:15px; }
      .idea-inner { gap:35px; }
      .idea-copy>p { font-size:13px; }
      .method-list small { display:none; }
    }
    @media (max-width:650px) {
      .wrap { padding-inline:22px; }
      .header-inner { height:74px; }
      .wordmark { font-size:29px; }
      .desktop-nav,.header-inner>.header-cta { display:none; }
      .brand-caption { display:block; border-left:0; padding-left:0; font-size:7px; }
      .brand-lockup { gap:20px; }
      .menu-toggle { display:flex; }
      .experience { grid-template-columns:1fr; gap:0; min-height:0; }
      .hero-copy { padding:41px 0 35px; }
      .eyebrow { font-size:9px; }
      h1 { font-size:clamp(59px,12.8vw,82px); margin-top:26px; }
      h1 .serif-line { font-size:1.1em; margin-top:5px; }
      .lede { max-width:350px; font-size:14px; line-height:1.7; margin:23px 0 23px; }
      .primary { min-height:51px; font-size:12px; padding-inline:19px; gap:35px; }
      .secondary-link { margin-top:18px; font-size:11px; }
      .hero-footnote { display:none; }
      .specimen { padding-top:21px; border-top:1px solid var(--line); }
      .specimen-top { font-size:9px; }
      .exhibit { min-height:0; margin-top:7px; }
      .character-stack { width:min(100%,480px); margin-top:27px; }
      .exhibit::before { width:92%; top:32px; left:6%; }
      .orbit { top:4px; }
      .axis-label { display:block; right:0; font-size:7px; }
      .scan-label { bottom:17px; left:4px; }
      .scan-label strong { font-size:24px; }
      .scan-label small { font-size:8px; }
      .specimen-counter { font-size:10px; }
      .control-strip { min-height:74px; }
      .scan-instruction { max-width:180px; font-size:8px; }
      .scan-instruction svg { display:block; width:20px; }
      .hold-reveal { font-size:10px; padding-inline:10px; }
      .edition-strip { min-height:69px; font-size:8px; align-items:flex-start; justify-content:center; flex-direction:column; gap:7px; padding-block:14px; }
      .strip-right { gap:21px; }
      .strip-right span:last-child { display:none; }
      .collection { padding-block:46px 42px; }
      .section-heading { display:block; margin-bottom:23px; }
      .section-number { font-size:9px; }
      h2 { font-size:35px; }
      .collection-note { margin-top:14px; font-size:12px; max-width:320px; }
      .finish-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:11px; }
      .finish-art { height:175px; }
      .finish-art img { width:153px; height:191.25px; }
      .finish-info { padding:12px; }
      .finish-name { font-size:16px; }
      .finish-description { display:block; font-size:7px; }
      .finish-code { left:12px; top:12px; }
      .selected-mark { top:10px; right:10px; }
      .finish-card:last-child { grid-column:1 / -1; display:grid; grid-template-columns:1fr 1fr; }
      .finish-card:last-child .finish-art { height:152px; }
      .finish-card:last-child .finish-art img { top:7px; }
      .finish-card:last-child .finish-info { align-items:center; border-top:0; border-left:1px solid var(--line); padding-inline:20px; }
      .finish-card:last-child .finish-code { top:12px; }
      .finish-card:last-child .selected-mark { z-index:3; }
      .collection-foot { align-items:flex-start; }
      .selection-readout { font-size:8px; }
      .collection-foot .text-link { font-size:9px; }
      .idea { padding-block:42px; }
      .idea-inner { grid-template-columns:1fr; gap:31px; }
      .idea h2 { font-size:61px; margin-top:22px; }
      .idea-copy>p { font-size:14px; margin-bottom:22px; }
      .method-list small { display:block; font-size:10px; }
      .method-list strong { font-size:12px; }
      .footer-inner { flex-direction:column; align-items:flex-start; gap:26px; }
      .footer-links { justify-content:space-between; width:100%; font-size:10px; }
      .footer-brand { gap:20px; }
      .dialog-inner { padding:25px; }
      dialog h2 { font-size:37px; }
    }
    @media (max-width:360px) {
      .wrap { padding-inline:18px; }
      .brand-caption { font-size:6px; }
      h1 { font-size:56px; }
      .finish-art { height:152px; }
      .finish-art img { width:137px; height:171.25px; }
      .finish-description { font-size:6px; }
      .scan-instruction { max-width:132px; }
      .scan-instruction svg { display:none; }
      .method-list small { display:none; }
    }
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after { animation:none!important; transition:none!important; scroll-behavior:auto!important; }
      html { scroll-behavior:auto; }
    }
  </style>
</head>
<body id="top">
  <a class="skip" href="#experience">Skip to the experience</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand-lockup" href="#top" aria-label="Nival home"><span class="wordmark">nival<sup>Â®</sup></span><span class="brand-caption mono">Independent identities.<br>Infinite possibilities.</span></a>
      <nav class="desktop-nav" aria-label="Main navigation"><a href="#experience">The experience</a><a href="#collection">The collection</a><a href="#idea">The idea</a></nav>
      <button class="header-cta" type="button" data-open-profile>Make it yours<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></button>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open navigation"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></button>
    </div>
    <nav class="mobile-nav wrap" id="mobile-nav" aria-label="Mobile navigation" hidden><a href="#experience">The experience</a><a href="#collection">The collection</a><a href="#idea">The idea</a><button class="header-cta" type="button" data-open-profile>Make it yours<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></button></nav>
  </header>
  <main>
    <div class="wrap">
      <section class="experience" id="experience" aria-labelledby="hero-heading">
        <div class="hero-copy">
          <p class="eyebrow mono arrive"><span class="square" aria-hidden="true"></span>The offworld collection / 007</p>
          <h1 id="hero-heading" class="arrive delay-1"><span>Thereâs more</span><span>to you.</span><span class="serif-line">Uncover it.</span></h1>
          <p class="lede arrive delay-2">A familiar surface. An unfamiliar universe.<br>Meet Voyager â a digital identity made<br>for the parts of you still undiscovered.</p>
          <button class="primary arrive delay-3" type="button" id="hero-reveal" aria-pressed="false"><span>Reveal your other side</span><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></button>
          <a class="text-link secondary-link arrive delay-4" href="#collection">Explore the five finishes<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m-5-5 5 5 5-5"/></svg></a>
          <div class="hero-footnote mono arrive delay-4"><svg class="index-symbol" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><circle cx="20" cy="20" r="14"/><ellipse cx="20" cy="20" rx="6" ry="14"/><path d="M6 20h28M20 6v28"/></svg><span><b>One explorer. Two realities.</b>Entirely in your browser.</span></div>
        </div>
        <div class="specimen arrive delay-2" id="specimen">
          <div class="specimen-top mono"><span>Identity study â V.007</span><span class="status"><i aria-hidden="true"></i>Live specimen</span></div>
          <div class="exhibit">
            <div class="orbit" aria-hidden="true"></div><div class="scale-mark" aria-hidden="true"></div><div class="axis-label mono" aria-hidden="true">EXP. 07 / HUMAN POTENTIAL: UNDEFINED</div>
            <div class="character-stack" id="character" role="button" tabindex="0" aria-label="Interactive Voyager portrait. Move your cursor to reveal the hidden identity, or press Enter to hold the reveal." aria-pressed="false">
              <img class="character-front" src="" data-front alt="Voyager explorer, Pearl finish" width="1200" height="1500" draggable="false" fetchpriority="high">
              <img class="character-back" src="" data-back alt="" width="1200" height="1500" aria-hidden="true" draggable="false">
              <canvas class="mask-canvas" aria-hidden="true"></canvas>
              <div class="scan-cursor" aria-hidden="true"><span></span></div>
            </div>
            <div class="scan-label"><strong>Voyager / <span data-current-name>Pearl</span></strong><small class="mono" id="layer-label">Surface layer â 01</small></div><span class="specimen-counter mono"><span data-current-index>01</span> / 05</span>
          </div>
          <div class="control-strip"><span class="scan-instruction mono"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M12 8v8m-4-4h8"/></svg><span id="gesture-hint">Move over the portrait<br>to look beneath the surface.</span></span><button class="hold-reveal" id="hold-reveal" type="button" aria-pressed="false"><span class="toggle-track" aria-hidden="true"></span><span>Hold reveal</span></button></div>
        </div>
      </section>
      <div class="edition-strip mono"><span class="edition-description"><span>â³</span>Not an avatar. A different point of view.</span><span class="strip-right"><span>05 finishes</span><span>02 hidden layers</span><span>01 you</span></span></div>
      <section class="collection" id="collection" aria-labelledby="collection-heading">
        <div class="section-heading"><div><p class="section-number mono">01 / Find your frequency</p><h2 id="collection-heading">Same soul. <em>Different surface.</em></h2></div><p class="collection-note">Five expressions of the same explorer.<br>Select a finish to make it your own.</p></div>
        <div class="finish-grid" role="group" aria-label="Voyager finishes">
          <button class="finish-card" type="button" data-finish="0" aria-pressed="true" aria-label="Select Pearl finish" style="--card-glow:#4f5940"><div class="finish-art"><img src="" data-card="0" alt="" draggable="false"></div><span class="finish-code mono">01</span><span class="selected-mark" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 8 3 3 7-7"/></svg></span><div class="finish-info"><span><span class="finish-name">Pearl</span><span class="finish-description mono">Quiet confidence</span></span><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></div></button>
          <button class="finish-card" type="button" data-finish="1" aria-pressed="false" aria-label="Select Obsidian finish" style="--card-glow:#214854"><div class="finish-art"><img src="" data-card="1" alt="" draggable="false"></div><span class="finish-code mono">02</span><span class="selected-mark" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 8 3 3 7-7"/></svg></span><div class="finish-info"><span><span class="finish-name">Obsidian</span><span class="finish-description mono">After dark</span></span><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></div></button>
          <button class="finish-card" type="button" data-finish="2" aria-pressed="false" aria-label="Select Glacier finish" style="--card-glow:#375454;--card-hue:155deg;--card-sat:.8"><div class="finish-art"><img src="" data-card="2" alt="" draggable="false"></div><span class="finish-code mono">03</span><span class="selected-mark" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 8 3 3 7-7"/></svg></span><div class="finish-info"><span><span class="finish-name">Glacier</span><span class="finish-description mono">A cooler state</span></span><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></div></button>
          <button class="finish-card" type="button" data-finish="3" aria-pressed="false" aria-label="Select Nebula finish" style="--card-glow:#4b3450;--card-hue:65deg;--card-sat:1.1"><div class="finish-art"><img src="" data-card="3" alt="" draggable="false"></div><span class="finish-code mono">04</span><span class="selected-mark" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 8 3 3 7-7"/></svg></span><div class="finish-info"><span><span class="finish-name">Nebula</span><span class="finish-description mono">Beautifully unknown</span></span><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></div></button>
          <button class="finish-card" type="button" data-finish="4" aria-pressed="false" aria-label="Select Lunar finish" style="--card-glow:#454842;--card-sat:.08"><div class="finish-art"><img src="" data-card="4" alt="" draggable="false"></div><span class="finish-code mono">05</span><span class="selected-mark" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 8 3 3 7-7"/></svg></span><div class="finish-info"><span><span class="finish-name">Lunar</span><span class="finish-description mono">Less, but more</span></span><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></div></button>
        </div>
        <div class="collection-foot"><span class="selection-readout mono">Current expression: <strong data-current-name>Pearl</strong></span><a class="text-link" href="#specimen">Back to live preview<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-5 5 5-5 5 5"/></svg></a></div>
      </section>
    </div>
    <section class="idea" id="idea" aria-labelledby="idea-heading"><div class="wrap idea-inner"><div><p class="section-number mono">02 / A little less ordinary</p><h2 id="idea-heading">A surface is only<br><em>the beginning.</em></h2></div><div class="idea-copy"><p>Weâre not one thing. Neither should our digital selves be. Voyager is an experiment in looking closer â a quiet exterior, an unexpected universe underneath, and the freedom to choose what you show.</p><ol class="method-list"><li><span class="mono">01</span><strong>Choose your expression.</strong><small>Five distinct finishes</small></li><li><span class="mono">02</span><strong>Look a little closer.</strong><small>Move, tap, or press Enter</small></li><li><span class="mono">03</span><strong>Make it your own.</strong><small>Save your identity locally</small></li></ol></div></div></section>
  </main>
  <footer class="site-footer"><div class="wrap footer-inner"><div class="footer-brand"><a href="#top" class="wordmark" aria-label="Nival home">nival<sup>Â®</sup></a><span class="footer-caption mono">An experiment in digital presence.<br>Designed for your other side.</span></div><div class="footer-links"><button type="button" data-open-guide>Interaction guide</button><button type="button" data-open-profile>Save your identity</button><a href="#top">Back to top â</a></div></div></footer>
  <div class="toast" role="status" aria-live="polite" aria-atomic="true"></div>

  <dialog id="profile-dialog" aria-labelledby="profile-title"><div class="dialog-inner"><div class="dialog-header"><p class="mono">Your offworld identity</p><button class="dialog-close" type="button" aria-label="Close identity editor"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m4 4 12 12M4 16 16 4"/></svg></button></div><h2 id="profile-title">Make it <em>yours.</em></h2><p class="dialog-description">A name. A finish. A different side of you.<br>Save your look in this browser â no account needed.</p><div class="saved-preview"><img src="" data-profile-image alt="Your selected Voyager finish"><div><p>Voyager / <span data-current-name>Pearl</span></p><p class="mono">Offworld collection Â· Identity 007</p></div></div><form id="profile-form"><label for="callsign">Your call sign</label><input id="callsign" name="callsign" placeholder="e.g. COSMIC_07" maxlength="24" required autocomplete="off"><p class="field-note">Up to 24 characters. Your name and chosen finish stay on this device.</p><button class="primary dialog-action" type="submit"><span id="save-label">Save this identity</span><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></button><p class="save-feedback" id="save-feedback" role="status" aria-live="polite"></p><button class="text-link export-button" id="export-profile" type="button" hidden>Download identity profile (.json)<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4"/></svg></button></form></div></dialog>
  <dialog id="guide-dialog" aria-labelledby="guide-title"><div class="dialog-inner"><div class="dialog-header"><p class="mono">A closer look</p><button class="dialog-close" type="button" aria-label="Close interaction guide"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m4 4 12 12M4 16 16 4"/></svg></button></div><h2 id="guide-title">Curiosity, <em>rewarded.</em></h2><ol class="instructions"><li><strong>With a mouse:</strong> move over the portrait. A soft spotlight reveals the explorerâs alternate identity.</li><li><strong>On a touchscreen:</strong> tap the portrait to hold the reveal. Tap again to return to the surface.</li><li><strong>With a keyboard:</strong> focus the portrait and press Enter or Space. You can also use the Hold reveal button.</li><li><strong>Make it personal:</strong> choose a finish from the collection, then select Make it yours. Save your call sign locally or download the profile.</li></ol></div></dialog>
  <script>
    (() => {
      'use strict';
      const FRONT = 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/pleyoyiezrvAVwXT.webp';
      const BACK = 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/nhzjKZYyJIwLKYZu.webp';
      const FINISHES = [
        {name:'Pearl',hue:0,sat:1,reverse:false},
        {name:'Obsidian',hue:0,sat:1,reverse:true},
        {name:'Glacier',hue:155,sat:.8,reverse:false},
        {name:'Nebula',hue:65,sat:1.1,reverse:true},
        {name:'Lunar',hue:0,sat:.08,reverse:false}
      ];
      const $ = selector => document.querySelector(selector);
      const $$ = selector => [...document.querySelectorAll(selector)];
      const stack = $('#character');
      const front = $('[data-front]'), back = $('[data-back]');
      const canvas = $('.mask-canvas'), ctx = canvas.getContext('2d');
      const cursor = $('.scan-cursor');
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      const holdButton = $('#hold-reveal'), primaryButton = $('#hero-reveal');
      const toast = $('.toast');
      const STORAGE_KEY = 'nival.offworld.identity.v1';
      let current = 0, locked = false, savedProfile = null, toastTimer;
      let mouse = {x:-9999,y:-9999}, smooth = {x:-9999,y:-9999};
      let raf = 0, radius = 160;
      // Mask coordinates use local element pixels, not rendered screen pixels.
      function render(x,y) {
        if (!ctx || !canvas.width || !canvas.height) return;
        ctx.clearRect(0,0,canvas.width,canvas.height);
        if (x > -radius && y > -radius) {
          const gradient = ctx.createRadialGradient(x,y,0,x,y,radius);
          gradient.addColorStop(0,'rgba(255,255,255,1)');
          gradient.addColorStop(.62,'rgba(255,255,255,1)');
          gradient.addColorStop(.8,'rgba(255,255,255,.5)');
          gradient.addColorStop(1,'rgba(255,255,255,0)');
          ctx.fillStyle = gradient;
          ctx.beginPath(); ctx.arc(x,y,radius,0,Math.PI*2); ctx.fill();
        }
        const url = `url(${canvas.toDataURL()})`;
        back.style.maskImage = url;
        back.style.webkitMaskImage = url;
      }
      function tick() {
        raf = 0;
        smooth.x += (mouse.x - smooth.x) * .12;
        smooth.y += (mouse.y - smooth.y) * .12;
        render(smooth.x,smooth.y);
        if (Math.abs(mouse.x-smooth.x) > .15 || Math.abs(mouse.y-smooth.y) > .15) raf = requestAnimationFrame(tick);
      }
      function aim(x,y,instant = false) {
        mouse.x=x; mouse.y=y;
        if (instant || motion.matches || smooth.x < -radius) {
          cancelAnimationFrame(raf); raf=0;
          smooth.x=x; smooth.y=y;
          render(x,y);
        } else if (!raf) raf=requestAnimationFrame(tick);
      }
      function resetSpotlight() {
        if (locked) aim(stack.offsetWidth*.59,stack.offsetHeight*.29,true);
        else aim(-9999,-9999,true);
      }
      function resizeCanvas() {
        canvas.width=stack.offsetWidth;
        canvas.height=stack.offsetHeight;
        radius=Math.max(105,Math.min(180,stack.offsetWidth*.29));
        stack.classList.remove('is-pointing');
        resetSpotlight();
      }
      function say(message) {
        clearTimeout(toastTimer);
        toast.textContent=message;
        toast.classList.add('show');
        toastTimer=setTimeout(()=>toast.classList.remove('show'),2400);
      }
      function setReveal(on,announce = true) {
        locked=on;
        [stack,holdButton,primaryButton].forEach(e=>e.setAttribute('aria-pressed',String(on)));
        primaryButton.querySelector('span').textContent=on ? 'Return to the surface' : 'Reveal your other side';
        $('#layer-label').textContent=on ? 'Hidden layer â 02' : 'Surface layer â 01';
        resetSpotlight();
        if (announce) say(on ? 'There you are. Your other side, revealed.' : 'Back to the surface.');
      }
      function selectFinish(index,announce=true) {
        current=((index%FINISHES.length)+FINISHES.length)%FINISHES.length;
        const finish=FINISHES[current];
        front.src=finish.reverse ? BACK : FRONT;
        back.src=finish.reverse ? FRONT : BACK;
        front.alt=`Voyager explorer, ${finish.name} finish`;
        stack.style.setProperty('--hue',finish.hue+'deg');
        stack.style.setProperty('--sat',String(finish.sat));
        $$('[data-current-name]').forEach(el=>{el.textContent=finish.name;});
        $$('[data-current-index]').forEach(el=>{el.textContent=String(current+1).padStart(2,'0');});
        $$('.finish-card').forEach((card,i)=>card.setAttribute('aria-pressed',String(i===current)));
        const preview=$('[data-profile-image]');
        preview.src=front.src;
        preview.alt=`Voyager, ${finish.name} finish`;
        preview.style.filter=`hue-rotate(${finish.hue}deg) saturate(${finish.sat})`;
        $('#save-label').textContent='Save this identity';
        $('#save-feedback').textContent='';
        if (announce) say(`${finish.name} selected. Your live portrait is updated.`);
      }
      $$('[data-card]').forEach((image,i)=>{image.src=FINISHES[i].reverse ? BACK : FRONT;});
      try {
        const stored=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
        if (stored && typeof stored.callSign==='string' && Number.isInteger(stored.finishIndex) && FINISHES[stored.finishIndex]) {
          savedProfile=stored;
          current=stored.finishIndex;
          $('#callsign').value=stored.callSign.slice(0,24);
          $('#export-profile').hidden=false;
        }
      } catch (_) { /* The experience also works when browser storage is unavailable. */ }
      selectFinish(current,false);
      resizeCanvas();
      if ('ResizeObserver' in window) new ResizeObserver(resizeCanvas).observe(stack);
      else addEventListener('resize',resizeCanvas,{passive:true});
      motion.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;aim(mouse.x,mouse.y,true);});
      stack.addEventListener('pointermove',event=>{
        if (event.pointerType==='touch') return;
        const rect=stack.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x=(event.clientX-rect.left)*stack.offsetWidth/rect.width;
        const y=(event.clientY-rect.top)*stack.offsetHeight/rect.height;
        cursor.style.left=x+'px';cursor.style.top=y+'px';
        stack.classList.add('is-pointing');
        if (!locked) aim(x,y);
      },{passive:true});
      stack.addEventListener('pointerleave',()=>{stack.classList.remove('is-pointing');resetSpotlight();},{passive:true});
      stack.addEventListener('pointercancel',()=>{stack.classList.remove('is-pointing');resetSpotlight();},{passive:true});
      stack.addEventListener('click',()=>setReveal(!locked));
      stack.addEventListener('keydown',event=>{
        if (event.key==='Enter'||event.key===' ') {event.preventDefault();setReveal(!locked);}
      });
      holdButton.addEventListener('click',()=>setReveal(!locked));
      primaryButton.addEventListener('click',()=>{
        setReveal(!locked);
        if (innerWidth<=650) $('#specimen').scrollIntoView({behavior:motion.matches?'auto':'smooth',block:'start'});
      });
      $$('.finish-card').forEach(card=>card.addEventListener('click',()=>selectFinish(Number(card.dataset.finish))));
      if (matchMedia('(pointer:coarse)').matches) $('#gesture-hint').textContent='Tap the portrait to reveal. Tap again to return.';

      const menu=$('.menu-toggle'), mobileNav=$('#mobile-nav');
      function closeMenu(returnFocus=false) {
        mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');
        if(returnFocus)menu.focus({preventScroll:true});
      }
      menu.addEventListener('click',()=>{
        const open=mobileNav.hidden;
        mobileNav.hidden=!open;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
        if(open)mobileNav.querySelector('a').focus({preventScroll:true});
      });
      $$('#mobile-nav a').forEach(link=>link.addEventListener('click',()=>closeMenu()));
      document.addEventListener('pointerdown',event=>{if(!mobileNav.hidden&&!mobileNav.contains(event.target)&&!menu.contains(event.target))closeMenu();},true);
      document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!mobileNav.hidden)closeMenu(true);});
      const narrow=matchMedia('(max-width:650px)');
      narrow.addEventListener('change',event=>{if(!event.matches)closeMenu();});

      const profileDialog=$('#profile-dialog'), guideDialog=$('#guide-dialog');
      $$('[data-open-profile]').forEach(button=>button.addEventListener('click',()=>{
        closeMenu();
        $('#save-feedback').textContent='';
        profileDialog.showModal();
        $('#callsign').focus({preventScroll:true});
      }));
      $$('[data-open-guide]').forEach(button=>button.addEventListener('click',()=>guideDialog.showModal()));
      $$('dialog').forEach(dialog=>{
        dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
        dialog.addEventListener('click',event=>{
          const r=dialog.getBoundingClientRect();
          if(event.target===dialog&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))dialog.close();
        });
      });
      $('#profile-form').addEventListener('submit',event=>{
        event.preventDefault();
        const input=$('#callsign');
        const callSign=input.value.trim();
        if(!callSign){input.setCustomValidity('Choose a call sign to save your identity.');input.reportValidity();return;}
        input.setCustomValidity('');
        savedProfile={version:1,callSign,character:'Voyager',collection:'Offworld',finishIndex:current,finish:FINISHES[current].name,savedAt:new Date().toISOString()};
        let stored=false;
        try {localStorage.setItem(STORAGE_KEY,JSON.stringify(savedProfile));stored=true;} catch (_) {}
        $('#save-label').textContent=stored?'Identity saved':'Identity ready';
        $('#save-feedback').textContent=stored ? `${callSign}, your ${FINISHES[current].name} identity is saved in this browser.` : 'Browser storage is unavailable. Download your identity profile below to keep it.';
        $('#export-profile').hidden=false;
      });
      $('#callsign').addEventListener('input',event=>event.target.setCustomValidity(''));
      $('#export-profile').addEventListener('click',()=>{
        if(!savedProfile)return;
        const blob=new Blob([JSON.stringify(savedProfile,null,2)+'\n'],{type:'application/json'});
        const url=URL.createObjectURL(blob), link=document.createElement('a');
        link.href=url;link.download='nival-offworld-identity.json';
        document.body.append(link);link.click();link.remove();
        setTimeout(()=>URL.revokeObjectURL(url),1000);
      });
    })();
  </script>
</body>
</html>
```

## Verify the recreated website

Run the page rather than stopping at code generation. Open the resulting HTML directly from disk and through the available website preview. Verify that both public image assets and the Google Fonts stylesheet load, no uncaught JavaScript errors occur, and the canvas mask works without cross-origin readback errors.

Test the desktop layout at 1440Ã1000 and the mobile layout at 390Ã844. Also check widths of 320px, 768px, 1024px, and 1600px. Confirm that the page scrolls naturally, no horizontal overflow occurs, all sections are present, the five finishes are arranged correctly at each breakpoint, and the portrait retains its aspect ratio.

Verify the 0.75-second entrance animations and their staggered delays in normal-motion mode. Test the cursor crosshair, eased pointer reveal, pointer-leave cleanup, held reveal, Enter/Space, touch toggling, mobile scroll-to-specimen behavior, hover states, and reduced-motion behavior. Do not substitute a dark circular overlay for a true transparent-image reveal.

Select each of the five finishes. Confirm the selected card, surface image, hidden image, filters, visible labels, counter, and identity preview update together. Make sure selecting a finish while the reveal is held preserves that held state.

Open the identity editor, test blank-input validation, save a call sign, and confirm localStorage restoration after reload. Verify that the downloaded JSON matches the last saved identity and that the unavailable-storage fallback remains functional. Test both dialogs, the mobile menu, outside-click and Escape handling, anchor navigation, and keyboard focus.

The UTF-8 HTML inside the single implementation block has this SHA-256 checksum when copied with its original final newlines:

```text
9379e4d5a0f2c9fd16b6f2ff8bb54497057cb8c85e1f947aa681ec4ea00e900d
```

The checksum is an optional code-integrity check, not a dependency on another file. All code needed to reproduce it is in this prompt. Avoid automatic formatting when checking byte equality. If the host injects a preview script or rewrites the file, disclose that change instead of claiming the resulting HTML is byte-identical.

Deliver the completed working webpage and the full standalone `index.html`. Keep the accompanying explanation short. State any tests you could not perform honestly. Do not ask for more design inputs or invent new functionality.

Exact source does not guarantee identical pixels across all browsers and operating systems. Compare at the same viewport size, zoom level, device pixel ratio, font-loading state, scroll position, motion preference, and interface state. Use a fresh browser storage state for the initial Pearl view; a saved identity intentionally changes the starting finish. This qualification does not authorize redesigning the page.

## References

The complete embedded HTML is the implementation reference; no separate source document is needed. Space Grotesk can also be verified in the official Google Fonts catalog. [1] This link is optional background information, not an additional build input.

[1]: https://fonts.google.com/specimen/Space+Grotesk "Space Grotesk â Google Fonts"
