# Abhishek Goud — Backend Engineer

🌐 **Live portfolio:** https://abhishekrgoud.github.io/

A custom, responsive personal developer portfolio hosted directly on GitHub Pages.

## What the website includes

- Editorial dark theme with a distinctive lime accent
- Backend engineering introduction and technical toolkit
- Engineering principles and professional experience context
- Live public repository shelf loaded from the GitHub REST API
- Clear labelling for forked repositories
- Responsive layout for desktop, tablet, and mobile
- No external hosting provider or build server required

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub REST API
- GitHub Pages

## How GitHub integration works

The portfolio requests public repository metadata from:

`https://api.github.com/users/AbhishekRGoud/repos`

It displays the latest six non-archived repositories. No personal access token is embedded in the website. GitHub's unauthenticated API rate limits apply.

## Deployment

This repository uses GitHub Pages directly from the `main` branch and repository root.

1. Open **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`.
4. Save. GitHub Pages automatically publishes changes to `index.html`.

The account-level repository name `AbhishekRGoud.github.io` means the website is served from:

https://abhishekrgoud.github.io/

## Update the portfolio

Edit `index.html` and commit the changes to `main`. GitHub Pages will automatically rebuild and publish the site.

## Privacy

Company Gitea repositories, private source code, credentials, customer data, and confidential implementation details are not included. Only publish project details you are authorized to disclose.
