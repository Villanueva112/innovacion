# Orrivale

- Slug: `orrivale`
- Categoría: Technology
- URL: https://sitereel.ai/template/orrivale
- Resumen: A tidal-intelligence product for shoreline planners, with a moonlit 3D tide basin, cinematic ocean loops and scroll-led signal chapters.

---

# Orrivale â Build Instructions

## Build prompt

Create one standalone `index.html` for Orrivale. Orrivale is a fictional tidal-intelligence product for shoreline planning teams. Place all HTML, CSS, and JavaScript in that file. Do not use a framework or build command.

Set the document language to English. Use UTF-8 and a responsive viewport. Set the title to `Orrivale â Tidal Intelligence`.

Load Google Font Manrope at 300, 400, 500, and 600. Add preconnect hints for `fonts.googleapis.com` and `fonts.gstatic.com`, with `crossorigin` on the latter.

Use an import map that pins Three.js at `0.160.0`. Resolve the core module as `three` and resolve official example modules under `three/addons/`. Load `THREE`, `GLTFLoader`, and `RoomEnvironment` from those aliases.

Use only these local assets. Do not load any remote media.

- `assets/hero-plate.jpg`: 2560Ã1440 static background.
- `assets/poster.jpg`: fallback still with matching framing.
- `assets/hero-loop.mp4`: H.264 loop.
- `assets/hero-loop.webm`: VP9 loop alternative.
- `assets/model.glb`: compressed Orrivale terrain-raft model.

Preload all five assets. Add dimensions or an aspect-ratio rule before media resolves. The page must not shift when an asset arrives.

Define these design tokens:

- `--ink: #0B1636` is primary text.
- `--ink-soft: rgba(11,22,54,0.72)` is secondary text.
- `--signal: #748BFF` is the action and halo colour.
- `--signal-deep: #5269E8` is the action hover colour.
- `--tide: #EAF0FF` is the page ground.
- `--glass: rgba(234,240,255,0.28)` is translucent fill.
- `--edge: rgba(255,255,255,0.55)` is the translucent edge.
- `--water: #A9C8FF` is refractive water.
- `--navy-shadow: #15244E` is shadow colour.

Apply `box-sizing: border-box`, then reset margins and padding. Enable smooth scrolling. Use Manrope, `system-ui`, then `sans-serif` for the body. Set body colour to `var(--ink)`, body background to `var(--tide)`, and hide horizontal overflow. Use WebKit font smoothing.

Set `font-feature-settings: "kern" 1, "liga" 1, "tnum" 1`. Use `text-wrap: balance` for the display where supported. Maintain optical alignment. Render imagery sharply at DPR 2.

Create `.stage` as a fixed, viewport-filling, noninteractive layer at stack level zero. Put its children in this order: `#poster`, `<video id="bg">`, the WebGL canvas, then `.tint`. Give poster and video absolute full coverage with `object-fit: cover`. Center the poster background and cover its space. Clip stage overflow.

Set `#poster` to `url("assets/poster.jpg")`. Use MP4 as the first video source and WebM as the second. Assign `assets/poster.jpg` to `video.poster`. Use `autoplay`, `muted`, `loop`, `playsinline`, and `preload="auto"`.

Use a radial tint measuring 120% by 80%, centered at 50% / 45%. Let its transparent core stop at 40%, then fade to `rgba(116,139,255,.35)` at its outer edge. Add static low-contrast SVG noise through `body::after`. Set opacity to `.035` and `pointer-events: none`. Do not animate grain.

Create a fixed `nav` at z-index 20. Pin it to the top and horizontal edges. Use a three-column grid: `1fr auto 1fr`. Center its contents vertically. Use `padding: 14px 30px`.

Make `.links` a flex row with a 30px gap. Align and justify right links at the end. Every plain nav anchor has no underline, `font-size: 16px`, `font-weight: 400`, and `var(--ink)` colour. Transition only opacity over `.25s`. On hover, opacity becomes `.6`.

