# Design Guide: Ambatech

**Reference:** `Main.png` (Persona 5 Royal fan landing page)
**Goal:** Reuse the *visual language* of the reference for a student laptop store, using plain HTML, CSS, and JS.

> The reference uses official Persona 5 artwork, logos, and characters. For Ambatech, **do not reuse those assets**. Copy the *style* only (colors, shapes, layout, typography feel) and use original or royalty-free images.

---

## 1. Design Summary

| Aspect | What the reference does | How Ambatech applies it |
|---|---|---|
| Mood | Rebellious, loud, comic-book, "phantom thief" | Student-friendly, bold, playful deal-hunting |
| Colors | Red, black, white, with gold accents | Same palette |
| Shapes | Diagonal cuts, jagged speech bubbles, tilted images | Diagonal sections, jagged cards, skewed buttons |
| Typography | Italic bold headlines, "ransom note" section titles | Same, with a readable body font |
| Background | Black city skyline silhouettes + red dots | CSS dot pattern + simple skyline shapes (CSS/SVG) |
| Dividers | Thick gold line between sections | Same |

---

## 2. Color Palette

Taken from the reference.

| Token | Hex | Where it appears in the reference | Ambatech use |
|---|---|---|---|
| `--red` | `#E60012` | Hero diagonal, nav links, "Available Now!" button | Primary buttons, accents, nav |
| `--black` | `#0A0A0A` | Backgrounds, nav bar, footer | Main background |
| `--white` | `#FFFFFF` | Speech bubbles, titles, body text | Text, cards |
| `--gold` | `#E3B93C` | Section divider lines, image frame border | Dividers, borders, highlights |
| `--maroon` | `#5A0000` | Features section background | Alternate section background (specs/deals) |
| `--gray` | `#8A8A8A` | City skyline, character card | Secondary surfaces, muted text |
| `--sky` | `#4FB3F6` | "About" section sky gradient | Optional accent for one section |

```css
:root {
  --red: #E60012;
  --black: #0A0A0A;
  --white: #FFFFFF;
  --gold: #E3B93C;
  --maroon: #5A0000;
  --gray: #8A8A8A;
  --sky: #4FB3F6;
}
```

---

## 3. Typography

| Use | Style | Suggested font stack (no libraries) |
|---|---|---|
| Hero headline | Huge, **bold italic**, white with black outline/shadow, rotated slightly | `Impact, "Arial Black", sans-serif` |
| Section titles | "Ransom note" look: each letter in a small box, alternating black/white, random tilt | Same stack, styled with JS-generated `<span>` per letter |
| Subtitles / small rotated text | Uppercase, letter-spaced, rotated | `"Arial Black", sans-serif` |
| Body text | Clean, readable, white on dark | `Arial, Helvetica, sans-serif` |
| Nav links | Bold, red | `"Arial Black", sans-serif` |

**Rules**
- Headlines: uppercase or mixed case, italic, bold.
- Body text must stay horizontal and easy to read (no rotation).
- Keep line length short (max ~70 characters).

**Ransom-note title (vanilla JS idea)**
```js
// Turns <h2 class="ransom">Features</h2> into boxed letters
document.querySelectorAll('.ransom').forEach(el => {
  el.innerHTML = [...el.textContent].map((ch, i) =>
    `<span class="${i % 2 ? 'dark' : 'light'}" style="--r:${(Math.random()*10-5).toFixed(1)}deg">${ch}</span>`
  ).join('');
});
```
```css
.ransom span {
  display: inline-block;
  padding: 0 4px;
  margin: 0 1px;
  transform: rotate(var(--r));
  font-family: Impact, "Arial Black", sans-serif;
}
.ransom .light { background: var(--white); color: var(--black); }
.ransom .dark  { background: var(--black); color: var(--white); border: 1px solid var(--white); }
```

---

## 4. Layout & Sections

The reference is a long single page with clearly separated sections. Ambatech follows the same rhythm.

| # | Reference section | Look | Ambatech section |
|---|---|---|---|
| 1 | **Navbar** | Black bar, small logo left, red bold links right | Logo, links (Home, Shop, Deals, Contact), search, cart icon |
| 2 | **Hero** | Red/black diagonal split, giant italic headline, small paragraph, red CTA | Headline *"Steal the Best Deal"*, short text, **Shop Now** button |
| 3 | **About the Game** | Skyline background, white jagged speech bubbles | **Why Ambatech?** Speech bubbles with student-friendly selling points |
| 4 | **Gameplay** | Dark skyline, text + 3 tilted images per row | **Browse by Use:** Study / Coding / Design, each with 3 tilted laptop images |
| 5 | **Features** | Maroon bg, gold-framed big image, label/value info list | **Featured Laptop:** gold-framed image + specs list |
| 6 | **Characters** | Carousel with arrows, name title, big image, speech bubble | **Product Catalog / Carousel:** laptop name, image, speech bubble description |
| 7 | **Testimonials** | Avatar + name + speech bubble | **Student Reviews** |
| 8 | **Footer** | Black, gold top line, contact, location, round social icons | Same |

**Section dividers:** a `6px` solid `--gold` line between every section.

```css
section { border-top: 6px solid var(--gold); position: relative; }
```

**Container:** max-width `1200px`, centered, with `24px` side padding on mobile.

---

## 5. Components

### 5.1 Navbar
- Background `--black`, height ~`56px`, sticky at the top.
- Logo on the left, links on the right in `--red`, bold.
- Hover: link turns white and tilts slightly (`rotate(-3deg)`).
- Cart icon shows a small red counter badge.

### 5.2 Hero
- Two layers: red diagonal shape over black, made with `clip-path`.
- Headline: very large, italic, white, with black text-shadow outline, rotated about `-8deg`.
- Small supporting paragraph in the lower right.
- CTA button in red.

