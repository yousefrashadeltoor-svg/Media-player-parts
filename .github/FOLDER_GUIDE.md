# Folder guide

**Path:** `.github/`

## Purpose

GitHub repository metadata and automation configuration. The nested `workflows/` directory holds the CI, archive preparation, gallery build, and deployment pipeline definitions.

## Contents

- Child directories: **1** (`workflows/`).
- Direct file index: [FILE_INDEX.md](FILE_INDEX.md).
- Automation overview: [README.md](README.md).

## Child directories

- `workflows/`: GitHub Actions workflow definitions. Each workflow declares its triggers, permissions, jobs, and steps.

## File types

This directory primarily contains YAML automation files in the nested workflows directory.

## Safety and maintenance

Review the permissions and branch restrictions of a workflow before changing it. Deployment uses the protected `github-pages` environment and a default-branch workflow. The invalid archive is not handled by GitHub Actions and must remain excluded.
