# GitHub Pages deployment

This is an account-level GitHub Pages repository named `AbhishekRGoud.github.io`. The website is published at the root URL:

`https://abhishekrgoud.github.io/`

## Deployment

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main`, or use **Actions → Deploy personal portfolio to GitHub Pages → Run workflow**.
4. Wait for both the build and deploy jobs to complete successfully.

The workflow installs the Node dependencies, runs the Next.js static export, uploads `out/`, and deploys it through GitHub Pages. Every subsequent push to `main` deploys the latest version.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## GitHub repository shelf

The repository shelf reads public metadata from GitHub's unauthenticated REST API in the visitor's browser. No personal access token is embedded in the website. GitHub's public API rate limits apply.

## Privacy

Do not commit company Gitea credentials, private source code, client information, secrets, or unapproved project details. Optional public contact details should only be added if you intend to expose them.
