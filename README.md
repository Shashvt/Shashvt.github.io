# SHASHVT — Developer Portfolio

A cinematic, editorial developer portfolio built with **React 18**, **TypeScript**, **Tailwind CSS**, **GSAP**, and **Framer Motion**.

## Features

- **Cinematic Hero**: Full-screen burgundy-to-cream studio stage with oversized `SHASHVT` wordmark, handwritten annotation (`Caveat Brush`), your processed transparent-background photograph (`public/assets/shashvt-hero.png`), hanging lanyard ID card, and tactile white navigation tags.
- **Unified Laptop Dive Showcase**: Clicking **Explore My Work** or **portfolio** zooms the camera toward the laptop you are holding and transitions into the interactive project showcase with punched paper ticket panel, keyboard arrow navigation, previous/next controls, and case-study modal.
- **Verified Resume Content**: Education, JPMorgan Chase & Co. virtual simulation (Forage), achievements, and tech stack grounded strictly in your resume.
- **Live GitHub Integration**: Fetches public repository count and repositories via the official GitHub REST API with session caching and graceful error handling.
- **LeetCode & LinkedIn**: Direct link to [leetcode.com/u/Shashvt](https://leetcode.com/u/Shashvt/) with graceful fallback and LinkedIn profile card.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages (`https://shashvt.github.io/`)

1. Create a public GitHub repository named **`Shashvt.github.io`** (under your `Shashvt` account).
2. In the repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Push this project to the `main` branch:

```bash
git init
git add .
git commit -m "Deploy SHASHVT portfolio"
git branch -M main
git remote add origin https://github.com/Shashvt/Shashvt.github.io.git
git push -u origin main
```

4. The workflow in `.github/workflows/deploy.yml` will automatically install dependencies, build `dist/`, and publish your site to **https://shashvt.github.io/**.