```css
.hero { background: var(--black); min-height: 70vh; position: relative; overflow: hidden; }
.hero::before {
  content: ""; position: absolute; inset: 0;
  background: var(--red);
  clip-path: polygon(0 0, 70% 0, 35% 100%, 0 100%);
}
.hero h1 {
  font: italic 900 clamp(2.5rem, 8vw, 6rem) Impact, "Arial Black", sans-serif;
  color: var(--white);
  text-shadow: 3px 3px 0 var(--black), -2px -2px 0 var(--black);
  transform: rotate(-8deg);
}
```

### 5.3 Button (CTA)
- Red background, white bold text, black border, slightly skewed.
- Hover: scale up and a black offset shadow.

```css
.btn {
  background: var(--red); color: var(--white);
  border: 3px solid var(--black);
  padding: 12px 28px;
  font: 900 1rem "Arial Black", sans-serif;
  transform: skewX(-10deg);
  cursor: pointer;
  transition: transform .15s, box-shadow .15s;
}
.btn:hover { transform: skewX(-10deg) scale(1.08); box-shadow: 5px 5px 0 var(--black); }
```

### 5.4 Speech Bubble (signature element)
- White background, thick black border, jagged edges, and a pointed tail.
- Black bold text inside. A small name tag sits at the bubble corner.
- Used for: About points, product descriptions, and testimonials.

```css
.bubble {
  background: var(--white); color: var(--black);
  padding: 20px 28px; font-weight: 700;
  clip-path: polygon(0 5%, 4% 0, 30% 4%, 60% 0, 100% 6%, 96% 50%, 100% 94%, 70% 100%, 35% 96%, 0 100%, 3% 50%);
  filter: drop-shadow(4px 4px 0 var(--black));
}
```
*(Tail can be added with a `::after` triangle using `clip-path`.)*

### 5.5 Tilted Image Card
- Images rotated randomly between `-4deg` and `4deg`.
- Cut corner via `clip-path`, thin white border, and a small icon tag in the top-left corner.
- Hover: straighten (`rotate(0)`) and zoom slightly.

### 5.6 Gold Frame (featured image)
- `6px` solid `--gold` border, image inside, slight torn/diagonal cut at the bottom.
- Next to it: a **label / value** spec list in white on `--maroon`.

| Label (bold) | Value |
|---|---|
| Brand | Acer |
| CPU | Intel Core i5 |
| RAM | 8 GB |
| Storage | 512GB SSD |
| Price | Rp 8.500.000 |

### 5.7 Carousel (Catalog highlight)
- Gray card (`--gray`) over a skyline background.
- Big laptop image centered, product name as title at the top.
- Gold curved arrows left and right (use `‹` `›` or inline SVG).
- Speech bubble at the bottom with the short description.
- Built with vanilla JS: keep an `index`, and update the DOM on arrow click.

### 5.8 Testimonial Item
- Circle avatar, name in ransom-note style, speech bubble with the review.
- Stack vertically, and alternate the tilt direction.

### 5.9 Footer
- Black background, gold top border.
- Three columns: **Contact**, **Location**, **Social icons** (round icons).
- Bottom line: *Privacy Policy | Terms of Service | Copyright*.

---

## 6. Backgrounds & Effects

| Effect | How to build it (no libraries) |
|---|---|
| Red halftone dots | `background-image: radial-gradient(var(--red) 2px, transparent 2px); background-size: 28px 28px;` |
| City skyline silhouette | Inline SVG or `clip-path: polygon()` with building shapes, in black and gray |
| Clouds | Gray rounded blobs using `border-radius` or SVG |
| Sky gradient (About section) | `linear-gradient(var(--sky), #E8F4FF)` fading into the skyline |
| Diagonal sections | `clip-path: polygon(0 0, 100% 5%, 100% 100%, 0 95%)` |

**Animations (CSS only)**
- Section entrance: slide in from the side (`@keyframes slideIn`).
- Hover pop on cards and buttons.
- Title flicker: quick opacity blink on load.
- Keep animations under `0.4s` and respect `prefers-reduced-motion`.

---

## 7. Spacing & Sizing

| Item | Value |
|---|---|
| Section padding | `64px` top and bottom (`32px` on mobile) |
| Grid gap | `24px` |
| Border width | `3px` (components), `6px` (dividers, gold frame) |
| Border radius | `0` (sharp edges are part of the style) |
| Shadow | Hard offset, no blur: `4px 4px 0 var(--black)` |

---

## 8. Responsive Behavior

| Breakpoint | Changes |
|---|---|
| `≥ 1024px` (desktop) | Full layout, 3-column image rows, side-by-side Features |
| `600px – 1023px` (tablet) | 2-column grids, smaller headline |
| `< 600px` (mobile) | 1 column, hamburger menu, reduced tilt, hero diagonal becomes top-bottom split |

Use `clamp()` for font sizes and `min()`/`max()` for widths.

---

## 9. Assets Checklist

- [ ] Ambatech logo (original, red/black)
- [ ] Hero background art (CSS shapes are enough)
- [ ] Laptop product images (royalty-free or own photos)
- [ ] Skyline SVG (original or simple CSS)
- [ ] Student avatars (placeholder or royalty-free)
- [ ] Social icons (inline SVG)

---

## 10. Accessibility Notes

- Keep contrast high: white on black, black on white.
- Never put body text over busy images without a dark overlay.
- Ransom-note titles need an `aria-label` with the full title, since the letters are split into spans.
- Buttons and arrows must be keyboard-focusable with a visible gold outline on `:focus`.
- Provide `alt` text on every image.

---

*Document owner: Ambatech Team*