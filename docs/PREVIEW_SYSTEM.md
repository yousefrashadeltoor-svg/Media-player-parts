# Preview system

The gallery supports three preview types:

1. HTML template: the original HTML page is served from its dedicated extraction group.
2. React/TSX component: React source is compiled into one IIFE bundle and embedded in an HTML document. This avoids module-loading restrictions inside the gallery's opaque-origin sandbox iframe.
3. Complete project: each Next.js or Vite project is built as a static site under public/previews/projects/<project-slug>/.

## Release requirements

Every catalog entry must have a non-empty preview route, an HTTP-successful response, a visible rendered page, no browser runtime exception detected by Playwright, no missing local resources or broken local images, a real PNG screenshot, and an individual ZIP containing README.md and its screenshot.

If a preview fails, the build fails. A generic title card is not used as a substitute for a live preview.

## Troubleshooting

Check SCREENSHOT_REPORT.json from the latest workflow artifact. For React entries inspect public/previews/react/index.html. For a complete project inspect public/previews/projects/<slug>/. For an HTML template verify its route against Templates/Extracted/.
