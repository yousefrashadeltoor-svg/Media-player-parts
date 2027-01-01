# Media Template Studio

**Developer and curator:** Joseph M.R.

The active gallery for the repository's interface collections. It organizes standalone HTML interfaces, React/TSX components, and complete application projects into a searchable catalog.

## Gallery functions

- Responsive Arabic RTL interface for desktop, tablet and mobile.
- Search, category filters, sorting and grid/list modes.
- Live isolated previews for each catalog item.
- Real Playwright screenshot for each item, captured from its live preview route.
- Individual ZIP download with source files and its matching preview image.
- Multi-selection and a combined archive containing the selected independent packages.
- Source links and repository documentation access.
- A readable preview fallback if a live frame cannot be loaded; the build itself fails if any preview is not verified.

## Generated structure

- public/catalog.json — catalog metadata and preview/download routes.
- public/screenshots/ — actual rendered PNG screenshots.
- public/downloads/ — individual source packages.
- public/previews/react/ — IIFE bundle and inline HTML for sandbox-compatible React previews.
- public/previews/projects/ — static builds of the six complete source projects.
- public/Templates/Extracted/ — copied HTML source collections needed by the hosted gallery.
- src/ — gallery interface and interactions.
- preview-app/ — build source for the React component preview bundle.

## Preview types

1. HTML pages are loaded from their extracted source collection.
2. React components are compiled into an IIFE bundle and embedded in an isolated preview document. The iframe remains sandboxed and does not receive same-origin access.
3. Complete Next.js and Vite projects are built as static exports under public/previews/projects/.

## Build

Use Node.js 22+, Python 3.12+, and Playwright Chromium.

1. npm install
2. npx playwright install chromium
3. python scripts/generate_repository_docs.py
4. python scripts/build_studio_catalog.py --catalog-only
5. node scripts/build_project_previews.mjs
6. node Media-Template-Studio/capture-screenshots.mjs
7. python scripts/build_studio_catalog.py --packages-only
8. python scripts/check_gallery_integrity.py
9. npm install inside this directory, then npm run build

The GitHub Actions workflow runs this pipeline and uploads the verified static website. A separate workflow on the default branch deploys that artifact to GitHub Pages.

## Source and redistribution

Source files remain in their archive/project groups. The root LICENSE does not override third-party licenses or image rights. Review THIRD_PARTY_NOTICES.md and docs/ASSET_RIGHTS_AND_BRANDING.md before reuse.
