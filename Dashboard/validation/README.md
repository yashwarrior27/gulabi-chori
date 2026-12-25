# Conversion validation — 5 December 2026

All 13 original HTML pages were compared with their React equivalents in headless Chrome at viewport widths of 1440px, 768px, and 390px (900px viewport height). Full-page screenshots include content below the initial viewport.

| Page | Desktop 1440 | Tablet 768 | Mobile 390 |
| --- | --- | --- | --- |
| Dashboard | Passed | Passed | Passed |
| Login | Passed | Passed | Passed |
| Products | Passed | Passed | Passed |
| Add Product | Passed | Passed | Passed |
| Edit Product | Passed | Passed | Passed |
| Collections | Passed | Passed | Passed |
| Add Collection | Passed | Passed | Passed |
| Edit Collection | Passed | Passed | Passed |
| Gallery | Passed | Passed | Passed |
| Testimonials | Passed | Passed | Passed |
| Add Testimonial | Passed | Passed | Passed |
| Edit Testimonial | Passed | Passed | Passed |
| Profile | Passed | Passed | Passed |

## Visual checks

- Matching heading, header, sidebar, content/card/table bounds, typography, colors, row counts, input counts, and page overflow behavior.
- Full-page screenshot comparison: no pixels differed by more than 20/255 in any RGB channel in the final 39 comparisons.
- No broken image elements or React runtime errors.
- Original stylesheet preserved exactly except for local asset URL paths.
- Comparisons used the same locally installed Bootstrap 5.3.8 stylesheet for both versions, avoiding CDN availability differences. Original Google Fonts imports were retained. Results cover this browser and these viewport sizes, not every browser or device.

Detailed measurements and pixel counts: [layouts.json](./layouts.json).

## Interaction checks

56 browser checks passed, with zero runtime or console errors:

- Mobile menu opens; selecting a route closes it.
- Products, collections, testimonials, and gallery deletion dialogs open, cancel without changes, and remove the selected item on confirmation.
- Product details modal opens and closes with Escape.
- Gallery preview opens, moves forward/backward, and accepts local uploads.
- All seven edit/add/profile forms preview uploaded images and provide honest feedback when saving without a backend.
- Form labels target unique input IDs.
- Demo sign-in and logout navigate correctly.
- All 13 original `.html` addresses redirect correctly.

Detailed checks: [interactions.json](./interactions.json).

## Build

`npm run build` and `npm run lint` passed. Vite reports a nonblocking bundle-size advisory for the combined application JavaScript (approximately 530 kB before gzip).

Authentication, server validation, API persistence, and real publishing are outside this frontend conversion and were not tested. See the application README for the current demo behavior.
