# OWLS Academy

The official website for OWLS Academy. An independent online education initiative focused on programming, software engineering, artificial intelligence, and practical projects. The academy supports Arabic and English educational content, starting with free public courses. The site uses HTML, CSS, and vanilla JavaScript. English is the default and works without JavaScript. The header switches between English and Arabic and between light and dark themes.

## Local preview

Run `python -m http.server 8000` from the repository root and open
`http://localhost:8000/`. Any static file server also works. There is no build step.

## Maintenance

- `index.html` contains the page structure, English fallback copy, and official Facebook, Messenger, and founder LinkedIn links. Update repeated links together.
- `assets/js/translations.js` holds Arabic and English strings keyed by each element's `data-text` attribute. Keep the English fallback and default social metadata in `index.html` in sync.
- `assets/js/courses.js` documents the course fields. Add bilingual details and confirmed public links. Use an ISO publication date (YYYY-MM-DD) when known. The catalog displays only entries with status `published`. Published course repositories also appear in the footer.
- `assets/js/main.js` handles navigation, language, theme controls, and catalog rendering. `preferences.js` applies the saved theme before rendering.
- `assets/css/style.css` defines the layouts and themes. `assets/images/` contains the approved master logo, optimized header and hero derivatives, optimized social cover, and favicon.
- Add the founder's existing YouTube channel link once its exact public URL is confirmed. Add projects in `index.html` when there are genuine public materials to share.

## GitHub Pages

After owner authorization, select **Deploy from a branch** in repository **Settings → Pages**, with `main` and `/ (root)`. The expected address is
`https://waledmet.github.io/owls-academy-website/`. Verify the site there after deployment. Local asset paths are relative. Crawlers and social previews generally receive the static English metadata at this single URL. If the public address changes, update the canonical URL, social metadata, and sitemap references. Crawlers look for robots.txt at the host root, so the project copy has no host-wide effect.

## Website versions

- **V1.1.0** adds Eng. Waleed Truman's bilingual Founder & Instructor profile, qualifications, expertise, and official LinkedIn link. The seven academy focus areas match the Facebook speciality list and explain which activities are planned. The section uses the existing visual identity without a founder photograph.
- **V1.0.1** aligned Arabic and English hero layouts and preserved the shared brand treatment.
- **V1.0.0** introduced the bilingual static academy website, theme controls, and course and project sections.
