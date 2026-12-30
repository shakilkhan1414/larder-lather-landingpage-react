# Larder & Lather

A responsive single-page landing page for a small shop that sells pantry staples and bath and home care.

Larder & Lather is a fictional brand. The products, prices, reviews, figures and contact details are sample content.

## Features

- Hero with an illustrated product line-up, a particle background and a pausable marquee
- Product grid with a detail dialog for each item
- Features, key figures, testimonials, timeline, gallery and contact sections
- Layouts for phone, tablet and desktop, with a collapsible menu on smaller screens
- Keyboard-friendly navigation, labelled form fields and support for reduced-motion settings
- Product artwork drawn as SVG, so it stays sharp at any size

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS, Radix UI Dialog and Lucide icons.

## Getting started

You need Node.js 20 or later.

```bash
git clone https://github.com/shakilkhan1414/larder-lather-landingpage-react.git
cd larder-lather-landingpage-react
npm install
npm run dev
```

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Starts the development server             |
| `npm run build`   | Type-checks and builds to `dist/`         |
| `npm run preview` | Serves the production build locally       |
| `npm run lint`    | Runs ESLint                               |

## Project structure

```
public/            Favicon and product illustrations
src/
  components/
    common/        Navbar, footer, logo and section helpers
    effects/       Background and hover effects
    sections/      Page sections, in the order App.tsx renders them
    ui/            Dialog
  data/            Brand details, products, reviews and other copy
  hooks/           Scroll helpers
```

## Making it your own

- **Brand name, contact details and menu:** `src/data/site.ts`
- **Products and copy:** the other files in `src/data/`, plus the headings in `src/components/sections/`
- **Page title and description:** `index.html`
- **Colours, fonts and animations:** `tailwind.config.js` and `src/index.css`
- **Contact form:** it only shows a confirmation message. Connect `handleSubmit` in `src/components/sections/Contact.tsx` to your own endpoint to receive messages.
