# Kaaya Banana — Architecture & Implementation Docs

## 1. Scroll-Scrubbed Canvas Architecture (`HeroCanvasSection.tsx`)

Instead of scrubbing an HTML `<video>` element's `currentTime` (which causes frame-seek stutter due to MP4 inter-frame compression), the Hero section renders pre-extracted `.webp` frames onto an HTML `<canvas>`:

1. **Frame Loading:** All frames in `src/assets/frames/section-1/` (`frame_0001.webp` – `frame_0106.webp`, `1280×720`, `1.88 MB` total) are imported via Vite's `import.meta.glob` and preloaded into `HTMLImageElement[]`. Frame `0` draws immediately on load.
2. **HiDPI `object-cover` Rendering:** `drawCoverFrame()` scales the canvas by `Math.min(window.devicePixelRatio || 1, 2)` and computes cover-fit dimensions so the 16:9 scene fills any desktop or mobile screen without distortion.
3. **GSAP + Lenis Synchronization (`App.tsx`):**
   - `Lenis` provides smooth wheel inertia and emits `ScrollTrigger.update` on scroll.
   - `gsap.ticker` drives `lenis.raf(time * 1000)` with `lagSmoothing(0)` so scroll progress and GSAP timelines stay locked together.
4. **Hero Timeline (`0% → 100%` of `300vh`):**
   - `0% → 68%`: Scrubs `frame` index from `0` to `105` as Kunju walks in, grabs the rope, and holds up the chip.
   - `50% → 82%`: Fades in the readability gradient scrim and left headline/CTA block (`copyRef`).
   - `56% → 82%`: Reveals `packet-yellow.png` (`packetRef`) from hidden (`opacity: 0, yPercent: -160`) above the stage, dropping smoothly downward (`yPercent: 0`, `power3.out`) and standing steady in the center from `82% → 100%`.

## 2. Storefront & Cart State (`App.tsx`, `products.ts`, `ShopSection.tsx`, `CartDrawer.tsx`)

- Product definitions, pack weights (`150 g` | `400 g`), prices, and `FREE_SHIPPING_THRESHOLD` (`499`) live in `src/data/products.ts`.
- Cart items are keyed by `${product.id}-${weight}` in `App.tsx`, allowing the same flavour in different pack sizes to be tracked independently.
- `Header` receives `cartCount` and `onCartClick` to open `CartDrawer`.

## 3. Swapping in the Kunju Looping Video (`MeetKunjuSection.tsx`)

`MeetKunjuSection` currently displays `src/assets/images/kunju-mascot.png` on the left column. Once your Kunju video is ready, pass `videoSrc` in `src/App.tsx`:

```tsx
import kunjuVideo from './assets/videos/section_final/section-4.mp4'

<MeetKunjuSection videoSrc={kunjuVideo} />
```

When `videoSrc` is provided, the component automatically switches to a continuous `<video autoPlay loop muted playsInline>` with a bottom-left mute/unmute toggle button.

## 4. Extracting Frames for Future Sections

When adding a new scroll-scrubbed section (e.g., Section 2 — *"How it's made"*):
1. Export frames from the `.mp4` into `src/assets/frames/section-2/` as `frame_0001.webp`, `frame_0002.webp`, etc. (target width `1280px`, WebP quality `~80`).
2. Follow the same `import.meta.glob` + `drawCoverFrame()` + GSAP `ScrollTrigger` pattern used in `src/components/HeroCanvasSection.tsx`.
