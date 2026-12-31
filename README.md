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

The portfolio is intended for https://nikhilartham.github.io/. Vite uses a relative base, so a project-site path is supported too.

## Updates

- Edit `src/data.js` for project, contact, skill, award and certification information.
- Edit `src/main.jsx` for the layout and experience content.
- Edit `src/styles.css` for the visual system and responsive styling.
- Replace `public/Artham-Nikhil-Resume.pdf` with a public-safe resume when needed.

The public resume includes the contact information approved for publication. Certification details are taken from the supplied resume; no external verification URLs have been invented.



## Appearance and accessibility

The site uses a fixed Obsidian & Emerald palette. Scroll reveals, number animations, workflow pulses, and terminal typing respect the operating system's reduced-motion preference. Technology logos are bundled locally from Devicon; see `public/logos/LICENSE.txt` for attribution.



## Interactive engineering lab

The CI/CD demonstration supports a successful release and a blocked security gate. The infrastructure provisioning demonstration generates example Terraform module interfaces from fixed sample requirements. Neither demo sends requests to external AI or cloud services or executes real infrastructure actions.

The redesign uses Motion for the initial entrance, native CSS for ambient effects and responsive layouts, and IntersectionObserver/requestAnimationFrame for scroll effects. The lab is split into a separate Vite chunk; the operating system reduced-motion preference disables ornamental motion.

### Ambient background lighting

The fixed, decorative background uses layered emerald and jade gradients with slow drift, damped pointer-following movement on fine-pointer devices, and scroll parallax. It uses native CSS and a requestAnimationFrame loop that stops when movement settles. Touch screens retain ambient drift and scroll response; the system reduced-motion preference produces a static glow. No external images, rendering library or API is needed.
