# 🐍 Slytherin Theme Reference – Web App Style Guide (Updated)

## 🧙 Overview
Drawing directly from the **live Slytherin collection** on Wizarding World:contentReference[oaicite:1]{index=1}, this refreshed guide captures the house’s **emerald sophistication**, **polished silver ambition**, and the serpentine patterns visible in the hero section.  
It’s designed for modern web apps, with open‑source fonts and colours that evoke the scales and shadows seen on the official page, while still being free of any proprietary assets.

---

## 🎨 Colour Palette

| Role | Hex | RGB | Notes |
|------|------|------|------|
| **Primary Background** | `#07110F` | rgb(7, 17, 15) | Deep, almost black green inspired by the page’s dark hero backdrop:contentReference[oaicite:2]{index=2} |
| **Slytherin Green** | `#11472B` | rgb(17, 71, 43) | Rich emerald hue reflecting the scales in the hero image:contentReference[oaicite:3]{index=3} |
| **Silver Accent** | `#A7A7A7` | rgb(167, 167, 167) | Soft metallic tone for borders, icons and subtle highlights |
| **Card Background** | `#0B2A1C` | rgb(11, 42, 28) | Slightly lighter green-black for panels and content surfaces |
| **Text – Light** | `#E7ECE8` | rgb(231, 236, 232) | Gentle off‑white for readable body text on dark backgrounds |
| **Text – White** | `#FFFFFF` | rgb(255, 255, 255) | Reserved for headings or call‑out text |
| **Hover / Highlight** | `#53C37D` | rgb(83, 195, 125) | Vivid jade for active states; echoes the bright green glints on scales |
| **Banner Red** | `#D34D48` | rgb(211, 77, 72) | Carried over from the universal Wizarding World announcement bar |

> **Tip:** Use textured overlays—like subtle snake scales or marbled green—to add depth. Reserve the jade highlight for interactive elements to keep the interface restrained yet responsive.

---

## ✍️ Typography

| Element | Recommended Font | Source / Licence | Comments |
|----------|-----------------|------------------|---------|
| **Main Headings** | `Cinzel Decorative` | Google Fonts | Its sharp serifs mirror the angular Slytherin crest |
| **Body Text** | `EB Garamond` | Google Fonts | A refined serif that feels both classic and academic |
| **Buttons / Labels** | `IM Fell English SC` | Google Fonts | Historic small‑caps style for labels and calls‑to‑action |
| **Fallbacks** | `Georgia, Times, serif` | System fonts | Safe serif stack for maximum compatibility |

**Import Example:**
```css
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=EB+Garamond:wght@400;600&family=IM+Fell+English+SC&display=swap');
