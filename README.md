<div align="center">

<img src=".github/assets/banner.svg" width="100%" alt="Larder & Lather: landing page for a fictional pantry and bath shop"/>

<br/>

<a href="https://larder-lather-landing.shakildev.com"><img src="https://img.shields.io/badge/Live%20demo-larder--lather--landing.shakildev.com-3ddc84?style=for-the-badge&labelColor=0a111e" alt="Live demo"/></a>

<img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 18"/>
<img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.6"/>
<img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6"/>
<img src="https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3"/>
<img src="https://img.shields.io/badge/Radix%20UI-Dialog-161618?style=flat-square&logo=radixui&logoColor=white" alt="Radix UI Dialog"/>
<img src="https://img.shields.io/badge/Icons-Lucide-F56565?style=flat-square&logo=lucide&logoColor=white" alt="Lucide icons"/>

</div>

**Larder & Lather** is a responsive single-page landing page for a small shop that sells pantry staples and bath and home care. The product artwork is drawn as SVG, so it stays sharp at any size.

> Larder & Lather is a fictional brand. The products, prices, reviews, figures and contact details are sample content.

<p align="center">
  <a href="https://larder-lather-landing.shakildev.com"><img src=".github/assets/screenshot-home.webp" width="100%" alt="Larder & Lather home page"/></a>
</p>

<table>
<tr>
<td width="77%"><img src=".github/assets/screenshot-products.webp" width="100%" alt="Product grid"/></td>
<td width="23%"><img src=".github/assets/screenshot-mobile.webp" width="100%" alt="Home page on a phone"/></td>
</tr>
</table>

## ✨ Features

- 🎨 **Hero** with an illustrated product line-up, a particle background and a pausable marquee
- 🛍️ **Product grid** with a detail dialog for each item
- 📖 **Full page story:** features, key figures, testimonials, timeline, gallery and contact sections
- 📱 **Responsive:** layouts for phone, tablet and desktop, with a collapsible menu on smaller screens
- ♿ **Accessible:** keyboard-friendly navigation, labelled form fields and support for reduced-motion settings

## 🏗️ How it's built

```mermaid
flowchart LR
  D[src/data<br/>brand · products · reviews · copy] --> S[Sections<br/>Hero · Products · Features · Stats<br/>Testimonials · Timeline · Gallery · Contact]
  E[Effects<br/>particles · 3D tilt · spotlight · neon grid] --> S
  S --> DG[Radix Dialog<br/>product details]
```

All copy lives in `src/data`, apart from the section headings, so most content changes don't touch a component.

## 🚀 Getting started

**Requirements:** Node.js 20 or later.

```bash
git clone https://github.com/shakilkhan1414/larder-lather-landingpage-react.git
cd larder-lather-landingpage-react
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## 📁 Project structure

```
public/              # favicon and product illustrations
src/
├── components/
│   ├── common/      # navbar, footer, logo and section helpers
│   ├── effects/     # background and hover effects
│   ├── sections/    # page sections, in the order App.tsx renders them
│   └── ui/          # dialog
├── data/            # brand details, products, reviews and other copy
└── hooks/           # scroll helpers
```

## 🛠️ Making it your own

| To change | Edit |
|---|---|
| Brand name, contact details and menu | `src/data/site.ts` |
| Products and copy | the other files in `src/data/`, plus the headings in `src/components/sections/` |
| Page title and description | `index.html` |
| Colours, fonts and animations | `tailwind.config.js` and `src/index.css` |
| Contact form | It only shows a confirmation message. Connect `handleSubmit` in `src/components/sections/Contact.tsx` to your own endpoint to receive messages. |

<div align="center">
<br/>

Built by **[MD Shakil Khan](https://github.com/shakilkhan1414)** · [Portfolio](https://shakildev.com) · [LinkedIn](https://www.linkedin.com/in/shakilkhan19/)

</div>
