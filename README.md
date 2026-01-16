# Balaji Snacks | 3D Scrollytelling E-Commerce Platform

A premium, production-ready scrollytelling experience showcasing Balaji Snacks products through cinematic scroll-driven animations powered by HTML5 Canvas.

## 🌐 Live Demo

**[View Live Demo →](https://balaji-chips-3d-sample.voidcraftr.com/)**

## ✨ Features

- **🎬 Antigravity Animation**: 200-frame HD (1080p) image sequence rendered on Canvas
- **📜 Scroll-Driven Storytelling**: Smooth, cinematic product reveal controlled by scroll progress
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **⚡ Performance Optimized**: Progressive image loading with instant first-frame render
- **🎨 Modern UI/UX**: Glassmorphism, drop shadows, and premium design aesthetics
- **📦 Static Export Ready**: Built with Next.js static export for easy deployment

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Rendering**: HTML5 Canvas (high-DPI support)
- **Font**: Google Fonts (Outfit)
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd balaji-chips
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The static export will be generated in the `out/` directory.

## 📁 Project Structure

```
balaji-chips/
├── app/
│   ├── layout.tsx          # Root layout with Outfit font
│   ├── page.tsx            # Main page orchestrator
│   └── globals.css         # Global styles & Tailwind config
├── components/
│   ├── Navbar.tsx          # Fixed navigation with glassmorphism
│   ├── Footer.tsx          # Footer with brand links
│   ├── ProductVisualScroll.tsx   # Canvas-based frame renderer
│   └── ProductTextOverlays.tsx   # Scroll-triggered text animations
├── data/
│   └── products.ts         # Centralized product data layer
├── public/
│   └── images/
│       └── cream_onion_1080p/   # 200 HD product frames
└── ...
```

## 🎨 Customization

### Adding New Products

Edit `data/products.ts` to add new product configurations:

```typescript
{
  id: "new-product",
  name: "PRODUCT NAME",
  folderPath: "/images/new_product",
  totalFrames: 200,
  themeColor: "#yourcolor",
  gradient: "linear-gradient(...)",
  // ... more fields
}
```

### Adjusting Animation

Modify scroll ranges in `components/ProductTextOverlays.tsx`:

```tsx
<OverlaySection progress={scrollYProgress} range={[0.3, 0.45]}>
```

## 🎯 Key Components

### ProductVisualScroll
- Loads 200 HD frames progressively
- Renders first frame immediately for instant UX
- Maps scroll progress (0-1) to frame index
- Supports high-DPI displays (Retina)

### ProductTextOverlays
- 4 scroll-triggered text sections
- Fade-in/fade-out animations
- Responsive typography (mobile/desktop)
- Dynamic color contrast

## 📄 License

This project is built for demonstration purposes.

## 👨‍💻 Crafted by [VoidCraftr](https://voidcraftr.com)

Built with ❤️ using modern web technologies.

---

**Note**: This is a static export Next.js application optimized for performance and scalability.
