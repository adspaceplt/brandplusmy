# Brandplus Sdn Bhd website

Static site. No build step: serve the repository root. Pushing to `main` deploys to www.brandplus.my.

- Pages live in `<path>/index.html`.
- `assets/css/base.css`: layout styles kept from the original site, trimmed to what the pages use.
- `assets/css/site.css`: the design system. Edit this one. Cascade layers run `global` (tokens, text) > `parent` (page sections) > `child` (components) > `motion`. Change colours, type sizes, spacing and corner radius in `:root`.
- `assets/js/site.js`: menu, tabs, slider and motion. `assets/js/enquiry.js`: contact form.
- Images are in `assets/img` (responsive WebP); videos in `assets/videos`.

`base.css` holds only classes already in use, so style any new class in `site.css`.

Local preview: `python3 -m http.server 8000`
