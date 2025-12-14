# 🎨 Master Design Specification (For AI Replication)

If you are an AI or Developer trying to replicate this design, follow these strict specifications. **Do not deviate** from the class structures defined below.

## 1. Global Theme Tokens

Use these exact Tailwind configurations in your `tailwind.config.js` or CSS variables.

*   **Background Base:** `bg-zinc-950` (#09090b) - Deep dark, not pure black.
*   **Card Background:** `bg-zinc-900/40` or `bg-card/40` with `backdrop-blur-md`.
*   **Border Color:** `border-white/10` (10% opacity white) for subtle separation.
*   **Primary Color:** `text-white` or `bg-white` (High contrast).
*   **Secondary Text:** `text-zinc-400` or `text-muted-foreground`.
*   **Font Family:** 
    *   Headings/Body: **Inter** (`font-sans`).
    *   Code/Tech: **JetBrains Mono** (`font-mono`).

---

## 2. The "Floating Dynamic Island" Navbar (CRITICAL)

The navbar is **NOT** a standard sticky header. It is a floating element that reacts to scroll.

### Architecture
You must use a **Pointer-Events Passthrough** wrapper to ensure the empty space around the floating nav allows clicks to pass through to the page behind it.

**Structure:**
```tsx
// Wrapper: Fixed full width, but ignores clicks
<div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 pointer-events-none">
  
  // Navbar: Captures clicks, has the visual styles
  <nav className={`
      pointer-events-auto
      w-full max-w-5xl 
      rounded-2xl 
      border border-white/10
      backdrop-blur-xl
      transition-all duration-500 ease-in-out
      flex items-center justify-between
      px-4 py-2 md:px-6 md:py-3
      ${scrolled ? 'bg-background/80 shadow-lg translate-y-0' : 'bg-background/60 translate-y-2'}
  `}>
      {/* Content */}
  </nav>
</div>
```

### Scroll Logic (React State)
The navbar appearance changes based on the `scrolled` state.
1.  **Initial State (`scrolled = false`):**
    *   `bg-background/60` (More transparent).
    *   `translate-y-2` (Pushed down slightly to look "floating").
    *   No shadow.
2.  **Scrolled State (`scrolled = true`):**
    *   Trigger: `window.scrollY > 20`.
    *   `bg-background/80` (Less transparent for readability).
    *   `translate-y-0` (Moves up slightly to lock into position).
    *   `shadow-xl` (Adds depth).

---

## 3. Component Design Patterns

### A. The "Glass" Card
Every major container (Feature cards, Form containers) uses this glassmorphism style.
*   **Classes:** `bg-card/40 backdrop-blur-xl border border-border/50 shadow-2xl rounded-xl`.
*   **Hover Effect:** `hover:border-primary/30 transition-all duration-300`.

### B. Bento Grid Layout
Used for feature showcases. It relies on CSS Grid with spans.
*   **Grid Container:** `grid grid-cols-1 md:grid-cols-3 gap-6`.
*   **Large Item:** `md:col-span-2` (Spans 2 columns).
*   **Tall Item:** `md:row-span-2` (Spans 2 rows).
*   **Visuals:** Use large, rotated icons in the background of cards with low opacity (`opacity-5`) for texture.

### C. Background Ambient Glow
Do not use a flat background. Use CSS gradients or `div` blobs to create atmosphere.
*   **Top Left Blob:** `bg-primary/5 rounded-full blur-[120px]`.
*   **Bottom Right Blob:** `bg-blue-500/5 rounded-full blur-[120px]`.

---

## 4. Typography & Detail Specs

### Text Hierarchy
1.  **H1 (Hero):** `text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60`.
2.  **H2 (Section):** `text-3xl font-bold tracking-tight`.
3.  **Subtitle:** `text-lg text-muted-foreground leading-relaxed`.
4.  **Badges:** `px-3 py-1 rounded-full text-xs font-mono border border-primary/20 bg-primary/10 text-primary`.

### Buttons
*   **Primary:** `bg-white text-black hover:bg-zinc-200 shadow-lg shadow-white/10`.
*   **Secondary/Outline:** `bg-transparent border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white`.
*   **Ghost:** `hover:bg-zinc-800/50`.

---

## 5. Animation Primitives (Tailwind Animate)

Use `tailwindcss-animate` logic for entry animations.
*   **Page Load:** `animate-in fade-in slide-in-from-bottom-4 duration-500`.
*   **Hover Micro-interactions:** `hover:-translate-y-1` on almost all clickable cards.

---

## 🚀 Copy-Paste Prompt for AI

**If you want another AI to build a website with this exact design, paste this prompt:**

> "Build a React website using Tailwind CSS. The design must be a pixel-perfect replica of the 'GitEase' Dark Mode aesthetic.
>
> **Design Requirements:**
> 1.  **Theme:** Deep dark mode (`bg-zinc-950`). Use `white/10` for all borders.
> 2.  **Navbar:** Implement a 'Floating Dynamic Island' navbar. It must be `fixed`, centered (`max-w-5xl`), `rounded-2xl`, and use a `backdrop-blur-xl` glass effect. It must have a scroll listener: when at the top, it is transparent and pushed down (`translate-y-2`); when scrolled, it becomes darker and moves up (`translate-y-0`).
> 3.  **Layout:** Use a Bento Grid (`grid-cols-3`) for features.
> 4.  **Cards:** Use `bg-zinc-900/40` with `backdrop-blur` and thin borders.
> 5.  **Typography:** Use Inter for text and JetBrains Mono for code.
> 6.  **Background:** Add subtle ambient color blobs (blur 120px) in the background.
>
> Please strictly follow the component structure where the Navbar is wrapped in a `pointer-events-none` container so it floats over content without blocking clicks on the sides."

---

## 🛠 Tech Stack

*   React 18
*   Tailwind CSS
*   Lucide React (Icons)
*   Vite