Use three left navigation strings, in this order: `Tides`, `Signals`, `Archive`. Place a custom inline SVG tide mark in the center. Set its width and height to 42px. Draw a two-stroke tidal crescent. Give its containing link the `aria-label` `Orrivale home`. Do not show a wordmark.

Use two right-side strings, in this order: `Journal` and `Request access`. Assign `.btn` only to `Request access`. Set `.btn` to inline flex, center content, make it 50px tall, and apply 37px horizontal padding. Use a 999px radius. Fill it with `var(--signal)` and use white text at 16px. Add `0 8px 24px rgba(116,139,255,.28)` and a white `.35` inset top line. Transition background, transform, and opacity over `.25s`. On hover, apply `var(--signal-deep)`, `translateY(-1px)`, and full opacity.

Place `main` above the stage at z-index 10. Create exactly two regions: `#hero` and `#tracking`. Set each region to `height: 150vh`. The scroll track therefore totals 300vh.

Place `h1#headline.headline` inside `#hero`. Position it at `top: 17vh`, with horizontal edges zero and center alignment. Use `font-weight: 400`. Set `font-size: clamp(34px, 3.6vw, 48px)`. Then apply `line-height: 1.12` and `letter-spacing: -.035em`. Restrict `will-change` to transform and opacity. Render this exact two-line display with one `<br>`:

`The next shape of the shoreline`  
`made legible by Orrivale`

Create fixed `#s2head.s2-head` at z-index 15. Set it 92px below the top and horizontally center it. Start it at zero opacity, `translateY(12px)`, and disabled pointer events. Use 11px and `.02em` spacing for its small line in `var(--ink-soft)`. Use 19px, 500 weight, and `-.02em` tracking for its heading. Give that heading 2px upper margin and 8px lower margin. Use 11px `var(--ink-soft)` text with 8px bottom margin for the paragraph.

Use these exact late-cluster strings:

- Small line: `Live readings from`
- Heading: `Orrivale Tidal Fieldwork`
- Paragraph: `Plan with the moving edge`

Center three small icons beneath the paragraph. Use a 7px gap. Give each icon an 18px square, 5px radius, `rgba(11,22,54,.72)` fill, white 9px 600-weight text, and grid centering. Render these three labels in order: `â`, `â`, `â`.

Enable pointer interactions only when `.s2-head` carries class `on`. Do not modify its geometry.

Create fixed `#pill.pill` above the stage at z-index 15. Center it with `left: 50%` and `translateX(-50%)`. Set `bottom: 80px` and `width: min(494px, calc(100vw - 32px))`. Give the capsule a 100px height and a 999px radius. Use `var(--glass)` fill and a 1px `var(--edge)` border. Use `backdrop-filter: blur(14px) saturate(1.2)` and its WebKit form. Add `0 10px 40px rgba(21,36,78,.12)` plus a white `.6` inset highlight. Overlay both paragraphs in one centered grid area.

Set every capsule paragraph to 19px, `line-height: 1.42`, `letter-spacing: -.015em`, `#111B38` colour, and 40px horizontal padding. Restrict `will-change` to opacity and filter. Begin the second paragraph at opacity zero. Render these exact strings:

- First capsule: `Giving shore teams a shared view of water, risk, and change.`
- Second capsule: `Live tide signals and interventions, held in one moving map.`

Add hairline alpha borders only where specified. Use consistent radii across all rounded elements. Layer soft shadows without animating shadow blur.

Initialize `WebGLRenderer` with antialiasing and alpha enabled. Cap pixel ratio with `Math.min(devicePixelRatio, 2)`. Size it to the window. Set sRGB output colour space. Use ACES filmic tone mapping with exposure `1.05`. Insert the canvas inside `.stage` immediately before `.tint`. Leave the scene background transparent.

Generate a PMREM texture from `new RoomEnvironment()` using `.04` blur, then apply it to scene environment. Use a perspective camera with FOV 30, near `.1`, and far `200`.

Use this lighting rig:

- Hemisphere: sky `0xEAF0FF`, ground `0x748BFF`, intensity `1.3`.
- Directional key named `moon`: `0xDDE7FF`, `2.4`, at `(-4, 8, 6)`.
- Directional rim: `0x748BFF`, `1.2`, at `(6, 2, -6)`.

