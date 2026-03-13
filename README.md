# Vinayak Palve — Portfolio

A futuristic, cursor-reactive portfolio built with **React**, **Vite**, and **JavaScript**. Designed for employers and viewers.

## Stack

- **React 18** — UI components
- **Vite** — build tool and dev server
- **CSS Modules** — scoped styles per component

## Features

- **Cursor-reactive effects** (subtle):
  - Cursor-following glow
  - Parallax hero background
  - 3D tilt on cards (custom `useTilt` hook)
  - Magnetic buttons and contact links (`useMagnetic` hook)
- **Custom hooks**: `useMousePosition`, `useInView`, `useTilt`, `useMagnetic`, `useParallax`
- **Accessibility**: Respects `prefers-reduced-motion`; cursor effects only when `(hover: hover)`.
- **Sections**: Hero, About, Skills, Experience, Projects, Education, Contact.

## Scripts

```bash
# Install dependencies
npm install

# Dev server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Structure

```
src/
  App.jsx              # Root layout
  main.jsx              # Entry
  index.css             # Global CSS variables + .tilt-card
  hooks/
    useMousePosition.js
    useInView.js
    useTilt.js
    useMagnetic.js
    useParallax.js
  components/
    CursorGlow.jsx
    Header.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Education.jsx
    Contact.jsx
    Footer.jsx
    TiltCard.jsx
```

## License

Personal portfolio. Content © Vinayak Palve.
