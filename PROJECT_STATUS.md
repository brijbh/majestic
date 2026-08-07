---
app: majestic
status: published
updated: 2026-07-28
repo: https://github.com/brijbh/majestic.git
deployed: https://majestic-map.vercel.app
---

## Summary
Git Transit (internal codename Majestic) turns public GitHub repository activity into an animated PixiJS transit map for large ambient displays — branches become lines, pull requests become trains, commits become movement pulses, and releases become terminal arrivals.

## Recent progress
- Shipped live branch-topology visualization derived from PR head/base data, plus readability fixes for topology labels
- Added optional read-only GitHub token support for higher API rate limits
- Fixed social preview metadata (Open Graph image/logo, absolute production URLs) and branded assets
- Stabilized the PixiJS renderer and minimap placement; contained logo/map chrome
- V1 scope complete: repository entry screen, bundled demo mode, Metro/Retro themes, pause/speed/fullscreen/reduced-motion controls

## Next up
Per the README roadmap:
- Conditional GitHub request caching
- Richer PR review/check normalization within a conservative request budget
- Map replay scheduling; viewport visual QA snapshots

## Blockers
None currently.
