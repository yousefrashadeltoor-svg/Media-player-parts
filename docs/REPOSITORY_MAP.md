# Repository map

## Collections

| Path | Role |
|---|---|
| source-archives/templates/ | Original templates-30.zip and templates-31.zip. |
| source-archives/video-player-designs/ | Original CineFrame and Frame archives plus supplied standalone player designs. |
| source-archives/music-player-options/ | Original additional music-player archive. |
| source-archives/memories-gallery/ | Original memories-gallery archive. |
| source-archives/excluded/ | Invalid file explicitly quarantined and not opened. |
| Templates/Extracted/ | Six independent extraction folders. |
| projects/ | Complete projects under stable English names. |
| Media-Template-Studio/ | Active gallery, catalog, previews, screenshots and download packages. |
| scripts/ | Build, audit, documentation, preview and integrity tooling. |
| docs/ | Repository-wide guides and policies. |
| experiments/early-portfolio/ | Earlier portfolio prototype, retained apart from the active gallery. |

## Complete projects

- projects/folders-ui/
- projects/infinite-scrolling-images/
- projects/chat-workspace-landing/
- projects/music-player/
- Templates/Extracted/archive-05-develop-music-player-templates/
- Templates/Extracted/archive-06-code/

The last two remain inside their extraction roots to preserve their link to the original ZIP archives.

## Stable organization rules

1. Original ZIP files remain unchanged; extraction output is stored separately.
2. Each valid archive has one independent extraction folder.
3. Project-internal source files keep their names and relative paths unless a code-aware migration is necessary.
4. Screenshots, catalog data and download packages stay under Media-Template-Studio/public/.
5. Every directory has its own FOLDER_GUIDE.md and FILE_INDEX.md.
6. The explicitly invalid file is quarantined and is never parsed, opened or extracted.
