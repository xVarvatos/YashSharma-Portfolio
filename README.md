# Yash Sharma — Developer Portfolio

Gaming-inspired developer portfolio built with React 18 + Vite.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build locally
```

Requires Node.js 18 or newer.

## Edit your content

| What | File |
| --- | --- |
| GitHub, LinkedIn, Instagram, email (single source of truth) | `src/data/config.js` |
| Projects: status, description, links (`repo`, `live`) | `src/data/projects.js` |
| Skill tree | `src/data/skills.js` |
| Missions | `src/data/quests.js` |
| Project illustrations | `src/data/art.js` |
| Tunnel background (WebGL, no dependencies; palette, brightness, point size) | `src/lib/tunnel.js` |
| Scroll-scrubbed quest worm (Missions) | `src/lib/worm.js` |
| Footer wordmark (React Bits TechText props) | `src/data/wordmark.js` |
| All styling | `src/styles/global.css` |

Empty values in `config.js` are never rendered. Project `repo` / `live` links show as buttons in the project modal once filled in.
The email button opens Gmail compose in a new tab.

## Deploy with GitHub + Vercel

1. Create a new empty repository on GitHub (for example `varva-portfolio`).
2. In this folder run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/varva-portfolio.git
   git push -u origin main
   ```
3. Go to https://vercel.com/new, sign in with GitHub and import the repository.
4. Vercel detects Vite automatically (Build command `npm run build`, Output directory `dist`). Click **Deploy**.
5. Every push to `main` redeploys the site. Add a custom domain under Project → Settings → Domains.

Netlify / GitHub Pages also work: build with `npm run build` and publish `dist/`.