Create this hierarchy: `scene â raftPivot â raftBob â holder â GLB scene`. The terrain raft points down local positive X. Put the model inside `holder`.

Load `assets/model.glb` through `GLTFLoader`. Rotate the imported model around Y by `Math.PI`. Compute a `Box3` around its holder. Subtract the calculated center. Define `scale = 4.6 / Math.max(size.x, size.z)`. Scale holder uniformly. This keeps the shore axis at 4.6 units.

For every mesh material, set `envMapIntensity` to `1.1`. Limit its roughness to `.45`. The model must show ivory ceramic strata, a translucent cobalt basin, two pale water outlets, and fine inset contour grooves.

After scaling, calculate two outlet anchors. Define `L = size.x * scale`, `H = size.y * scale`, and `W = size.z * scale`. Use `(-L*.2, H*.04, W*.1)` and `(-L*.2, H*.04, -W*.1)`. Build field filaments at those anchors. Add holder to `raftBob`.

Create one field-filament pair for each outlet. Use a transparent, double-sided shader material with disabled depth writes. Its uniforms are `uTime` and `uOpacity`, initially `0` and `.75`. Pass plane UV coordinates to the fragment stage.

Derive `along` from UV x. Derive `across` from twice the absolute distance of UV y from the middle. Interpolate width from `.25` to `1` by `along`. Square the inverse smoothstep core. Multiply it by `pow(1-along, 1.4)` and a smoothstep that begins at `.05`. Apply `.9 + .1 * sin(along*40 - uTime*18)`. Blend colour from `(1,.93,.84)` to white by `along`. Multiply RGB by `1.25`. Clamp alpha from the core, fade, flicker, `uOpacity`, and a `1.6` gain.

Use `PlaneGeometry(9, .55)`. Move it -4.5 units on X, so it trails negative X. Reverse U coordinates so zero meets the outlet. Cross each ribbon with a clone rotated on X by `Math.PI / 2`. Place its group at the anchor plus `(-.42, 0, 0)`.

Add a separate hero halo at y `-.85`. Use a transparent shader plane with depth writes disabled and normal blending. Begin its uniforms as opacity `1`, fill `.35`, and colour `0x748BFF`. Use `PlaneGeometry(3.6, 3.6)` rotated around X by `-Math.PI / 2`.

Calculate radial distance by measuring centered UV length and multiplying by two. Create a narrow rim at `.9` with a `.06` smoothstep. Create a broad halo around that rim with `.35` width, multiplied by `.55`. Create a center fill from `.2` through `1`, multiplied by `uFill`. Mix signal indigo toward `(1,.97,.92)` using rim strength multiplied by `.55`. Fade total alpha from `.93` to `1` at the outer edge.

Create `surveyField` at y `-.85`, separate from the raft. Add four thin white flat ring meshes. Use radius and width pairs `(2.6,.035)`, `(4.3,.03)`, `(6.4,.025)`, and `(9,.02)`. Use 160 segments, transparent basic materials, disabled depth writes, and initial zero opacity. Their maximum opacities are `.85`, `.7`, `.55`, and `.4`.

Add a scan wave that clones the halo material with cloned uniforms. Change its colour to white and fill to `.55`. Use a one-unit square plane with the same flat rotation.

Add 16 tiny tidal-marker planes. Each has `.32` width and height, rests flat, uses an sRGB canvas texture, starts transparent, and disables depth writes. Tint every fourth marker by zero-based index with `0x748BFF`. Tint the other markers white.

Draw a custom 128px tide-gauge glyph on each marker canvas. Use a narrow central mast, two stepped wave arcs, and a pointed current arrow. Center it at `(64,64)`. Ensure it remains legible at `.32` world units.

Use a Mulberry32-equivalent seeded random function with seed `7`. For each marker, sample in this order: `ring = 1 + floor(random()*3)`; then `radius = [2.6,4.3,6.4,9][ring] + (random()-.5)*.5`; then `angle = random()*2*Math.PI`; then speed `(0.02 + random()*.05)` multiplied by `1` or `-1`; then `delay = random()*.25`.

