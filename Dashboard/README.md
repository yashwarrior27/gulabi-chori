# Gulabi Chori Dashboard

React conversion of all 13 pages in `../dashboard`. This is a separate Vite app, following the JavaScript, React Router, Bootstrap, page/component/layout structure used in `../Frontend`.

## Run locally

```sh
cd Dashboard
npm install
npm run dev
```

```sh
npm run build
npm run preview
npm run lint
```

Use the URL printed by Vite. Node.js 22.12 or newer is recommended, matching the existing frontend toolchain.

## Pages

| Original HTML | React route | Component |
| --- | --- | --- |
| index.html | / | Home.jsx |
| login.html | /login | Login.jsx |
| products.html | /products | Products.jsx |
| add-product.html | /add-product | AddProduct.jsx |
| edit-product.html | /edit-product | EditProduct.jsx |
| collection.html | /collection | Collection.jsx |
| add-collection.html | /add-collection | AddCollection.jsx |
| edit-collection.html | /edit-collection | EditCollection.jsx |
| gallery.html | /gallery | Gallery.jsx |
| testimonials.html | /testimonials | Testimonials.jsx |
| add-testimonials.html | /add-testimonials | AddTestimonials.jsx |
| edit-testimonials.html | /edit-testimonials | EditTestimonials.jsx |
| profile.html | /profile | Profile.jsx |

The original `.html` URLs also redirect to their React routes.

## Code structure

- `src/pages`: readable JSX for each original page.
- `src/layouts/MainLayout.jsx`: shared sidebar and page outlet.
- `src/components`: sidebar, menu toggle, Bootstrap modal, image upload preview, and gallery preview.
- `src/styles/globals.css`: original dashboard stylesheet; only image URL paths changed.
- `src/styles/react.css`: small additions for mobile menu backdrop and feedback messages.
- `src/assets/images`: original dashboard images.

The original content, page grids, responsive breakpoints, colors, table sizes, and form layout are retained. Bootstrap is installed locally. Google Fonts uses the original stylesheet import and needs internet access.

## Frontend behavior and backend work

This app preserves the original sample content. It does not provide authentication or database persistence.

- Sign In validates email/password presence and opens the dashboard as a demo. It does not authenticate or protect routes.
- Logout returns to the login page.
- Delete dialogs remove the selected sample item for the current page visit. Cancel preserves it.
- Gallery supports local JPG/PNG uploads and previous/next image previews.
- Product, collection, testimonial, and profile uploads show local previews. Profile uploads enforce the original JPG/PNG and 2MB hint.
- Save, Publish, and password recovery display an explicit message explaining that the operation is not connected.
- Edit pages retain the original placeholder content; selecting an edit link does not load a database record.
- Uploaded images and local deletion changes reset when leaving/reloading the page. No credentials are stored.

Connect these handlers to your backend when APIs are available. No changes were made to `../Frontend` or `../dashboard`.

## Hosting

`npm run build` writes `dist/`. Configure the host to serve `index.html` for React routes. This app currently assumes its own site root, as does the existing frontend. For hosting under a subdirectory, configure Vite's `base` and React Router's `basename` together.

## Validation

See `validation/README.md` for page-by-page results and the scope of browser checks.
