# A Fairytale for Pari — Interactive Vercel Site

This is a static, mobile-first romantic story website.

## Deploy
1. Extract this folder.
2. Upload/commit `index.html`, `styles.css`, `script.js`, `vercel.json`, and the complete `assets/` folder to the root of the connected GitHub repository.
3. Let Vercel redeploy the project. No build command is required.

## Latest mobile letter fix
The final envelope opens into a full-height letter that remains in the normal page flow. The letter no longer has a fixed height or an internal scroll area, so on phones the visitor can use the ordinary page scroll to read the entire letter and continue down to the final photograph.

## Notes
- Uses local image assets; no external image hosting is required.
- Google Fonts are optional enhancements; fallback serif/sans fonts are included.
- The letter expansion, memory controls, promise cards, decorations, and reveal interactions are handled in `script.js` and `styles.css`.
