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

## Vercel Deployment

This site is also configured for Vercel with `vercel.json` for static deployment.

To deploy on Vercel:

1. Sign in to Vercel.
2. Click **New Project**.
3. Import the GitHub repository `lakhithsattagalla/birthday`.
4. Use the default static build settings.
5. Deploy the project.

Vercel automatically provisions HTTPS for your deployed site.

## Files

- `index.html` – main page
- `style.css` – site styling
- `script.js` – interactive behavior
- `assets/images/` – image resources
