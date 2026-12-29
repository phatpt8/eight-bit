# Agentic Design field notes

## Task brief

- **Goal:** Let someone turn a local photo into a pixel-art wallpaper, tune its pixel scale and color depth, preview a subtle animated treatment, and export a still PNG or looping GIF.
- **Accepted interaction:** GIF export is a core feature. GIFs use 100 frames at 480 × 270; the selected speed sets a 5–20 second loop.
- **Privacy:** Process the selected image in the browser. Do not send it to a server.
- **Target profile:** Web, JavaScript, React, Gatsby, custom CSS, Three.js/WebGL rendering. The Agentic Design package is pinned to a public repository snapshot.
- **Scope:** First usable desktop/mobile page, still PNG export, GIF export, editable controls, and a bundled sample image.

## Applied Agentic Design guidance

Source reviewed: `phatpt8/agentic-design`, commit `e18f71e`. Initial development used a sibling working tree; the project now pins a public repository snapshot.

- `docs/agents/README.md`: identify the target, inspect availability, ask about consequential requirements, and report checks and gaps.
- `docs/target-profiles.md`: keep platform, language, framework, and styling choices separate. The Three.js/WebGL renderer is an added target capability.
- `docs/foundation/default-theme.md` and `docs/foundation/tokens.md`: use an explicit token snapshot, with a project-specific light palette.
- `docs/accessibility/practical-patterns.md`: native button and range controls, readable status feedback, focus visibility, and reduced-motion behavior.
- `docs/design-patterns/responsive-page-shell.md`: use a responsive single-column fallback and preserve meaningful source order.

The page uses `FoundationProvider` and the token snapshot in `src/foundation.tokens.json`. Its custom CSS supplies the visual system because the documented layout primitives are intentionally small and do not provide this editor's unequal sidebar/preview composition. The preview and export are WebGL; GIF frames are encoded in-browser with `gifenc`.

## Field gaps found while implementing

These are observed needs from this project, not claims that the broader design direction is wrong.

1. **Target profile needs capability fields.** The current guidance separates platform/framework/style well, but this project also needs renderer/runtime, GPU fallback behavior, input-image handling, encoding format, and resource limits. A `Three.js + WebGL` target needs explicit version and browser support evidence.
2. **No contracts for media tools.** The available component set does not include image upload/drop, crop/fit controls, a canvas/WebGL preview, animation settings, or export progress and cancellation. The page has to define their names, states, errors, focus behavior, and ownership locally.
3. **Design intent needs artifact acceptance criteria.** “Animated wallpaper” leaves duration, dimensions, frame rate, loop behavior, palette stability, max input size, and output quality open. The user resolved GIF priority; the first export defaults still need review against real photos and target wallpaper use.
4. **Verification needs domain-specific checks.** General web and accessibility guidance does not establish WebGL availability, image orientation, GIF decoder compatibility, encoding latency, output size, or reduced-motion behavior. These need a small media-specific evaluation matrix.
5. **Local package setup is not self-contained.** The docs describe local package consumption, and the package currently has no public npm distribution route; this project now consumes a pinned source tarball. Its package build also pulls a large development dependency tree even though this app only uses the foundation provider.
6. **Foundation token provenance could be clearer.** The provider accepts a compact token object, while this page needs a custom palette. The app records the snapshot but the Studio workflow does not yet produce a reviewable project artifact/manifest that identifies the source, overrides, and resulting contrast evidence together.

## Current evidence and open checks

- The project has a React/Gatsby target, an explicit foundation token snapshot, and implemented flows for image upload, WebGL preview, PNG export, and GIF export. The production build passes; actual browser export behavior remains to be checked.
- `npm run build` produces a Gatsby site with the `/eight-bit/` path prefix. Three.js bundle size and browser performance remain questions for the next iteration.
- Manual checks still needed: upload several photo shapes, compare preview and downloads, inspect GIF orientation/loop/playback in more than one decoder, test a large photo, exercise keyboard and reduced-motion settings, and verify 320 CSS px reflow and enlarged text.
- No WCAG conformance claim is made. Automated or build checks do not replace browser and assistive-technology review.

## Motion controls iteration

The effect picker and speed selector follow the Agentic Design native input and motion guidance: visible labels, native select semantics, a clear disabled state for still images, and a still default when reduced motion is requested. The animation phase is continuous when speed changes; GIF export uses one full cycle with frame delays derived from that same speed. The target still needs explicit media-specific contracts for loop timing and preview/export equivalence.

## World builder iteration

The world builder adds a responsive preview-and-settings workspace with native buttons, fieldsets, labeled selection, status feedback, reduced-motion behavior, and button alternatives to dragging. The preview uses a canvas renderer; pixel characters and landscapes are original project artwork. A media-editor pattern in Agentic Design could specify how to keep object selection, keyboard placement, animation settings, and export behavior consistent.
