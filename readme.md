# Service Lading Block Section

Native Gutenberg dynamic block for landing/service pages.

## What it does
- Inserts a preconfigured section layout via `InnerBlocks` template:
  - `.section-head`: title + subtitle
  - `.section-body`: 3 “card” columns (image + title + text)
- Editors can edit/reorder content using core blocks.
- Frontend output is rendered via PHP (`render.php`).

## Editor options
- **Layout → Show 3rd column**: toggles class `has-columns-2/has-columns-3`
  - The 3rd column stays in markup; CSS hides it when set to 2.
- **Styles**:
  - Background color (theme palette)
  - Padding (Dimensions → Padding)
  - Block style: Default / Boxed

## Dev
```bash
npm install
npm run build
```

Template is in `src/service-lading-block-section/template.js`.
