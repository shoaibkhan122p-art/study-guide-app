# Study Guide

A clean, mobile-friendly static study website for Class 6 to 10 students featuring subject notes, practice quizzes, study tips, and contact and privacy policy pages.

## Publish Free on GitHub Pages (No Billing Required)

This project is 100% static and ready for free hosting on GitHub Pages using the included workflow at `.github/workflows/deploy.yml`.

1. Create a **public** repository on GitHub (free GitHub accounts support GitHub Pages on public repositories at no cost).
2. Upload or push all project files to the `main` branch.
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. The included workflow builds `dist/` automatically and publishes your live website at `https://<your-username>.github.io/<repo-name>/`.

## Local Development

```bash
npm install
npm run dev
```

To generate the static production folder (`dist/`):

```bash
npm run build
```
