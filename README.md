# Personal Portfolio

React + Vite personal website, deployed to GitHub Pages.

**Live site:** https://shen13717953941-glitch.github.io

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to GitHub Pages

This project builds into the `docs/` folder for GitHub Pages branch deployment.

```bash
npm run build:pages
git add docs
git commit -m "Update GitHub Pages build"
git push origin main
```

### GitHub Pages settings

In the repository **Settings → Pages**:

| Setting | Value |
|---------|-------|
| Source | Deploy from a branch |
| Branch | `main` |
| Folder | `/docs` |

Changes may take up to 10 minutes to go live.

### Notes

- User site repo name must be `username.github.io` — this repo serves at the domain root (`/`).
- `docs/404.html` is a copy of `index.html` so React Router works on direct URL access.
- `docs/.nojekyll` disables Jekyll processing for Vite-built assets.
