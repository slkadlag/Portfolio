# Shubham Kadlag — Portfolio

A fast, accessible, bold-and-vibrant personal portfolio built with **React + Vite + TypeScript**
and deployed to **GitHub Pages**.

🔗 **Live:** https://slkadlag.github.io/Portfolio/

![Portfolio preview](public/og-image.png)

## Highlights

- ⚡️ **React + Vite + TypeScript** — fast dev, tiny production bundle
- 🎨 **Light / dark theme** with system-preference detection and no flash of the wrong theme
- ♿️ **Accessible** — semantic landmarks, skip link, visible focus rings, ARIA labels, and
  `prefers-reduced-motion` support
- ✨ Scroll-reveal animations via a dependency-free `IntersectionObserver` hook
- 🔎 **SEO + social** — Open Graph / Twitter meta tags, social preview image, SVG favicon
- 📄 One-click **résumé download**
- 🧩 **Content-driven** — everything lives in [`src/data/resume.ts`](src/data/resume.ts)

## Local development

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build locally
```

## Editing the content

All copy — profile, skills, experience, projects, education — is defined as typed data in
**[`src/data/resume.ts`](src/data/resume.ts)**. Edit that one file and every section updates.

To replace the downloadable résumé, drop a new PDF into `public/` and update `profile.resumeFile`
in `src/data/resume.ts`.

## Project structure

```
├─ index.html                  # meta tags, OG/Twitter cards, favicon, no-flash theme script
├─ public/                     # static assets (résumé PDF, favicon, OG image, .nojekyll)
├─ src/
│  ├─ data/resume.ts           # ← all content lives here
│  ├─ context/ThemeContext.tsx # light/dark theme state
│  ├─ hooks/                   # useReveal, useActiveSection
│  └─ components/              # Nav, Hero, About, Skills, Experience, Projects, …
├─ vite.config.ts              # base: './' (portable across any Pages URL)
└─ .github/workflows/deploy.yml
```

## Deploying to GitHub Pages

This repo ships a GitHub Actions workflow ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml))
that builds the site and publishes it to Pages on every push to `main`.

**First-time setup:**

1. Push this repo to GitHub (see below).
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose
   **GitHub Actions**.
3. Push to `main` (or run the workflow manually). When it finishes, the site is live at
   `https://<your-username>.github.io/<repo>/`.

Because `vite.config.ts` uses `base: './'`, the build works at any Pages URL — a user site
(`username.github.io`) or a project site (`username.github.io/Portfolio/`) — with no changes.

### Quick publish

A helper script automates the first push and enables Pages. **Authenticate once** to your
personal github.com account (interactive, opens a browser):

```bash
gh auth login --hostname github.com --git-protocol https --web
./publish.sh
```

## License

Personal project — content © Shubham Laxman Kadlag. Code is free to learn from.
