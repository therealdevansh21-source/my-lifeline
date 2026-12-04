# A Fairytale for Pari — Interactive Vercel Site

A mobile-first static website made from your supplied photographs. It includes a CSS 3D-inspired castle with opening gates, touch-reactive hearts/bows/flowers on every chapter, a chronological photo journey, tappable promises, a fairytale prince-and-princess reveal that opens the real kissing photograph, and a final letter.

## Deploy to Vercel
1. Extract this ZIP.
2. Upload the folder contents to a GitHub repository (keep `index.html`, `styles.css`, `script.js`, `vercel.json`, and `assets/` together).
3. In Vercel, choose **Add New → Project**, import that repository, and use the default static deployment settings. No build command is required.
4. Deploy. All personal photos are local in `assets/`; no image hosting links are needed.

## Local preview
Open `index.html` in a modern browser, or run `python3 -m http.server 8000` from the project folder and visit `http://localhost:8000`.

## Interactions
- Tap the castle itself or the start link to enter the story.
- Use Next/Previous arrows or swipe through the memories in order; tap a photograph to enlarge it.
- Tap promise cards to turn them over.
- Tap the prince-and-princess illustration to reveal the real kissing photograph.
- Tap the wax seal to open the final letter.
- Tap floating hearts, bows and flowers on each chapter to make two more appear.

The castle, transitions, page turns, and floating decorations use CSS 3D transforms and browser animation. The prince-and-princess scene is a separate illustration. Your real photographs are displayed as supplied, without face reconstruction or AI alteration.
