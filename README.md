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

Add projects to the array in `src/data/projects.js`. Store artwork and video in `public/images/projects/<slug>/` and reference them with root-relative paths. Each entry needs an `id`, `slug`, `title`, `description`, `thumbnail`, `images`, and `year`; `role`, `stack`, `video`, `liveUrl`, `githubUrl`, and `behanceUrl` are optional. An optional `video` path adds an inline player to the detail page. Project thumbnails and detail-page images open in a full-screen viewer with previous/next controls; use the “View project” link to open the detail page.

The reusable project page lives in `src/pages/ProjectDetail.jsx`. The landing illustration is `public/images/projects/me-and-the-blues/blues-01.webp`; it is displayed as a stable, enlarged square crop.

## Personalize

- Update the display name and social/email placeholders in `src/components/Navbar.jsx` and `src/pages/Contact.jsx`.
- The white canvas, blue typography, restrained accent colors, and responsive layout are in `src/styles/global.css`.
- The landing illustration remains static so the artwork stays clearly visible.

Replace `hello@example.com` and the generic social URLs before publishing. The contact form opens the visitor’s email app; it does not send data to a server.
