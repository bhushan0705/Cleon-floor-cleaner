# Mint Theory

A demo home-cleaning catalog built with React, Vite, Tailwind CSS, and GSAP.

## Run locally

```sh
npm install
npm run dev
```

Open the address printed by Vite.

## Edit the site

- `src/products.js` has the product names, prices, categories, scents, and sizes.
- `src/App.jsx` connects the pages and handles navigation and GSAP entrances.
- `src/pages/` contains the page layouts.
- `src/components/` contains the reusable product cards and shopping bag.
- `src/App.css` contains shared styles and mobile layout rules.
- `public/` contains the generated product photos. Each photo filename matches its product ID.

The bag saves quantities in the browser. Prices and product info are sample data for the demo.

Use `npm run lint` to check the source and `npm run build` to create the production files in `dist/`.
