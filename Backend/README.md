# Backend

The Media Template Studio gallery is a static GitHub Pages site. It does not require an API server, database, API key, OAuth client, or private environment variable.

The GitHub Actions workflow builds the gallery catalog, per-template downloadable ZIP packages, screenshot previews, and static previews for the complete music-player and memories-gallery projects.

No server secrets are needed for these functions. Do not add private credentials to this directory.

If a future optional service requires configuration, document its exact environment variable name and purpose in this folder and add only a placeholder to .env.example.
