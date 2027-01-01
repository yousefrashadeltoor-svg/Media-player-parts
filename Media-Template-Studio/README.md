# Media Template Studio

**Developer and curator:** Joseph M.R.

A standalone, responsive gallery for the independent interface templates collected in this repository.

## Features
- Search, categories, sorting, grid/list display.
- Live preview of the source template, isolated in a sandboxed frame where applicable.
- Independent per-template ZIP downloads.
- Multi-selection and one combined ZIP containing the selected independent packages.
- Every package includes its own template screenshot and README.
- Static GitHub Pages deployment through GitHub Actions.

## Layout
- public/catalog.json: generated catalog metadata.
- public/screenshots/: real screenshots captured from template previews.
- public/downloads/: independent downloadable template archives.
- src/: gallery interface and interactions.
- previews/: isolated preview applications.

## Important
Some repository items are source projects rather than standalone templates. They remain identified as source projects until a genuine isolated preview is generated. No unavailable preview is replaced with a fake screenshot.
