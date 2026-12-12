# Execution Plan: Ambatech

**Based on:** `prd.md` and `design.md`
**Stack:** HTML5, CSS3, JavaScript (all vanilla, no libraries or frameworks)
**Scope:** Frontend-only assignment. No payment, no database, no backend, no login.

---

## 1. Build Order at a Glance

| Phase | Goal | Output | Est. time |
|---|---|---|---|
| 0 | Prepare | Folder, assets, product data | 0.5 day |
| 1 | Foundation | HTML skeleton + CSS variables + base styles | 0.5 day |
| 2 | Theme components | Navbar, hero, buttons, bubbles, cards | 1.5 days |
| 3 | Content sections | Why Ambatech, Browse by Use, Featured, Reviews, Footer | 1 day |
| 4 | Catalog logic | Render, search, filter, sort | 1.5 days |
| 5 | Detail + cart | Product modal and cart panel | 1.5 days |
| 6 | Polish | Animations, responsive, accessibility | 1 day |
| 7 | QA + submit | Testing, cleanup, documentation | 0.5 day |

**Total:** about 8 days. A focused person can compress this into 4–5 days.

**Rule:** finish and test each phase before moving to the next. Do not style everything first and code later.

---

## 2. Phase 0: Preparation

**Tasks**
- [ ] Create the folder structure:
  ```
  ambatech/
  ├── index.html
  ├── css/
  │   └── style.css
  ├── js/
  │   ├── products.js
  │   └── app.js
  └── assets/
      └── img/
  ```
- [ ] Collect 8–12 laptop images (royalty-free or own photos), compressed to ~800px wide.
- [ ] Prepare 3–4 student avatar images (placeholders are fine).
- [ ] Create the logo (simple text logo "AMBATECH" in Impact font, red/black, is enough).
- [ ] Write `products.js` with 8–12 laptops following the data model in the PRD. Include a mix of `study`, `coding`, `design`, and `gaming`, with prices from about Rp 5.000.000 to Rp 25.000.000.

**Done when:** the folder exists and `products.js` loads without errors in the browser console.

---

## 3. Phase 1: Foundation

**Tasks**
- [ ] Write the `index.html` skeleton with semantic tags and empty sections in this order:
  `header` → `#hero` → `#why` → `#browse` → `#featured` → `#catalog` → `#reviews` → `footer`
- [ ] Add the cart panel and product modal containers (hidden by default) at the end of `<body>`.
- [ ] In `style.css`, add:
  - [ ] CSS variables (colors, from `design.md`)
  - [ ] Reset (`box-sizing`, margin, padding)
  - [ ] Base `body` styles (black background, white text, Arial)
  - [ ] `.container` (max-width 1200px)
  - [ ] Gold section divider (`section { border-top: 6px solid var(--gold) }`)
- [ ] Link CSS and JS (`products.js` first, then `app.js`, both with `defer`).

**Done when:** the page opens with a black background, readable text, and gold lines between empty sections.

---

## 4. Phase 2: Theme Components (CSS)

Build these reusable pieces first, because every section depends on them.

| Task | Notes |
|---|---|
| [ ] **Navbar** | Sticky black bar, logo left, red links right, cart icon with badge |
| [ ] **Hero** | Red diagonal using `clip-path`, big italic rotated headline, CTA button |
| [ ] **`.btn`** | Skewed red button with hover pop |
| [ ] **`.bubble`** | Jagged white speech bubble with offset shadow and tail |
| [ ] **`.tilt-card`** | Tilted image card with cut corner and hover straighten |
| [ ] **`.ransom` titles** | CSS + small JS function that splits letters into boxed spans |
| [ ] **Backgrounds** | Red halftone dots and simple skyline (SVG or `clip-path`) |

**Done when:** a test page showing one of each component looks close to the reference in `design.md`.

---

## 5. Phase 3: Content Sections

Fill the static sections (no logic yet).

- [ ] **Hero:** headline *"Steal the Best Deal"*, short paragraph, **Shop Now** button that scrolls to `#catalog`.
- [ ] **Why Ambatech?** 2–3 speech bubbles (e.g. student prices, easy to compare, fits your major).
- [ ] **Browse by Use:** 3 rows (Study / Coding / Design), each with 3 tilted laptop images and a short text. The row heading can later link to a catalog filter.
- [ ] **Featured Laptop:** gold-framed image on the right, maroon background, label/value specs list on the left.
- [ ] **Student Reviews:** 3 items with avatar, ransom-style name, and speech bubble.
- [ ] **Footer:** contact, location, round social icons (inline SVG), and copyright line.

**Done when:** the whole page scrolls from top to bottom and matches the reference layout, with placeholder data only.

---

## 6. Phase 4: Catalog Logic (JS)

### 4.1 Structure
```js
// app.js
let state = {
  search: "",
  brand: "all",
  category: "all",
  ram: "all",
  maxPrice: Infinity,
  sort: "default",
  cart: []        // lives in memory only
};
```

