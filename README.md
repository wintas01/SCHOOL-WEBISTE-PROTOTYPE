# Crestfield University — Website Template

A responsive, multi-page university website template built with plain HTML, CSS and JavaScript. No build step, no framework.

"Crestfield University" is a fictional brand. All photos, the logo and the hero video are placeholders. Swap them for your own content.

## Pages

- **Home** (`index.html`): video/news hero carousel, welcome message, news, events, application pathways
- **About** (`about.html`): history, mission and vision, principal officers
- **Principal officer profiles** (`principal-officer-*.html`)
- **Academics** (`academics.html`): searchable faculties. **Faculty and department profiles** (`faculty-profile.html`)
- **Research** (`research.html`)
- **Admissions**: undergraduate, two foundation programmes, continuing education, and an admission-list search
- **News** (`news.html`, `news-article.html`) and **Events** (`events.html`)
- **Photo gallery** (`gallery.html`) and **Video gallery** (`videos.html`) with a lightbox
- **Transcript request** (`transcript-request.html`)
- **Contact** (`contact.html`): contact cards, form layout and an embedded map

## Features

- Responsive layout with a mobile menu and dropdown navigation
- Hero carousel with video, swipe and keyboard controls
- Scroll-reveal animations that respect reduced-motion settings
- Searchable faculty directory and admission-list search
- Gallery filters, a full-screen viewer and a back-to-top button

## Customising

- **Colours and fonts:** CSS variables at the top of `css/site.css`
- **Logo:** replace `assets/logo.svg`
- **Images:** replace the `assets/placeholder-*.svg` files, or point the `src` attributes at your own files
- **Hero video:** replace `assets/hero-placeholder.mp4`
- **Gallery items:** `js/media-gallery.js`
- **News articles:** `js/news-article.js`
- **Faculties and departments:** `js/faculty-profile.js` and `js/programme-guidance.js`
- **Admission records:** `js/admission-data.js`

The contact form is a front-end layout only. Connect it to a form service or a backend before you use it in production.

## Preview

Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8000
```
