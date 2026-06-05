# Anshul Singh Chauhan — Portfolio

Interactive developer portfolio with scrollytelling animations, architecture diagrams, and gamified interactions.

## Features

- 🎰 Slot machine gate screen to enter
- 🖥️ Boot-up loader animation
- 🚀 Asteroid dodge game to unlock contact info
- 🏗️ Animated architecture diagrams for projects & experience
- ⌨️ Hidden terminal easter egg (press ` key)
- 🎯 GSAP scroll animations & parallax
- 💻 Code snippet reveals on projects
- 🔄 Flowing skills marquee
- 🖱️ Custom cursor with hover effects
- 📱 Fully responsive (mobile-friendly)

## Tech Stack

- React + Vite
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis (smooth scroll)
- tsparticles
- Vanilla Tilt

## Run Locally

```bash
cd portfolio
npm install
npm run dev
```

## Deployment

```bash
npm run build
```

Deploy the `dist/` folder to Vercel, Netlify, or GitHub Pages.

## Structure

```
src/
├── components/     # All UI components
├── data/
│   ├── portfolio.js      # All content (edit this to update)
│   └── architectures.js  # Architecture diagram configs
├── hooks/          # Custom hooks (scroll animations)
└── index.css       # Global styles + animations
```

## Updating Content

All portfolio content lives in `src/data/portfolio.js`. Update your resume → edit that file → rebuild → deploy.

---

Built by [Anshul Singh Chauhan](https://github.com/asc-chauhan)
