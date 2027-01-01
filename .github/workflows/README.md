# GitHub Actions workflows

This folder contains the automation definitions for preparing the repository and building the Media Template Studio gallery.

## Current workflow files

- `pages.yml`: builds the gallery from `media-template-studio`, generates folder guides and file indexes, audits branding/image candidates, creates real previews and screenshots, packages templates, validates outputs, and uploads the static site artifact. It does not deploy directly.
- `repository-prep.yml`: the archive preparation/inventory workflow. It preserves archive separation and explicitly excludes the invalid file.

The actual Pages deployment workflow is stored on the default branch at `.github/workflows/pages-default-branch.yml`; that workflow deploys a successful artifact from the source branch through the protected `github-pages` environment.

See [FOLDER_GUIDE.md](FOLDER_GUIDE.md) and [FILE_INDEX.md](FILE_INDEX.md).
