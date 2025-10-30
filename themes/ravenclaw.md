# 🦅 Ravenclaw Theme Reference – Web App Style Guide

## 🧙 Overview
This guide recreates the **Ravenclaw collection** aesthetic from [HarryPotter.com](https://www.harrypotter.com/collections/ravenclaw) with open-source assets.  
It channels the **cool blues**, **bronze accents**, and **intellectual charm** associated with Ravenclaw house, while avoiding proprietary styles.

---

## 🎨 Color Palette

| Role | Hex | RGB | Notes |
|------|------|------|------|
| **Primary Background** | `#0A083A` | rgb(10, 8, 58) | Midnight blue used for nav/header backgrounds |
| **Ravenclaw Blue** | `#1E3A70` | rgb(30, 58, 112) | Signature deep blue from the crest feathers |
| **Bronze Accent** | `#B48A2F` | rgb(180, 138, 47) | Metallic bronze/gold used on the house crest |
| **Card Background** | `#0D2E54` | rgb(13, 46, 84) | Darker slate-blue for content sections |
| **Text – Light** | `#E0E6F0` | rgb(224, 230, 240) | Soft off-white for body text on dark backgrounds |
| **Text – White** | `#FFFFFF` | rgb(255, 255, 255) | Headings and high-contrast areas |
| **Hover / Highlight** | `#FFCF40` | rgb(255, 207, 64) | Warm gold highlight for interactive elements |
| **Banner Red** | `#D34D48` | rgb(211, 77, 72) | Used in announcement bar across Wizarding World pages |

> **Tip:** Ravenclaw’s cool palette works best when balanced with subtle bronze highlights and ample negative space, evoking wisdom and clarity.

---

## ✍️ Typography

| Element | Recommended Font | Source / License | Comments |
|----------|-----------------|------------------|---------|
| **Main Headings** | `Cinzel Decorative` | Google Fonts | Elegant capitals echoing stone engraving |
| **Body Text** | `Cormorant Garamond` | Google Fonts | Literary serif reminiscent of printed spellbooks |
| **Buttons / Labels** | `IM Fell English SC` | Google Fonts | Small-caps historical serif for an academic tone |
| **Fallbacks** | `Georgia, Times, serif` | System fonts | Safe serif fallback stack |

**Import Example:**
```css
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cormorant+Garamond:wght@400;600&family=IM+Fell+English+SC&display=swap');
