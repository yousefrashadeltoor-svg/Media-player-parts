# Media Template Studio

Curated by Joseph M.R.

A local-first portfolio and catalog for the media, player, editor, document, photo and interface templates stored in this repository.

## Repository map

- Templates/Extracted/: independent extraction directory for each permitted original ZIP archive. Original ZIP files remain in their original locations.
- assets/: portfolio styles, scripts, developer portrait and generated preview screenshots.
- data/templates.json: generated catalog used by the gallery.
- downloads/: generated individual template packages, each with its identifying preview image.
- previews/: production builds of the complete music-player and memories-gallery projects.
- Backend/: backend and deployment notes. The gallery itself is static and requires no application server or secret.
- scripts/: reproducible catalog, packaging and screenshot tools.
- docs/: repository inventory, archive audit and template-use maps.

## Local preview

Serve the repository root with any static HTTP server, then open index.html. The gallery uses relative paths and can also be deployed as a GitHub Pages project site.

## Build

Run the catalog generator with Python 3.12. Run the capture script with Node.js and Playwright after starting a local server on port 4173. The GitHub Actions workflow performs these steps, builds the two complete projects, packages the catalog entries, and publishes the Pages artifact.

## Source preservation

Extracted sources are kept separate by original archive. The original ZIP files are retained. The explicitly prohibited invalid archive is excluded and is never opened by the extraction script.

## Licensing

The root LICENSE applies only to original portfolio code and original contributions by Joseph M.R. It does not replace or override licenses or notices belonging to third-party templates, dependencies, fonts, logos or images. See THIRD_PARTY_NOTICES.md and the source archive READMEs before redistributing any third-party material.
