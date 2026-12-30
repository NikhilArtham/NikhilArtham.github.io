# Artham Nikhil — Cloud & DevOps portfolio

A responsive, static React/Vite portfolio built around cloud engineering, automation and professional case studies. All professional examples are high-level summaries based on the supplied resume; no internal code or configurations are included.

## Local development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Deployment

For a clean user-site link, the repository must be named `NikhilArtham.github.io`. In GitHub, go to **Settings → Pages → Build and deployment → Source → GitHub Actions**. The included workflow builds and publishes on pushes to `main`, or via **Actions → Deploy portfolio to GitHub Pages → Run workflow**.

The intended URL is https://nikhilartham.github.io/ after the repository is renamed and Pages is enabled. Vite uses a relative base, so a project-site path is supported too.

## Updates

- Edit `src/data.js` for project, contact, skill, award and certification information.
- Edit `src/main.jsx` for the layout and experience content.
- Edit `src/styles.css` for the visual system and responsive styling.
- Replace `public/Artham-Nikhil-Resume.pdf` with a public-safe resume when needed.

The public resume includes the contact information approved for publication. Certification details are taken from the supplied resume; no external verification URLs have been invented.



## Appearance and accessibility

The default Obsidian & Emerald palette can be switched to the original Navy palette. The selected theme and optional pause-motion preference are stored locally in the visitor's browser. Scroll reveals, number animations, workflow pulses, and terminal typing respect the operating system's reduced-motion preference. Technology logos are bundled locally from Devicon; see `public/logos/LICENSE.txt` for attribution.
