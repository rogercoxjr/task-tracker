# 🦁 Gryffindor Theme Reference – Web App Style Guide

## 🧙 Overview
This guide distills the **Gryffindor collection** aesthetic from Wizarding World’s live page:contentReference[oaicite:1]{index=1} into an open‑source design system.  
It celebrates the house’s **courage**, **warmth**, and **chivalric heritage** with rich scarlet tones, burnished gold highlights, and textures reminiscent of a lion’s mane. The result is a vibrant, heroic theme suitable for modern web applications.

---

## 🎨 Colour Palette

| Role | Hex | RGB | Notes |
|------|------|------|------|
| **Primary Background** | `#3D0A0A` | rgb(61 , 10 , 10) | Deep burgundy inspired by the dark shadowed areas of the hero image:contentReference[oaicite:2]{index=2} |
| **Gryffindor Red** | `#7F0909` | rgb(127 , 9 , 9) | Bold scarlet drawn from the mane texture:contentReference[oaicite:3]{index=3} |
| **Gold Accent** | `#C49A3A` | rgb(196 , 154 , 58) | Warm, antique gold for borders, icons, and highlights |
| **Card Background** | `#5A1A1A` | rgb(90 , 26 , 26) | Slightly lighter red-brown for panels; offers contrast against the primary background |
| **Text – Light** | `#F4EDE6` | rgb(244 , 237 , 230) | Soft parchment tone for body copy |
| **Text – White** | `#FFFFFF` | rgb(255 , 255 , 255) | Reserved for headlines and key labels |
| **Hover / Highlight** | `#FFD166` | rgb(255 , 209 , 102) | Bright golden yellow that ignites interactive elements |
| **Banner Red** | `#D34D48` | rgb(211 , 77 , 72) | Universal announcement bar colour carried across Wizarding World pages |

> **Tip:** Gryffindor designs thrive on **contrast and warmth**. Use large swathes of scarlet balanced by antiqued gold accents. Avoid desaturation—this house is all about passion and bravery.

---

## ✍️ Typography

| Element | Recommended Font | Source / Licence | Comments |
|----------|-----------------|------------------|---------|
| **Main Headings** | `Cinzel Decorative` | Google Fonts | Regal capitals echoing heroic shields |
| **Body Text** | `Merriweather` | Google Fonts | Friendly, readable serif with a modern twist |
| **Buttons / Labels** | `IM Fell English SC` | Google Fonts | Old‑world small caps linking back to medieval script |
| **Fallbacks** | `Georgia, Times, serif` | System fonts | Reliable serif stack echoing the theme’s tradition |

**Import Example:**
```css
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Merriweather:wght@400;700&family=IM+Fell+English+SC&display=swap');