Run all rendering in one `requestAnimationFrame` loop. Never allocate geometries, materials, vectors, or arrays inside that loop. Stop rendering when the document becomes hidden. Use an intersection observer to also pause when `main` leaves view. Resume without a camera jump.

On passive scroll and resize, calculate `target` as `clamp01(scrollY / (document.documentElement.scrollHeight - innerHeight))`. During resize, update camera aspect, camera projection, renderer dimensions, and current scroll target.

Cap frame delta at `.05`. Smooth progress with `progress += (target-progress) * (1-Math.pow(.0015, dt))`. Smooth normalized pointer coordinates with `mouseSmooth += (mouseTarget-mouseSmooth) * (1-Math.pow(.02, dt))`. Convert pointer movement to the `-1..1` interval.

Define cubic in-out `ease(x)`. Return `4*x*x*x` below `.5`. Otherwise return `1-Math.pow(-2*x+2,3)/2`. Define `clamp01`, normalized range, and linear interpolation helpers.

Use camera state A at `(0.3, 1.05, 11.2)` and target `(0, .25, 0)`. Use camera state B at `(0, 12.8, 9.6)` and target `(0, -.9, -.2)`. Set `k = ease(range(progress, .08, .92))`. Interpolate camera position and target using `k`.

When aspect is below one, multiply camera position by `1 + (1-aspect)*1.1`. Add `mouseSmooth.x*.35` to camera X. Add `-mouseSmooth.y*.2` to camera Y. Aim the camera at the interpolated target.

Rotate `raftPivot` from `(x:.12, y:3.42, z:.06)` to `(x:-.04, y:2.42, z:0)` using `k`. Set `raftBob.position.y` to `sin(time*.9)*.06`. Set its X rotation to `sin(time*.7)*.025`. Set its Z rotation to `sin(time*.55+1)*.015`. Update each filament `uTime` from elapsed time.

Set `r1 = range(progress, 0, .3)`. Scale the halo as `1 + ease(r1)*2.6`. Set its opacity to `(1-ease(r1)) * (.9 + sin(time*2.2)*.1)`. Set its y coordinate to `-.85 + raftBob.position.y*.4`.

Set `r2 = ease(range(progress, .5, .95))`. Scale `surveyField` from `.35` to `1` using `r2`. For each ring index `i`, calculate opacity as `ease(range(progress, .5+i*.07, .75+i*.07)) * maxOpacity[i]`.

Set scan cycle to `(time*.35) % 1`. Scale its wave from `2.2` to `11` during that cycle. Set scan opacity to `range(progress, .55, .75) * (1-cycle) * .75`.

For every marker, set visibility to `ease(range(progress, .62+delay, .82+delay))`. Set angle to stored angle plus `time*speed`. Position each marker at `(cos(angle)*radius, .01, sin(angle)*radius)`. Set Z rotation to `-angle + (speed > 0 ? 0 : Math.PI)`. Set opacity to visibility times `.9`.

Fade the hero display using `1 - range(progress, 0, .22)`. Let its native document position move upward. Fade capsule A over `.3â.42` and raise blur from zero to 6px. Fade capsule B over `.48â.6` and lower blur from 6px to zero.

Set `sIn = ease(range(progress, .72, .9))`. Apply it to late-header opacity. Apply `translateY((1-sIn)*12px)`. Add `on` only if `sIn > .5`.

Animate transform, opacity, and filter whenever possible. Limit `will-change` to the display, capsule paragraphs, and late header. Do not animate box-shadow. Sustain 60 fps on an integrated laptop GPU.

At widths up to 760px, use `padding: 12px 16px` for navigation. Keep only `Tides` among left links. Hide `Signals`, `Archive`, and `Journal`. Retain the centered mark and `Request access` action. Set that action to 42px tall, 22px horizontal padding, and 14px type. Set the capsule height to 84px and its bottom to 40px. Use 15px capsule copy with 24px padding. Move the display to `top: 15vh` and add 16px side padding. Keep the portrait camera formula unchanged.

