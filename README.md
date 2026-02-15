# Agency — Our Expertise Section

Interactive service section built with React + Vite, matching the provided Figma design.

## Features

- **Animated background blobs** — 4 colour blobs in continuous motion (position + rotation loop at 0.2 × 60fps)
- **Momentum scroll** — intercepted wheel events with lerp easing (`ease = 0.085`) for speed-graph dynamics
- **Scroll reveal** — `IntersectionObserver`-driven fade + slide-up on each section element
- **Hover interactions** per service row:
  - Accent rectangle scales in from the right (`scaleX 0→1`, expo ease)
  - Text colour changes white → per-service accent colour
  - Floating image appears with spring overshoot (`cubic-bezier(0.34, 1.56, 0.64, 1)`)
  - Image smoothly follows cursor via lerp RAF loop
  - Custom cursor ring replaces system cursor

## Project Structure

```
expertise-agency/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  # React root entry
    ├── App.jsx                   # Momentum scroll + page layout
    ├── index.css                 # Global resets + keyframes
    ├── data/
    │   └── services.js           # Service data (label, color, image, rotation)
    └── components/
        ├── Blob.jsx              # Animated colour blob
        ├── RevealOnScroll.jsx    # IntersectionObserver fade-in wrapper
        ├── ServiceRow.jsx        # Single service row with all hover logic
        └── ExpertiseSection.jsx  # Full section (blobs + header + rows)
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customisation

- **Services** — edit `src/data/services.js` to change labels, colours, images, or card rotation
- **Blob speed** — change the `SPEED` constant in `src/components/Blob.jsx` (default `0.2`)
- **Scroll easing** — change `EASE` in `src/App.jsx` (lower = more momentum, higher = snappier)
- **Hover timing** — tweak `cubic-bezier` values in `src/components/ServiceRow.jsx`
