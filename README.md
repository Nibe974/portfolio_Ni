# Nihal B. — portfolio

A responsive portfolio for visual artist Nihal B., built with React, Vite, Framer Motion and React Router.

## Get started

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview one with `npm run preview`.

## Deploy to Vercel

Import this repository in Vercel and deploy. The project uses Vite's defaults: `npm run build` for the build command and `dist` for the output directory. `vercel.json` supplies the SPA rewrite so direct visits and refreshes on routes such as `/about` and `/project/project-one` load correctly.

## Projects

Add projects to the array in `src/data/projects.js`. Each entry includes an `id`, `slug`, `title`, `description`, `thumbnail`, `images`, `liveUrl`, `githubUrl`, `role`, `year`, `stack`, and `features`. The projects index uses each project's description and gallery images; clicking any image opens its project page.

The reusable project page lives in `src/pages/ProjectDetail.jsx`. The landing-page sketch is `public/images/three-people-sketch.png`, and its movement is styled in `src/styles/global.css`.

## Personalize

- Update the display name and social/email placeholders in `src/components/Navbar.jsx` and `src/pages/Contact.jsx`.
- The white canvas, blue typography, restrained accent colors, and responsive layout are in `src/styles/global.css`.
- The cursor trail uses a small WebGL feedback shader. It automatically turns itself off for touch devices and reduced-motion preferences.
- The landing illustration moves into place, pauses, and rotates in 3D. Reduced-motion preferences display it without animation.

Replace `hello@example.com` and the generic social URLs before publishing. The contact form opens the visitor’s email app; it does not send data to a server.
