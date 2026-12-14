# Portfolio — Daksh Pethani
1. Put `profile.jpg`, `resume.pdf` in `public/`, and `cloudops.png`, `three-tier.png`, `linkedin-clone.png` in `public/projects/`. Missing images fall back automatically.
2. Edit `src/data/portfolioData.js` (email, LinkedIn, dates, project details). Empty values are hidden.
3. Add a 1200x630 `public/og-image.png` and set absolute og:image URL in `index.html` after deploying.
```
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm run preview
```
Deploy on Vercel: push to GitHub, vercel.com → Add New Project → import repo → Framework "Vite" (build `npm run build`, output `dist`) → Deploy.
