# A Fairytale for Pari

A self-contained, mobile-first romantic apology and memory website. Built with plain HTML, CSS and JavaScript; no build step is required.

## Preview locally

Open `index.html` in a browser, or run a simple static server from this folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to Vercel

1. Create a new Git repository and upload the contents of this folder (keep `index.html`, `styles.css`, `script.js`, and `assets/` together).
2. In Vercel, choose **Add New → Project** and import the repository.
3. Use **Other** as the framework preset. Leave build command and output directory empty/default; this is a static site.
4. Deploy. Vercel will serve `index.html` from the project root.

You can also use Vercel's CLI from this folder with `vercel`.

## Personalization

- Photos are stored in `assets/` as WebP files. Replace them only if you also keep the filenames referenced in `index.html`.
- The illustrated prince-and-princess scene is a separate storybook artwork; the real photos are kept as supplied and are not face-edited.
- Edit the words in `index.html` to personalize any line further.

## Notes

- The website is intentionally silent by default; there is no autoplay audio.
- The scroll reveal, progress indicator, lightbox, promise cards, envelope and star field run locally in the browser.
- Google Fonts are loaded from Google Fonts when online; system serif/sans-serif fallbacks are included.
