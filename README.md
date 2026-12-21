# Brightfold: Fintech Landing Page

A responsive landing page for Brightfold, a concept personal-finance app. Built as a design-to-code sample from a Figma design.

**Live page:** https://ferruizdevp.github.io/brightfold-landing-page/
**Figma design:** [\[figma link\]](https://www.figma.com/design/LtZQFBVWbLyBNf9a8b2l8j/Fintech-Landing-Page?node-id=0-1&t=KDD6X9e0bhsZjYNI-1)

> Concept project, not a real product. All data shown is illustrative.

## Preview

<img width="2476" height="1392" alt="Desktop view of the Brightfold landing page" src="https://github.com/user-attachments/assets/78a5961c-2656-4637-bda2-cb1354ef4c68" />

<img width="300" height="1292" alt="Mobile view of the Brightfold landing page" src="https://github.com/user-attachments/assets/cf8fe7ef-0e6b-4880-a084-8d12e9e32ad1" />

## Highlights

- Matched to the Figma design, using CSS variables for colors and the type scale
- Fully responsive, checked at 390, 768 and 1440 px
- Keyboard focus styles on all links and buttons
- Lighthouse scores on the live site (Performance / Accessibility / Best Practices / SEO):
  - Desktop: 100 / 98 / 100 / 100
  - Mobile: 98 / 98 / 100 / 100

## Built with

Vite, React, TypeScript and Tailwind CSS, deployed to GitHub Pages with GitHub Actions.

## Components

`Nav`, `Hero`, `Steps`, `Features`, `Security`, `GetStarted` and `Footer`, with shared styles and the card component in `shared.tsx`.

## Run it locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`, and preview it with `npm run preview`.