For `prefers-reduced-motion: reduce`, disable smooth scrolling and nonessential transitions. Stop pointer offsets, bobbing, filament flicker, scan cycling, marker drift, and halo pulsing. Pause the video on its poster. Render camera A as a stable three-quarter view. Show capsule A in the first region and capsule B in the second without blur blending. Show the survey field in its readable settled state during the second region.

Acceptance checklist:

- At 1440Ã900, the stage fills the viewport without edge leaks or horizontal overflow.
- The navigation reads `Tides`, `Signals`, `Archive`, centered tide mark, `Journal`, and `Request access`.
- The hero contains only the specified centered two-line Orrivale display above the terrain raft.
- The raft presents ivory strata, a cobalt basin, two pale field filaments, and an indigo halo.
- Scrolling must follow this order: display exits, halo dissolves, camera rises, capsule swaps, rings arrive, then late information appears.
- The field view has four rings, one repeating wave, and sixteen slow markers.
- Pointer parallax stays restrained. CTA hover lifts one pixel. Plain links only fade.
- At 390Ã844, only `Tides`, the centered mark, and the compact action remain. Capsule and raft fit without horizontal spill.
- MP4, WebM, poster, and GLB fallbacks work using local paths. A failed video leaves the poster visible.
- Confirm 60 fps on an integrated laptop GPU. Preserve the DPR cap of two.

## Asset instructions

- **Hero plate (`assets/hero-plate.jpg`):** Text-free 16:9 cinematic background plate, 2560Ã1440, for a fictional coastal-intelligence platform. A hovering glazed ceramic terrain raft sits near centre frame, oriented diagonally from lower right toward upper left. It has an ivory stratified shoreline body, a transparent cobalt water basin, two slim pale outflow channels, precise etched contour grooves, and tiny non-branded datum beads. Place a low indigo elliptical glow beneath it. Use a 50mm virtual lens, high three-quarter camera, soft moon key from upper left, cool rim from right, faint atmospheric water haze, and a deep midnight-to-tidal-frost grade. Preserve blank space in the upper third for navigation, centered space at upper-middle for a two-line headline, and quiet space at bottom centre for a glass capsule. Use glazed ceramic, smoked glass, wet mineral, and light bloom. Include no words, letters, numerals, user interface, logos, people, buildings, or recognizable locations.
- **Hero loop (`assets/hero-loop.mp4`, `assets/hero-loop.webm`, `assets/poster.jpg`):** Animate the hero plate as a seamless 9-second 16:9 loop at 24 fps. Use a 50mm three-quarter camera. Move the camera upward by 1.5 percent and slightly left during frames 0â108, then reverse that exact trajectory by frame 216. Let the raft rise 1 percent, bank 0.8 degrees, and return exactly to its first pose. Send a faint ripple across the cobalt basin. Let the two outflow filaments breathe with barely visible intensity changes. Keep terrain, haze, glow, empty text-safe zones, and lighting fixed in composition. Match first and last frame precisely, including particles and exposure. Export H.264 MP4 and VP9 WebM, plus a 2560Ã1440 JPG poster. Add no text, interface, logo, people, animals, or real landmarks.
- **3D model (`assets/model.glb`):** Generate a low-profile coastal terrain raft. The object has a rounded rectangular ivory ceramic geology base, three thin stepped sediment shelves, an inset transparent cobalt tidal basin, two rearward pale-water outflow slots, shallow engraved contour channels, and six tiny neutral datum beads. Use a positive-X long axis and Y-up coordinates. Keep the silhouette long, smooth, and readable from a high angle. Use 18,000 triangles or fewer. Use PBR materials: ceramic roughness .32 and clearcoat .28; smoked glass transmission .55 and roughness .16; water transmission .72, IOR 1.333, and subtle normal ripples; beads roughness .38. Export with Draco or Meshopt compression below 5 MB. If GLB loading fails, procedurally assemble rounded boxes, two flattened cylinders, and a translucent basin in Three.js with matching proportions.
