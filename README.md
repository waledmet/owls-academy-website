# OWLS Academy

The official website for OWLS Academy, an independent initiative providing free Arabic education in programming, software engineering, AI, and practical projects. The site uses HTML, CSS, and vanilla JavaScript.

## Local preview

Run `python -m http.server 8000` from the repository root and open
`http://localhost:8000/`. Any static file server also works. There is no build step.

## Maintenance

- `index.html` contains the page structure, Arabic fallback copy, and official Facebook and Messenger links. Update repeated links together.
- `assets/js/translations.js` holds Arabic and English strings keyed by each element's `data-text` attribute. Keep the Arabic fallback in `index.html` in sync.
- `assets/js/courses.js` documents the course fields. Add bilingual details, an ISO publication date, and confirmed public links. The catalog displays only entries with status `published`. Published course repositories also appear in the footer.
- `assets/js/main.js` handles navigation, language, theme controls, and catalog rendering. `preferences.js` applies the saved theme before rendering.
- `assets/css/style.css` defines the layouts and themes. `assets/images/` contains the approved master logo, social cover, and a favicon resized from the logo.
- Add the founder's existing YouTube channel link once its exact public URL is confirmed. Add projects in `index.html` when there are genuine public materials to share.

## GitHub Pages

After owner authorization, select **Deploy from a branch** in repository **Settings → Pages**, with `main` and `/ (root)`. The expected address is
`https://waledmet.github.io/owls-academy-website/`. Verify the site there after deployment. Local asset paths are relative. If the public address changes, update the canonical URL, social metadata, and sitemap references. Crawlers look for robots.txt at the host root, so the project copy has no host-wide effect.
