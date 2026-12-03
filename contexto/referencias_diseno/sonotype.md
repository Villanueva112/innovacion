# Sonotype

- Slug: `sonotype`
- Categoría: Technology
- URL: https://sitereel.ai/template/sonotype
- Resumen: An acoustic-intelligence concept with a cinematic sea-glass visual, three evolving story chapters, and interactive playback controls.

---

Build a complete, working website called **SONOTYPE** from scratch using only this prompt. You do not need an existing project, HTML file, ZIP, screenshot, reference website or previous conversation. Write all required code yourself. Fetch the public assets specified below without asking the user to upload them.

This is a precise reproduction task, not an invitation to redesign. Follow the exact copy, dimensions, colors, fonts, media, timeline and interactions below. Complete the implementation, browser testing and production build, then provide the working preview.

## 1. Experience and technical scope

Create a premium, editorial-style, fictional acoustic-intelligence website. It consists of one full-viewport cinematic stage, fixed navigation, three alternating text panels and small playback controls. The visual is a translucent sea-glass ribbon structure on a midnight-blue background. The camera moves toward it, travels between its layers and pulls back again.

The hero is a **24-second autoplaying, muted, looping MP4**. It is not scroll-controlled and not an interactive 3D model. The video timeline automatically selects the visible text panel. Do not add a long scrolling container, footer, additional sections, cards, pricing, testimonials, forms or extra copy.

Use **Vite with vanilla HTML, CSS and JavaScript modules**. Create `index.html`, `style.css`, `main.js`, `package.json` and a `media/` directory. Use a module package with `dev` set to `vite --host 0.0.0.0`, `build` set to `vite build`, and Vite as the development dependency. Use Node.js compatible with Vite 7. Run through a development server, not `file://`.

Do not add React, Tailwind, GSAP, Three.js, WebGL, MP4Box, WebCodecs, a canvas frame bank or another animation library. No backend, authentication, database or payment integration is needed. If the hosting platform imposes a different file structure, adapt the wiring without changing the appearance or behavior.

## 2. Exact media â download these yourself

Use the following public assets. They contain the actual cinematic artwork and do not require access to another user's project. Download them into your own project or its managed asset storage; use the resulting same-origin paths where possible. Do not regenerate, recolor, replace or add filters to the footage.[1] [2] [3] [4]

**Hero video â `media/sonotype-cinematic-story.mp4`**

https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/LDssTihFFejbJtjB.mp4

**Video poster â `media/sonotype-cinematic-poster.webp`**

https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/FkyXAAQuKYAhLNAn.webp

**Social preview â `media/sonotype-tidal-social.webp`**

https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/YxTHSBgvuMSoKgLF.webp

**Favicon â `media/sonotype-tidal-mark.svg`**

https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/RTxLnauqrkEeVPuU.svg

The video is silent H.264, 1600 Ã 900, 24 fps and exactly 24 seconds long. Its poster is the matching opening frame. If an asset cannot be retrieved, report the retrieval problem rather than silently substituting media or claiming an exact match. Do not require the user to supply another file. This prompt is self-contained as an implementation brief, but internet access is required to retrieve its public media and fonts.

## 3. Design tokens and typography

Use these exact values:

| Property | Value |
| --- | --- |
| Background / midnight | `#021924` |
| Main text / ivory | `#f0f4e9` |
| Accent / sea glass | `#c0ecd9` |
| Muted paragraph text | `#b9cdcd` |
| Body font | `Manrope, Arial, sans-serif` |
| Display font | `Instrument Serif, Georgia, 'Times New Roman', serif` |
| Primary easing | `cubic-bezier(0.23, 1, 0.32, 1)` |

Load Instrument Serif in regular and italic, and Manrope in weights 400, 500, 600 and 700, using this stylesheet:[5]

https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap

Preconnect to `https://fonts.googleapis.com` and `https://fonts.gstatic.com`, using `crossorigin` for the latter. Do not substitute another font when these fonts are available.

