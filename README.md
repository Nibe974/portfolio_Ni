# Ni — portfolio

A playful, responsive portfolio built with React, Vite, React Three Fiber, Drei, Three.js, Framer Motion and React Router.

## Get started

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview one with `npm run preview`.

## Deploy to Vercel

Import this repository in Vercel and deploy. The project uses Vite's defaults: `npm run build` for the build command and `dist` for the output directory. `vercel.json` supplies the SPA rewrite so direct visits and refreshes on routes such as `/about` and `/project/project-one` load correctly.

## Projects

Edit the eight entries in `src/data/projects.js`. Each entry includes an `id`, `slug`, `title`, `description`, `thumbnail`, `images`, `liveUrl`, `githubUrl`, `role`, `year`, `stack`, and `features`. Replace the placeholder links, copy and generated SVG illustrations with your project details.

The reusable project page lives in `src/pages/ProjectDetail.jsx`. The landing-page sketch is `public/images/three-people-sketch.png`, and its movement is styled in `src/styles/global.css`.

## Personalize

- Update the display name and social/email placeholders in `src/components/Navbar.jsx` and `src/pages/Contact.jsx`.
- The white/black/pink/yellow design tokens and responsive layout are in `src/styles/global.css`.
- The cursor trail uses a small WebGL feedback shader. It automatically turns itself off for touch devices and reduced-motion preferences.
- If WebGL is unavailable, the home page shows a friendly fallback and keeps the full project list available to keyboard and assistive-technology users.

Replace `hello@example.com` and the generic social URLs before publishing. The contact form opens the visitor’s email app; it does not send data to a server.
