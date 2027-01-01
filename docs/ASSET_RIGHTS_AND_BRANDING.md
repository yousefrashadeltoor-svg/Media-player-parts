# Branding, personal imagery, and asset rights

The source collections may contain brand names, platform references, sample accounts, creator names, portraits, avatars and third-party images. These require deliberate review before presenting a template as neutral or redistributable.

## Review rules

- Remove visible company, platform and product branding when it is not essential to the generic function of the template.
- Preserve layout, controls, accessibility and intended interactions while changing visible labels to neutral names.
- Do not blindly replace brand terms used by imports, APIs, package names or functional identifiers.
- Visually inspect portrait and avatar images. A filename hint alone does not prove that an image depicts a person.
- Replace images only with original work or assets whose redistribution terms are documented and compatible with the intended use.
- Preserve source credits, third-party license files, font notices and attribution requirements.
- Do not claim all branding or people have been removed until all visible screens and relevant images have been reviewed.

## Current audit scope

scripts/scan_branding_and_images.py produces candidate text matches and image filenames that suggest a portrait/avatar. It is a screening aid, not a complete visual-recognition or licensing system. It cannot decide whether a word appears visibly in a rendered interface or whether a third-party image may be redistributed.

The earlier cleanup of visible labels was partial. The next build generates an audit report for the remaining review. The repository does not claim full branding or portrait neutralization until every candidate and screenshot has been inspected and replacements documented.

The root LICENSE applies only to original contributions and does not supersede third-party rights. Review THIRD_PARTY_NOTICES.md before redistribution.