Reset all element margins and padding to zero; use `box-sizing: border-box`. Keep the default root font size at 16px. Set `color-scheme: dark`, the body background and text to the tokens above, horizontal overflow hidden and `-webkit-font-smoothing: antialiased`. Use Manrope on buttons. Give links and buttons a 2px mint `:focus-visible` outline with 7px offset, and disable the mobile tap highlight. Selection is mint with dark text.

Desktop headings use Instrument Serif, weight 400, `font-size: clamp(2.5rem, 3.45vw, 3.125rem)`, line-height `1.06`, letter-spacing `-.022em` and 20px bottom margin. The emphasized words use actual italic Instrument Serif, weight 400, in mint.

Paragraphs use Manrope, weight 400, muted text, `font-size: clamp(.875rem, 1.08vw, 1rem)`, line-height `1.7`, maximum width 390px and 28px bottom margin.

## 4. Page layers and desktop layout

Create a relative stage with width 100%, `height: 100vh` followed by `height: 100svh`, and `overflow: clip`. Its video is absolutely positioned at all four edges, width and height 100%, `object-fit: cover`, `object-position: 50% 50%`, midnight background, `pointer-events: none` and z-index 1.

Use a separate absolute content overlay at all four edges with the same viewport height, `overflow: clip`, z-index 3 and no pointer events of its own. Its three panels each cover the overlay and use flex positioning. Each panel has `isolation: isolate`. Only the active panel has opacity 1 and pointer events enabled; inactive panels have opacity 0, `aria-hidden="true"` and `inert`.

Panel 1 aligns its content bottom-left. Its content wrapper is 640px wide, at most 100% wide, with 64px padding. Panel 2 aligns top-right, adds 32px top padding at the panel level, and uses a 560px content wrapper with 64px padding. Panel 3 aligns bottom-right and uses the same 560px wrapper and padding.

Keep the content wrappers relatively positioned with `isolation: isolate`. Do not center all headlines or put the content inside visible cards.

### Text contrast

Each panel has an absolute, non-interactive background pseudo-element covering it at z-index -1. Apply these backgrounds:

Panel 1: `radial-gradient(ellipse at bottom left, rgba(2,25,36,.92), rgba(2,25,36,.55) 28%, transparent 63%)`.

Panel 2: `radial-gradient(ellipse at top right, rgba(2,25,36,.86), rgba(2,25,36,.45) 26%, transparent 62%)`.

Panel 3: the same gradient as Panel 2, but originating at `bottom right`.

Every content wrapper also has a non-interactive pseudo-element at z-index -1, `inset: 0 -16px`, `filter: blur(16px)` and `background: radial-gradient(ellipse, rgba(2,25,36,.94) 22%, rgba(2,25,36,.8) 48%, transparent 76%)`. This provides feathered darkness behind the letters, not a visible rectangular card. Keep the overlay clipped to prevent horizontal overflow.

## 5. Exact copy

Use these exact words, explicit heading line breaks and emphasis. Keep all text as live HTML, not part of the video.

### Panel 1 â Reveal / Listening

Heading, line 1: **Hear the patterns**

Heading, line 2: **shaping your world.**

Italicize only **patterns** and color it mint.

Paragraph: **Explore resonance, rhythm, and texture through one clear sound map.**

Primary button: **Enter Studio**.

### Panel 2 â Explore / Patterns

Heading, line 1: **Trace the signal**

Heading, line 2: **beneath every sound.**

Italicize only **signal** and color it mint.

Paragraph: **Follow tonal movement from first impulse to the spaces it touches.**

Primary button: **Read the Pattern**.

### Panel 3 â Resolve / Signal

Heading, line 1: **Where listening**

Heading, line 2: **becomes insight.**

Italicize **insight.**, including its period, and color it mint.

Paragraph: **A visual language for comparing resonance, rhythm, and room response. Demo data only.**

Underlined text button: **View the Field**.

Use semantic headings with the display weight specified earlier; the bold formatting in this brief does not mean bold headings on the website.

## 6. Fixed navigation and buttons

The header is fixed at the top, full width, z-index 100, with 48px horizontal padding. Its background is `linear-gradient(to bottom, rgba(2,25,36,.82), rgba(2,25,36,.35) 65%, transparent)`. The inner navigation is centered, maximum width 1400px, height 84px, and uses flex alignment with `justify-content: space-between`.