### 4.2 Tasks
- [ ] `formatRupiah(n)` using `Intl.NumberFormat('id-ID')`.
- [ ] `renderProducts(list)` builds product cards from the array (image, name, brand, price, key specs, **Details** and **Add to Heist** buttons).
- [ ] `getFilteredProducts()` applies search, brand, category, RAM, and price using `Array.filter`.
- [ ] Sorting: price low→high, high→low, name A→Z using `Array.sort`.
- [ ] Wire up controls:
  - [ ] Search input (`input` event)
  - [ ] Brand, category, and RAM `<select>` or buttons
  - [ ] Price range slider or max-price select
  - [ ] Sort `<select>`
- [ ] Empty state: show a themed message like *"No treasure found."* when no products match.
- [ ] Render the **Featured** section from one chosen product in the array.
- [ ] Make the "Browse by Use" headings set the category filter and scroll to the catalog.

**Done when:** every filter, search, and sort works correctly alone and in combination, with no console errors.

---

## 7. Phase 5: Product Detail and Cart

### 5.1 Product Detail Modal
- [ ] Click **Details** to open a modal with a large image, full specs, description, and **Add to Heist**.
- [ ] Close with an X button, a click on the backdrop, and the `Esc` key.

### 5.2 Cart ("Heist Bag")
- [ ] `addToCart(id)` adds the item, or increases the quantity if it already exists.
- [ ] `removeFromCart(id)` removes the item.
- [ ] `changeQty(id, delta)` with a minimum quantity of 1.
- [ ] `renderCart()` draws items, per-item subtotal, and the **total price**.
- [ ] Update the navbar badge with the total item count.
- [ ] Slide-in panel from the right, opened by the cart icon and closed by X or backdrop.
- [ ] Empty cart message: *"Your bag is empty."*
- [ ] No checkout button. The cart only displays the total. (Optional: a harmless **Clear Bag** button.)

**Done when:** a user can add, change, and remove items and always see a correct total and badge count.

---

## 8. Phase 6: Polish

**Animations (CSS only)**
- [ ] Slide-in on scroll (use `IntersectionObserver`, which is built into the browser and counts as vanilla JS).
- [ ] Hover pop on cards and buttons.
- [ ] Title flicker on load.
- [ ] Add `@media (prefers-reduced-motion: reduce)` to turn animations off.

**Responsive**
- [ ] Desktop (`≥ 1024px`): full layout, 3-column grid.
- [ ] Tablet (`600–1023px`): 2-column grid, smaller headline.
- [ ] Mobile (`< 600px`): 1 column, hamburger menu, reduced tilt, simpler hero diagonal.
- [ ] Filters collapse into a toggle panel on mobile.

**Accessibility**
- [ ] `alt` text on all images.
- [ ] `aria-label` on ransom-note titles and icon buttons.
- [ ] Visible gold `:focus` outline.
- [ ] Check contrast of text on busy backgrounds and add dark overlays where needed.

**Performance**
- [ ] `loading="lazy"` on images below the fold.
- [ ] Compress images.

---

## 9. Phase 7: QA and Submission

### Test Checklist

| Area | Test | Pass |
|---|---|---|
| Navigation | All nav links scroll to the right section | ☐ |
| Search | Typing a name or brand updates results instantly | ☐ |
| Filter | Each filter works alone and combined | ☐ |
| Sort | All 3 sort options order correctly | ☐ |
| Empty state | No-match message appears | ☐ |
| Detail | Modal opens and closes (X, backdrop, Esc) | ☐ |
| Cart add | Adding the same item twice increases quantity | ☐ |
| Cart edit | +/− and remove work, total updates | ☐ |
| Badge | Navbar count matches cart | ☐ |
| Responsive | Checked at 360px, 768px, 1280px | ☐ |
| Browsers | Chrome, Edge, Firefox (Safari if available) | ☐ |
| Console | No errors or warnings | ☐ |
| Theme | Matches `design.md` palette and style | ☐ |
| Rules | No library, no CDN, no backend, no payment | ☐ |

### Final Tasks
- [ ] Clean code: remove unused CSS/JS and `console.log` calls, and add short comments.
- [ ] Verify only original or royalty-free assets are used (no official Persona 5 art or logos).
- [ ] Write a short `README.md` (what it is, how to open it, features, credits for images).
- [ ] Zip the `ambatech/` folder (or push to GitHub, optionally publish with GitHub Pages).

---

## 10. Definition of Done

The project is complete when:
1. All **MVP features** in `prd.md` section 5.1 work.
2. The visual style follows `design.md` (palette, diagonal layout, speech bubbles, ransom titles, gold dividers).
3. It works on mobile and desktop with no console errors.
4. It uses only HTML, CSS, and JavaScript, with no libraries, payment, or database.

---

## 11. Optional Extras (only if time remains)

Pick these in order of value-for-effort:
1. **Wishlist ("Treasure")** is a heart toggle with a counter, kept in memory.
2. **Budget Finder** is a slider linked to the price filter.
3. **Compare (2 laptops)** is a side-by-side modal.

---

## 12. Risk Control During Build

| Risk | What to do |
|---|---|
| Spending too long on the theme | Time-box Phase 2 to 1.5 days and reuse the same components everywhere |
| Jagged bubbles look broken | Start with a simple rotated white box, then upgrade the `clip-path` |
| Code becomes messy | Keep functions small: one for state, one for render, one for events |
| Running out of time | Skip Phase 11 extras, and keep the MVP polished instead |

---

*Document owner: Ambatech Team*