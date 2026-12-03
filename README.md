# AEROID PROJECT — official website

Static site. Deployable assets live in `dist/`. No build or package installation required.

- Content: `dist/characters.js` and `dist/index.html`
- Design: `dist/style.css`
- Interaction: `dist/app.js`
- Only seven requested characters are included: AIRA, BIBI, CURIE, DIVA, ELYS, FXXKS-L, GLUTTONY.
- Character artwork comes from the user's official Library references. WebP conversion preserves source composition; front views are framed with CSS.
- Canon source: AEROID_PROJECT_統合ワーク.md (2026-09-15, user-corrected), official character-reference index (2026-10-04), and the user's later GLUTTONY reference instructions.
- Names use the corrected canonical spellings. Unknown Zone Mode details and unrecovered Master Memory quotations are omitted.
- YouTube and X destinations come from user-provided account URLs. `dist/tracks.js` contains 15 songs / 20 normal YouTube uploads, all at least 120 seconds, verified from the official channel on 2026-11-12. Shorts and instrumental background mixes are excluded. Observed public metadata is retained in `research/`.
- `dist/music.js` supplies click-to-load privacy-enhanced YouTube embeds, direct YouTube fallback links, character filters, title search, version selection, and profile-to-music navigation. The catalog is curated, not automatically synchronized.
- Responsive navigation, accessible character tabs, native dialog with focus restoration, native world disclosures, and reduced-motion support.
- Public metadata uses the site's assigned origin.

- Persistent AEROID RADIO dock: click-to-start YouTube IFrame API playback, pause/resume, next/previous track, volume, and next-track progression. The visible video remains mounted during section and character navigation. Closing destroys the player and stops audio. No sound starts on page load.
- Portraits use an isolated opaque compositing surface so decorative circles and guide lines do not blend through the artwork.

- Each character visual and REFERENCE SHEET button opens the full official sheet in an accessible native dialog with fit/zoom, previous/next character, original-image and download links. Existing canonical sheet files are reused without alteration.
- Character voice entry points play the character’s published full song in the existing dock. UI explicitly labels this as singing / FULL SONG; no synthesized dialogue or unverified voice identity is used.
