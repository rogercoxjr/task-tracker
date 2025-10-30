# ⚡️ Hufflepuff Theme Reference – Web App Style Guide

## 🧙 Overview
This document recreates the **Hufflepuff collection** aesthetic from [HarryPotter.com](https://www.harrypotter.com/collections/hufflepuff) using safe, reusable equivalents.  
It captures the **gold-on-midnight** palette, **serif elegance**, and **parchment-inspired tones** of the Wizarding World brand — while remaining open-source friendly.

---

## 🎨 Color Palette

| Role | Hex | RGB | Notes |
|------|------|------|------|
| **Primary Background** | `#0A083A` | rgb(10, 8, 58) | Deep midnight blue – header/nav/footer base |
| **Primary Accent (Gold)** | `#ECB939` | rgb(236, 185, 57) | Hufflepuff gold, used for highlights & buttons |
| **Secondary Background** | `#A87628` | rgb(168, 118, 40) | Golden-brown parchment tone |
| **Text – Light** | `#FFF6DA` | rgb(255, 246, 218) | Body text on dark backgrounds |
| **Text – White** | `#FFFFFF` | rgb(255, 255, 255) | Used for large headings |
| **Border / Accent Dark** | `#3D2B1F` | rgb(61, 43, 31) | Used on cards and separators |
| **Hover / Highlight** | `#FFCF40` | rgb(255, 207, 64) | Button hover state or callout glow |
| **Error / Banner Red** | `#D34D48` | rgb(211, 77, 72) | Announcement or CTA banners |

> **Design Tip:** Pair the gold (`#ECB939`) and parchment (`#FFF6DA`) with a faint paper texture (3–5% opacity) for an aged scroll look.

---

## ✍️ Typography

| Element | Suggested Font | Source / License | Notes |
|----------|----------------|------------------|-------|
| **Main Headings / Titles** | `Cinzel Decorative` | Google Fonts | Roman-style capitals, elegant and magical |
| **Body Text** | `Cormorant Garamond` | Google Fonts | Bookish serif, similar to Adobe Caslon used on HP.com |
| **Buttons / Sub-Headers** | `IM Fell English SC` | Google Fonts | Small-caps historical serif; evokes Hogwarts-era vibe |
| **Fallbacks** | `Georgia, Times, serif` | System fonts | Safe serif fallback |

**Font Import Example:**
```css
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cormorant+Garamond:wght@400;600&family=IM+Fell+English+SC&display=swap');
