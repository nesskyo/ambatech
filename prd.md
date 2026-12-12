# PRD: Ambatech

**Version:** 1.1
**Status:** Draft (Assignment Project)
**Type:** Static Web App (Frontend only, no backend)

---

## 1. Overview

**Ambatech** is an online laptop store concept made for university students. Students can browse and compare laptops that fit their study budget. The look and feel is inspired by the **Persona 5** aesthetic: bold red, black, and white, sharp angles, and a "phantom thief" attitude.

**Tagline:** *"Steal the Best Deal."*

> This is an **assignment project**. It is a simple frontend demo only. There is **no payment, no database, no backend, and no login**.

## 2. Problem & Goal

**Problem:** Students often struggle to pick a laptop. Most stores feel generic and overwhelming.

**Goal:** A simple, fun, easy-to-use laptop catalog where students can find the right laptop quickly.

**Success Criteria:**
- User can find a laptop and add it to the cart in 3 clicks or fewer.
- Works well on mobile and desktop.
- Consistent Persona 5 theme across all pages.

## 3. Target Audience

University students (age 17–25).

| Persona | Needs |
|---|---|
| **Rina, 19, Freshman (Design)** | Powerful laptop for design software, stylish look |
| **Budi, 21, Junior (Informatics)** | Good CPU/RAM for coding, reasonable price |
| **Sari, 20, Sophomore (Economics)** | Cheap, light, long battery for daily classes |

## 4. Design & Theme (Persona 5 Style)

> Inspired by the Persona 5 art style. Use **original** assets only. Do not copy official logos, characters, or artwork.

**Color Palette**
| Name | Hex | Use |
|---|---|---|
| Phantom Red | `#E60012` | Primary, buttons, accents |
| Shadow Black | `#0A0A0A` | Background, text |
| Cream White | `#F5F5F0` | Text, cards |
| Deep Crimson | `#8B0000` | Hover, shadows |

**Style Guidelines**
- **Layout:** Angled sections (`clip-path`, `skew`), diagonal dividers, overlapping layers.
- **Typography:** Bold, italic, uppercase headings with slight rotation. Fallback fonts like `Impact`, `Arial Black`, `sans-serif`.
- **Cards:** Product cards look like "calling cards" with a jagged border and red/black offset shadow.
- **Buttons:** Skewed parallelogram shape, red with black border, pop effect on hover.
- **Background:** Black with red halftone dots (CSS `radial-gradient`) and diagonal stripes.
- **Motion (CSS only):** Slide-in, hover pop, subtle flicker on titles.
- **Copywriting tone:** Playful, e.g. *"Take Your Laptop"*, *"Add to Heist"* (cart).

## 5. Features

### 5.1 MVP (Must Have)
| # | Feature | Description |
|---|---|---|
| 1 | **Home / Hero** | Banner with tagline, "Shop Now" button, featured laptops |
| 2 | **Product Catalog** | Grid of laptops (image, name, price, key specs) |
| 3 | **Search** | Search by name or brand |
| 4 | **Filter** | By brand, price range, RAM, and use (Study / Coding / Design / Gaming) |
| 5 | **Sort** | Price low→high, high→low, name A→Z |
| 6 | **Product Detail** | Modal with full specs and description |
| 7 | **Cart ("Heist Bag")** | Add, remove, change quantity, and see total price (display only) |
| 8 | **Responsive Design** | Mobile, tablet, desktop |

### 5.2 Nice to Have (Optional)
| # | Feature | Description |
|---|---|---|
| 1 | **Wishlist ("Treasure")** | Mark favorite laptops |
| 2 | **Compare** | Compare 2 laptops side by side |
| 3 | **Budget Finder** | Slider that shows laptops under a chosen budget |

### 5.3 Out of Scope
- Payment gateway or checkout
- Database or backend server
- User login / registration
- Order tracking
- Admin dashboard

## 6. User Flow

```
Home → Browse / Search / Filter → Product Detail → Add to Cart → View Cart (total price)
```

## 7. Pages & Sections

1. **Header:** Logo, search bar, cart icon with counter
2. **Hero:** Tagline, CTA button, angled red/black background
3. **Featured / Best Deals:** 3–4 highlighted laptops
4. **Catalog:** Filter sidebar + product grid
5. **Product Detail:** Modal with specs
6. **Cart:** Slide-in panel with item list and total
7. **Footer:** About, contact, social links

## 8. Technical Requirements

**Stack (strictly no libraries or frameworks):**
- **HTML5:** semantic markup
- **CSS3 (Vanilla):** Flexbox, Grid, CSS variables, media queries, animations
- **JavaScript (Vanilla ES6+):** DOM manipulation, array methods (`filter`, `sort`, `map`)

**Do NOT use:** React, Vue, Bootstrap, Tailwind, jQuery, any CDN library, any backend, or any database.

**Data**
- Product data is a hard-coded array in a local `products.js` file.
- The cart lives in JavaScript memory only (it resets on page refresh). This is fine for an assignment demo.

**Product Data Model**
```js
{
  id: 1,
  name: "Ambatech Air 14",
  brand: "Acer",
  price: 8500000,        // IDR
  ram: 8,                // GB
  storage: "512GB SSD",
  cpu: "Intel Core i5",
  screen: "14 inch",
  category: "study",     // study | coding | design | gaming
  image: "assets/img/laptop1.jpg",
  description: "Light and fast for daily classes."
}
```

**Folder Structure**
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

**Browser Support:** Latest Chrome, Edge, Firefox, Safari.

## 9. Non-Functional Requirements

- **Performance:** Compressed images with `loading="lazy"`.
- **Accessibility:** Good color contrast, alt text on images, keyboard-friendly buttons.
- **Code Quality:** Clean, commented, reusable functions, consistent naming.
- **Currency:** Display in Rupiah using `Intl.NumberFormat('id-ID')`.

## 10. Milestones

| Phase | Task | Estimate |
|---|---|---|
| 1 | Setup structure, color variables, base layout | 1 day |
| 2 | Persona 5 styling (hero, cards, buttons) | 2 days |
| 3 | Catalog, search, filter, sort | 2 days |
| 4 | Product detail + cart | 1–2 days |
| 5 | Responsive polish & testing | 1 day |

## 11. Risks

| Risk | Mitigation |
|---|---|
| Theme too busy, hurting usability | Keep strong contrast and clear spacing |
| Copyright issues with Persona 5 assets | Use only original design inspired by the style |
| Cart resets on refresh | Acceptable for an assignment demo |

---

*Document owner: Ambatech Team*