Left: the uppercase text logo **SONOTYPE**, not an image. Use Manrope, 1.0625rem, weight 600, ivory, letter-spacing `.16em`, no underline.

Middle: **Listening**, **Patterns**, **Signal**, **Field**, separated by a 38px gap. Each link uses Manrope, `.6875rem`, weight 500, uppercase presentation, letter-spacing `.13em` and no underline. Default opacity is `.78`; hover and current-state color are mint at opacity 1. Highlight only one primary current link: Listening, Patterns or Signal. Field is an alias of the final chapter, not a second current link.

Right: a primary **Enter Studio** button, with 9px vertical and 16px horizontal padding. Do not add a login button or another navigation item.

All primary buttons use Manrope, `.6875rem`, weight 600, line-height `1.6`, letter-spacing `.105em`, uppercase presentation, square corners, mint fill, midnight text and a 1px mint border. Content buttons use `12px 20px` padding. Hover changes the background to transparent and text to mint. Transition colors, background, border and opacity over `.25s`.

The **View the Field** button has no fill or border, uses mint text and `12px 0` padding, and is underlined with 1px thickness and 7px underline offset. Hover changes text to ivory with `.8` opacity. Do not draw an outline box around it.

## 7. Autoplay and cinematic synchronization

Create a native video element with `autoplay`, `loop`, `muted`, `playsinline`, `preload="auto"`, the supplied poster, `aria-hidden="true"` and `tabindex="-1"`. Set `muted`, `defaultMuted`, `loop` and `playsInline` to true in JavaScript as well. Do not show native video controls. Use same-origin media, or configure CORS correctly if retaining public media URLs.

The story has three equal chapters:

| Time | Camera story | Active text |
| --- | --- | --- |
| 0â8 seconds | Start wide and push toward the layered sound structure. | Panel 1 |
| 8â16 seconds | Move intimately between membranes with changing perspective and parallax. | Panel 2 |
| 16â24 seconds | Pull back to reveal the coherent wider structure again. | Panel 3 |

Use the video's actual `currentTime`, not an independent timer, to select the chapter. Let `D` be the valid media duration, with a fallback of 24 before metadata is ready. Compute `progress = clamp(currentTime / D, 0, 1)` and `chapter = min(2, floor(progress * 3))`. Thus the intervals are `[0,8)`, `[8,16)` and `[16,24)` for this film.

Update on `loadedmetadata`, `timeupdate` and `seeked`. At the natural loop restart, return to Panel 1 and reset progress. Scrolling must never seek, pause or restart the film.

All navigation remains on this single stage:

| Control | Action |
| --- | --- |
| SONOTYPE logo or Listening | Seek to chapter 0, at 0 seconds. |
| Patterns or any Enter Studio button | Seek to chapter 1, at 8 seconds. |
| Signal or Read the Pattern | Seek to chapter 2, at 16 seconds. |
| Field or View the Field | Seek to chapter 2, at 16 seconds. |

Prevent normal anchor scrolling. A chapter seek is `D * chapterIndex / 3`. Activate the selected copy immediately and queue the seek if metadata is not ready. There is no fourth scene. Buttons do not open a dashboard or fabricate another product feature. Selecting a chapter while manually paused must remain paused; selecting while playing continues playback.

## 8. Story controls

Fix the playback-control group 40px from the right and 12px from the bottom, z-index 8. Use a flex row with center alignment and 14px gap between the chapter segments and the pause/play button. The control color is mint.

The three chapter buttons have an 8px gap. Each button is 40 Ã 40px, borderless and transparent, with a horizontal 2px track positioned 19px from its top. Tracks span the full width and use mint at `.2` opacity; the current track uses `.4`. Place a mint fill above each track and scale it horizontally from the left. For segment index `i`, its fill is `clamp(progress * 3 - i, 0, 1)`. Transition the scale over `.2s linear`.

Give the buttons the accessible names **Reveal chapter**, **Explore chapter** and **Resolve chapter**. Set `aria-current="step"` only on the active chapter. Clicking one seeks to its start.

