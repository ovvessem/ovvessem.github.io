# Ortwin van Vessem

The source for my personal website, published at [ortwin.nl](https://ortwin.nl).

This is a static GitHub Pages site featuring my professional profile, areas of expertise, and career experience.

## Local preview

The site has no build step or external dependencies. From the repository root, start a local web server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

- `index.html` - Main personal profile page
- `styles.css` - Page layout and component styles
- `theme.css` - Shared light and dark theme variables
- `page.js` - Theme toggle and reading-position behavior
- `assets/` - Images and other static media
- `ovv-logo-studies.html` - Exploratory logo and monogram studies
- `CNAME` - Custom domain configuration for GitHub Pages

## Development

Edit the HTML and CSS directly, then serve the repository locally to preview changes. Before publishing, check the page at desktop and mobile widths and verify that theme switching, navigation, and external links work correctly.
