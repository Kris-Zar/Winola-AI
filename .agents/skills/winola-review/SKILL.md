---
name: winola-review
description: Use before handing off any Winola UI change to check screenshots, consistency, accessibility and static scope.
---
Run the existing build and lint scripts if present. Serve locally. Use /browser or existing screenshot tooling. Open each direct URL from winola-brief/PROMPT.md at 1440x900 and 390x844. Check the shell and densest screens at 1024x768 and 768x1024 too. Wait for fonts and images. Capture full-page screenshots outside production assets.
Compare the desktop dashboard against the upper Creative panel at 1536px wide. Check its left rail, title baseline, hero crop, metrics and project alignment. Do not force the panel's short height. Check every page for document overflow, clipped labels, broken images, font fallback, weak contrast, duplicate headings, inconsistent fixture values and accidental interactions. Verify no API calls or third-party requests at runtime. Fix issues, repeat affected checks and report actual results with paths. Mark blocked checks unverified.