The pause/play button is 40 Ã 40px with 8px padding, a 1px `rgba(192,236,217,.3)` border and `rgba(2,25,36,.65)` background. Hover uses a mint border and solid midnight background. The icon is 18 Ã 18px in a 24 Ã 24 viewbox. The pause icon consists of two 2px strokes following `M8 5v14M16 5v14`; the play icon is a filled triangle following `m8 5 11 7-11 7Z`.

Its accessible name and title switch between **Pause cinematic story** and **Play cinematic story**. Pause freezes the film and the text chapter together. Play resumes from the same position. Do not use a large central play button or a visible timeline timestamp.

## 9. Entrances and transitions

Use `cubic-bezier(0.23, 1, 0.32, 1)` for entrance motion. The logo enters over `.6s` after `.2s`. Each navigation link enters over `.5s`, with delays `.3s`, `.4s`, `.5s`, `.6s`. The navigation CTA enters over `.5s` after `.7s`. These entrances fade from opacity 0 while moving from `translateY(-12px)` to zero.

Panels transition opacity over `.4s ease`. Each time a panel becomes active, animate its heading, paragraph and CTA from opacity 0 and `translateY(20px)` to their resting states over `.6s`, with delays `.1s`, `.25s` and `.4s` respectively. Do not continuously animate the text.

## 10. Mobile and short-landscape layouts

At widths of 768px and below, change header padding to `0 24px` and inner height to 72px. The logo becomes `.9375rem` with `.14em` letter-spacing. Hide desktop navigation links and the navbar CTA; show a hamburger.

Set the video width to `150%`, margin-left to `-25%`, `object-fit: contain` and `object-position: 50% 50%`, retaining its full stage height and clipping. This presents the landscape film across the middle of the phone screen with midnight space for copy. Do not change mobile video to cover or stretch it vertically.

All content wrappers become full width with `32px 24px 84px` padding. Headings use `clamp(2.1rem, 9.5vw, 2.75rem)`, line-height `1.08`, and 16px bottom margin. Paragraphs use `.8125rem`, line-height `1.7`, maximum width 345px and 24px bottom margin. Add `text-shadow: 0 2px 16px #021924` to headings and paragraphs.

Panel 1 stays bottom-left. Panel 2 becomes top-left with a 72px panel-level top offset. Panel 3 becomes bottom-left. Panel 2's full-panel backing becomes `linear-gradient(to bottom, rgba(2,25,36,.8), transparent 55%)`; Panel 3's becomes `linear-gradient(to top, rgba(2,25,36,.85), transparent 60%)`. Retain the feathered content-wrapper backing. Move story controls to right 24px and bottom 16px.

For viewports at least 769px wide but no more than 620px high, use content padding `28px 48px 64px`, 2rem headings with 12px bottom margin, `.75rem` paragraphs with line-height `1.5` and 14px bottom margin, a 52px top offset for Panel 2, and button padding `9px 16px`.

### Mobile navigation menu

The hamburger is 32 Ã 24px with three full-width 1px ivory lines at top positions 2px, 11px and 20px. Its transparent touch area extends 10px vertically and 6px horizontally. In the open state, the outer lines move to 11px and rotate 45 and -45 degrees; the middle line fades and scales horizontally to zero. Transition over `.4s` with the primary easing.

The menu is a fixed full-screen dialog at z-index 90, below the header and above other content. Its background is `rgba(2,25,36,.98)` with 20px backdrop blur. Center its column layout with 48px between the links group and CTA. Menu links use Instrument Serif, 2.75rem, weight 400, line-height `1.15`, a 24px vertical gap and no underline. Use title case and the same labels and chapter actions as desktop.

Closed state is invisible, opacity 0 and `translateY(-8px)`; open state is visible, opacity 1 and zero translation, transitioning over `.5s`. Links and CTA enter from `translateY(20px)` and opacity 0 over `.5s`, with link delays `.1s`, `.15s`, `.2s`, `.25s` and CTA delay `.3s`.

## 11. State, accessibility and error handling

