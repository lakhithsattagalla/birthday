# Birthday Website

A simple static birthday website deployed with GitHub Pages.

## Local Run

1. Open the project folder.
2. Run:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

## GitHub Pages

This project uses GitHub Actions to deploy from the `main` branch.

- Deployment workflow: `.github/workflows/deploy.yml`
- Expected site URL:
  `https://lakhithsattagalla.github.io/birthday/`

## Files

- `index.html` – main page
- `style.css` – site styling
- `script.js` – interactive behavior
- `assets/images/` – image resources
