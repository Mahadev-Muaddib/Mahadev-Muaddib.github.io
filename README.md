# Mahadev A — Portfolio

A responsive, static portfolio for Mahadev A. Built with HTML, CSS, JavaScript, and original SVG illustrations. Designed for the existing GitHub Pages domain, `mahadevajith.me`.

## Preview

From this directory, run:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173. No dependency installation or build is required. You can also open `index.html` directly; copying the email address requires a browser context that supports the Clipboard API, such as localhost or HTTPS.

## Content and design

- `index.html`: biography, featured Argus project, interests, contact details, and search/social metadata.
- `styles.css`: responsive layout and the ivory, charcoal, taupe, and terracotta palette.
- `script.js`: email copying with an accessible status message and the current footer year.
- `assets/`: favicon and social sharing image. Orbital illustrations are inline SVG in the page.
- `CNAME`, `robots.txt`, and `sitemap.xml`: existing domain and search discovery.

The visual direction follows an approximate 60/30/10 balance: light backgrounds, darker supporting surfaces and text, and terracotta accents. Google Fonts provides Manrope and DM Sans, with local serif and sans-serif fallbacks. The site respects reduced-motion preferences and includes keyboard focus styles and a skip link.

Argus is credited to Team Gleevo. Its technology stack is Python, Django, JavaScript, HTML, and CSS. The illustrated sky map is conceptual; it is not a screenshot of the application. No award, personal project role, or individual technical contribution is claimed.

## Publishing

The files are ready for GitHub Pages with no build step. Publish the repository root through the repository's existing Pages configuration after committing and pushing the changes. Keep `CNAME` to preserve the custom domain. This implementation does not change domain or hosting settings.