Use explicit state for manual pause, menu visibility, reduced-motion opt-in, media failure, a pending play request and a pending chapter seek. Avoid overlapping `play()` attempts and unhandled promise rejections.

Honor `prefers-reduced-motion`. On reduced-motion first load, show the opening still and first copy without autoplay or CSS animations/transitions. Manual chapter selection remains available. A deliberate Play press can opt into motion. Reset that opt-in when the preference changes. Ensure navigation text remains visible when its entrance animation is disabled.

Opening the menu pauses the video, locks body scrolling, makes background panels, logo and story controls inert, sets `aria-expanded` and dialog visibility correctly, and moves focus to the first menu link. Trap Tab and Shift+Tab within the menu controls and hamburger. Escape closes it, restores focus and restores the previous body overflow. Closing resumes only when allowed by manual pause and motion preferences. Closing after a menu selection also seeks to the chosen chapter. Resizing to desktop closes an open mobile menu.

Pause on hidden tabs and `pagehide`; resume on visibility return or `pageshow` only when permitted. Do not override a manual pause because of a click, key press, menu close or tab switch. If a copy change would make the focused panel inert, move focus to the playback control without scrolling. Do not put changing copy in an assertive live region.

Handle autoplay rejection without hiding the page. For a policy-based block, retain the poster and allow Play or an ordinary gesture to retry if the user has not manually paused. For a video/source failure, retain the poster, keep manual copy navigation functional, disable the playback button and label it **Cinematic video unavailable**. Detect failures that occurred before listeners were attached, including `NETWORK_NO_SOURCE` and `NotSupportedError`. Do not leave a permanent spinner or replace the whole interface with an error page.

## 12. Metadata

Use document language `en`, viewport `width=device-width, initial-scale=1`, and theme color `#021924`.

Title: **SONOTYPE â Hear the patterns shaping your world.**

Description: **Explore resonance, rhythm, and texture through SONOTYPE, a fictional acoustic-intelligence experience. Demo data only.**

Open Graph type: `website`. Open Graph title: **SONOTYPE**. Open Graph description: **Hear the patterns shaping your world. A fictional sound-pattern experience. Demo data only.** Use the supplied social image, width 1910 and height 1000, with alt text **SONOTYPE with flowing sea-glass contour ribbons on a midnight-blue field.**

Twitter card: `summary_large_image`. Twitter title: **SONOTYPE**. Twitter description: **Hear the patterns shaping your world. Demo data only.** Use the same social image. Use the provided SVG favicon. Use absolute image URLs for public social metadata. Do not retain Vite's default branding.

## 13. Validate and deliver

Finish the implementation rather than returning a mockup or only a plan. Test at 1440 Ã 900, 390 Ã 844 and 844 Ã 390. Check every chapter with fonts loaded and the selected video frame fully decoded. Confirm no unwanted scrolling, horizontal overflow, obscured CTA, unreadable copy or control collisions.

Verify the exact film loads and plays for 24 seconds; the copy follows the chapter boundaries; the loop returns to the first panel; pause freezes both; chapter selection respects pause; mobile menu and keyboard behavior work; reduced motion is honored; and blocking the video retains a usable poster-and-copy experience. Resolve console and production-build errors.

Deliver the working website preview. Do not claim pixel-identical rendering across different browsers or operating systems, and do not claim an exact visual recreation if the specified assets or fonts were replaced. No existing HTML, ZIP, project access or user-uploaded reference is required: implement this entire specification and retrieve its public resources yourself.

## Public resource references

[1]: https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/LDssTihFFejbJtjB.mp4 "SONOTYPE 24-second cinematic hero video"
[2]: https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/FkyXAAQuKYAhLNAn.webp "SONOTYPE matching opening-frame poster"
[3]: https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/YxTHSBgvuMSoKgLF.webp "SONOTYPE social preview"
[4]: https://files.manuscdn.com/user_upload_by_module/session_file/310519663228113460/RTxLnauqrkEeVPuU.svg "SONOTYPE SVG favicon"
[5]: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap "Instrument Serif and Manrope font stylesheet"
