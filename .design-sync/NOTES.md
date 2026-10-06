# design-sync notes — @consus/react-ui

## Setup
- Build: `npm run build` (tsc --noEmit + vite build) -> `dist/index.js`; pass `--entry ./dist/index.js --node-modules ./node_modules`.
- Reference: `npx storybook build -c .storybook -o .design-sync/sb-reference`.
- Windows: `ln -sfn ../.ds-sync/node_modules .design-sync/node_modules` makes a COPY under Git Bash (no symlink perms) — fine, it's gitignored; recreate per clone (needed by the source-storybook fork's `import('esbuild')`).

## Fixes
- [GENERAL] `.storybook/preview` decorator fails to bundle (`Could not resolve "tailwindcss"` via `src/styles/index.css`). Harmless: the decorator only sets `data-theme` on <html> (default light) and styles ship via `cssEntry: dist/consus-ui.css`. No `cfg.provider` needed.
- [GENERAL] Breadcrumb/ButtonsPanel/AppSidebar/NewEntityCard rendered empty (`Cannot destructure property 'basename' of useContext(...)`): stories' own `MemoryRouter` came from a second react-router copy. Fix: `extraEntries: ["react-router-dom"]` so story imports resolve to the bundle's copy (and `MemoryRouter` etc. ship on `window.ConsusUI`).
- [GENERAL] Groups: storybook sections mix languages and the stock slugger drops accents ("Átomos" -> "tomos"). Forked `source-storybook.mjs` (`.design-sync/overrides/`) to map onto one ASCII Spanish group set — edit the maps at the top of the fork when adding sections.
- titleMap: DragAndDrop->DraggableCard, Skeletons->SkeletonText; ApiList and "Cuál uso" are docs pages (excluded); ErrorImage, SimpleTable aren't exported from the package index (excluded).
- Layout overrides from `[GRID_OVERFLOW]`: column for SkeletonText, DraggableCard, SearchField, Table, AppSidebar; single for Popover.
- Storybook canvas has the gray `bg-canvas` background, previews are white — framing only, grade the component.
- `[FONT_REMOTE]` Roboto comes from the Google Fonts @import scraped from `.storybook/preview-head.html` (runtime-served, OK).
- `If`: its only story (`commons-if--primary`) renders no root content in storybook either (sb-error) -> `overrides.If.skip`. Non-visual utility; ships with the floor card.
- SmartImage stories use `via.placeholder.com`, which is defunct -> `[ASSETS_BLOCKED]` is expected and NOT a sandbox issue; both panels show the image fallback. Fix upstream by switching the story to a live placeholder host.
- Known false alarms: `[RENDER_THIN]` on DatePicker (renders a full calendar) and InteractiveCheckIcon (only paints a small check, same in storybook).
- Grading tips: compare sheets rescale each side independently (small storybook crops vs 900x700 preview shots) -> confirm size differences on raw PNGs. Storybook's gray canvas hides gray elements (Stepper step 3, ProgressBar track) — framing.

## Re-sync risks
- `[STORY_CAP]` (6 stories/component): Typeahead (17 stories), Table (8), Badge (7), InfoCard (7) had tail stories never individually graded — raise `--max-stories` if those variants change.
- Overlay components (Modal, Drawer, BottomSheet, CommandPalette, WithTooltip) are verified only in their closed-trigger state — that's what their stories render. Open-state visuals are unverified.
- The source-storybook fork (`.design-sync/overrides/source-storybook.mjs`) is a copy of the converter's adapter at skill 2.1.290 — after a skill update, re-diff it against `.ds-sync/lib/source-storybook.mjs` and re-apply the Consus group-map block.
- New storybook sections must be added to the group maps in the fork, otherwise they fall back to an accent-stripped slug of the section name.
- `extraEntries: react-router-dom` puts the whole react-router API on `window.ConsusUI`; if the library stops depending on react-router, revisit.
- Roboto loads at runtime from Google Fonts (`[FONT_REMOTE]`); designs offline will fall back.
- The DS project previously held 14 hand-written preview pages (foundations/atoms/patterns/screens); this first sync deleted them. Originals came from Claude Design project "Librería de componentes atómica" (d5b74594…).
- Accepted `close`: AppSidebar (all stories) and AutoGrid/Default. The preview cell always pads 24px, while storybook honors `parameters.layout` (fullscreen = 0px, padded = 16px). AppSidebar's content shifts and a sliver of the drawer shows; AutoGrid wraps to 2 columns instead of 3 (852 vs 868px). This is harness framing — no per-component fix (an owned preview would shadow future fixes).
