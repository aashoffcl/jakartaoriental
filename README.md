# Jakarta Oriental Restaurant — Website

A one-page bilingual (English / Arabic) website for **Jakarta Oriental**, an Indonesian
restaurant in Jeddah. Built with plain HTML, CSS and JavaScript — no build step, no
dependencies to install. Just open `index.html` in a browser, or upload the whole
folder to any static web host.

## What's inside

```
jakarta-oriental/
├── index.html          → all page markup/sections
├── style.css           → theme, layout, responsive rules
├── script.js           → language toggle (EN/AR), menu data + filtering, mobile nav
├── favicon.ico          → browser tab icon
├── images/
│   ├── favicon.svg       → source vector for the favicon
│   ├── favicon.png       → rasterized favicon
│   ├── logo.svg / .png   → wax-seal style restaurant mark
│   └── batik-pattern.svg / .png → decorative batik tile, kept as a reusable asset
└── README.md
```

## Design concept

The theme is built around **batik wax-stamp motifs** and a **warm "kopi" (coffee) night
palette** rather than a generic light template — deep coffee-brown background, sambal-red
and wax-batik gold accents, banana-leaf green highlights. The header mark is a circular
batik "cap" seal, satay skewers animate gentle steam in the hero, and a scrolling marquee
of dish names runs in sambal red beneath the fold.

- **Display font:** Fraunces (serif, editorial, used for headings/prices)
- **Body font (Latin):** Plus Jakarta Sans — a nod to the restaurant's namesake city
- **Arabic font:** Tajawal (falls back to Cairo) — swapped in automatically when Arabic is active

## Bilingual / RTL support

Click **EN / عربي** in the header to switch the entire site, including:
- All static copy (hero, about, visit, footer, etc.) via a `translations` object in `script.js`
- The whole page direction (`dir="ltr"` ↔ `dir="rtl"`) and language attribute
- The menu — dish descriptions and category names switch language; the Indonesian dish
  name (e.g. *Rendang Pariaman*) is always shown as-is, since that's the dish's real name
  in both languages, exactly like on the original printed menu.

To add or edit any static text, edit the `translations.en` / `translations.ar` objects at
the top of `script.js` and update the matching `data-i18n="key"` attribute in `index.html`.

## Menu data

All ~55 dishes from the printed menu are stored as a plain JavaScript array (`menu`) in
`script.js`, organized into five categories that mirror the original menu book:

1. Appetizers
2. Soups
3. Indonesian Salads
4. Indonesian Mains
5. Chinese & Oriental

Each item has: `cat` (category key), `indo` (Indonesian name), `en` (English description),
`ar` (Arabic description) and `price` (SR). To add a dish, add one more object to the
`menu` array — the tabs and grid render automatically, no HTML editing required.

## Social links

Instagram and Snapchat are linked in the header-adjacent hero CTA, the "Visit Us" section,
and the footer:
- Instagram: **@jakartaoriental**
- Snapchat: **jakartaoriental**

Update the `href` values in `index.html` if the handles or URLs change.

## Customizing

- **Colors / fonts:** all defined as CSS custom properties at the top of `style.css`
  (`:root { --kopi-black, --sambal-red, --batik-gold, --daun-green, --kain-cream ... }`).
- **Address / hours / phone:** edit the `visit*` keys in the `translations` object.
- **Real photos:** the gallery and hero currently use hand-drawn SVG illustrations
  (no stock or copyrighted photography was used). Swap in real restaurant photography by
  replacing the `<svg>` blocks in the `.gallery-tile` elements with `<img>` tags pointing
  to files placed in `images/`.

## Browser support

Modern evergreen browsers (Chrome, Safari, Edge, Firefox). Uses CSS logical properties,
`backdrop-filter`, and `prefers-reduced-motion` — all widely supported. No IE11 support.

## Deploying

This is a fully static site. To publish it:
1. Upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, cPanel, S3, etc.)
2. Make sure `index.html` is served at the root of the domain/subfolder.
3. No server, database, or build step is required.
