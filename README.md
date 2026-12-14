# Kaaya | Kerala Banana Chips

An interactive, scroll-animated product showcase and storefront for **Kaaya Kerala Banana Chips**, built with React, TypeScript, Vite, Tailwind CSS, GSAP ScrollTrigger, and Lenis.

## Features Implemented

- **Fixed Brand Header (`src/components/Header.tsx`):** Forest-green (`#1B331F`) navigation bar with the Kaaya logo, smooth-scroll links (`How it's made`, `Shop`, `Meet Kunju`), responsive mobile drawer, and a live `Cart` pill badge.
- **Scroll-Scrubbed Hero Canvas (`src/components/HeroCanvasSection.tsx`):** Pinned `100vh` HTML `<canvas>` inside a `300vh` scroll container that scrubs **106 WebP frames** (`src/assets/frames/section-1/`) via GSAP `ScrollTrigger` + `Lenis`, revealing the `"Kerala's golden crunch."` headline, CTAs, and `packet-yellow.png` dropping smoothly from top to center as Kunju pulls the rope.
- **Shop Section — "Pick your crunch" (`src/components/ShopSection.tsx`):** 4-column product grid (`Classic Salted`, `Malabar Pepper`, `Sharkara Varatti`, `Kanthari Chilli`) with `150 g` / `400 g` weight toggles, dynamic pricing, and `Add to cart` feedback.
- **Slide-Over Cart Drawer (`src/components/CartDrawer.tsx`):** Live item management (`+` / `-` quantity, remove), subtotal calculation, and a `₹499` free-shipping progress bar.
- **Meet Kunju Section (`src/components/MeetKunjuSection.tsx`):** Two-column character bio with custom SVG trait icons (`Variety`, `Hometown`, `Height`, `Favourite Flavour`) and a left media slot ready for a looping `videoSrc` (with mute/unmute toggle).

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation & Smooth Scroll:** GSAP (`ScrollTrigger`) + Lenis
- **Icons:** Lucide React

## Project Structure

```text
kaaya-banana/
├── docs/
│   └── ARCHITECTURE.md        # Detailed component & canvas-scroll docs
├── public/
├── src/
│   ├── assets/
│   │   ├── frames/section-1/  # 106 extracted WebP frames for Hero canvas
│   │   ├── images/            # Logos, mascot, and 4 packet PNGs
│   │   └── videos/            # Source & reference MP4 clips
│   ├── components/
│   │   ├── CartDrawer.tsx
│   │   ├── Header.tsx
│   │   ├── HeroCanvasSection.tsx
│   │   ├── MeetKunjuSection.tsx
│   │   └── ShopSection.tsx
│   ├── data/
│   │   └── products.ts        # Flavour catalog, weights, and pricing
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

Run all commands inside `kaaya-banana/`:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Run ESLint
npm run lint
```

## Documentation

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for details on the HTML `<canvas>` frame-scrubbing pipeline, GSAP + Lenis setup, cart state, and adding future sections/videos.
