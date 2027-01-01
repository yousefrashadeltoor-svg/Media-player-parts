# Folder guide

**Path:** `.github/workflows/`

## Purpose

GitHub Actions automation for repository preparation and Media Template Studio gallery builds.

## Workflow files

- `pages.yml`: generates folder documentation, runs the branding/image candidate audit, builds isolated React and complete-project previews, captures real screenshots, builds individual ZIP packages, validates outputs, builds the static gallery, and uploads the site artifact.
- `repository-prep.yml`: prepares archive inventory and extraction outputs while keeping source archives separate and excluding the invalid file.

## Deployment flow

The source workflow on `media-template-studio` only builds and uploads a verified site artifact. A separate workflow on the default branch downloads that artifact and deploys it to GitHub Pages using the `github-pages` environment. This avoids the protected-environment rule blocking a feature branch.

## Permissions and maintenance

The source workflow needs `contents: write` only because it commits generated folder guides and indexes. It does not request workflow-file write permission. Deployment permissions are handled by the separate default-branch workflow.
