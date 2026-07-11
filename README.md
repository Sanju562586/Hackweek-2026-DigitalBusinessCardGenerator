<div align="center">

# 🪪 CardCraft
### Digital Business Card Generator

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge)](LICENSE)
[![HackWeek](https://img.shields.io/badge/HackWeek-2026-6366f1?style=for-the-badge)](https://github.com)

<br/>

**Create stunning, print-ready digital business cards in seconds.**  
Pick a template · Customize colors · Add your socials · Download as PNG or PDF.

<br/>

[✦ Features](#-features) · [✦ Templates](#-templates) · [✦ Quick Start](#-quick-start) · [✦ Usage](#-usage) · [✦ Tech Stack](#-tech-stack)

---

</div>

## ✨ Features

| Feature | Details |
|---|---|
| 🖼 **Profile Photo Upload** | Drag-and-drop or click-to-upload · PNG, JPG, WEBP · up to 5 MB |
| 🎨 **6 Unique Templates** | Elegant · Bold · Minimal · Vivid · Dark Pro · Creative |
| 🌈 **8 Accent Color Themes** | Violet · Rose · Cyan · Emerald · Amber · Slate · Gold · Ruby |
| ⚡ **Real-time Preview** | Card updates instantly as you type — no "submit" needed |
| 📥 **PNG Export** | 3× high-resolution image via `html2canvas` |
| 📄 **PDF Export** | Print-ready 3.5″ × 2″ business card via `jsPDF` |
| 📋 **Copy as Text** | One-click plain-text copy of all card details |
| 🔗 **Social Links** | LinkedIn · GitHub · X/Twitter · Instagram · Behance |
| 📱 **Responsive Design** | Works on desktop, tablet, and mobile |
| 🚫 **Zero Dependencies** | Pure HTML + CSS + Vanilla JS — no framework, no build step |

---

## 🗂 Project Structure

```
BusinessCardGenerator/
│
├── index.html        ← App shell, form fields, layout
├── style.css         ← All styles (glassmorphism, card templates, animations)
├── app.js            ← Logic (live preview, export, color themes, drag-drop)
└── README.md         ← You are here
```

---

## 🃏 Templates

Six professionally designed card layouts — each fully responsive to your accent color choice.

| # | Name | Style |
|---|---|---|
| 1 | **Elegant** | Dark panel + gradient left sidebar + avatar |
| 2 | **Bold** | Color top-bar + square avatar + side tagline |
| 3 | **Minimal** | Clean white card + accent rule + serif typography |
| 4 | **Vivid** | Full gradient background + dot pattern overlay |
| 5 | **Dark Pro** | Near-black luxury card + gold accent bar + Playfair serif |
| 6 | **Creative** | Bold split-panel · color half + info half |

> Every template supports all 8 accent color themes and adapts its color usage to your chosen palette.

---

## 🚀 Quick Start

Since CardCraft is a **pure static web app**, no installation or build step is required.

### Option A — Open directly in browser

```bash
# Clone or download the project
git clone https://github.com/your-username/BusinessCardGenerator.git

# Open index.html in any modern browser
# (double-click it, or drag it into Chrome/Edge/Firefox)
```

### Option B — Serve with a local dev server

```bash
# Using Python (comes pre-installed on most systems)
python -m http.server 8080
# → Open http://localhost:8080

# Using Node.js / npx
npx serve .
# → Open the URL shown in the terminal

# Using VS Code
# Install the "Live Server" extension → click "Go Live" in the status bar
```

> **Internet required** on first load to pull Google Fonts and the CDN libraries (html2canvas, jsPDF). After that, it works fully offline.

---

## 📖 Usage

### 1 · Fill in your details

| Section | Fields |
|---|---|
| **Profile Photo** | Upload any image (drag-and-drop supported) |
| **Personal Info** | Full Name *(required)*, Job Title, Company, Tagline / Bio |
| **Contact** | Email, Phone, Website, Location |
| **Social Links** | LinkedIn, GitHub, X / Twitter, Instagram, Behance |

### 2 · Choose a template

Click any of the **6 template thumbnails** in the top-right panel.  
The card preview updates instantly.

### 3 · Pick an accent color

Click any of the **8 color swatches**.  
Gradients, borders, and highlights all adapt automatically.

### 4 · Export

| Button | Output |
|---|---|
| **Download PNG** | `yourname_business_card.png` at 3× resolution |
| **Download PDF** | `yourname_business_card.pdf` at 3.5″ × 2″ (print-ready) |
| **Copy as Text** | Copies all card info to clipboard in plain text |

---

## 🧩 Tech Stack

| Library | Version | Purpose |
|---|---|---|
| [html2canvas](https://html2canvas.hertzen.com/) | `1.4.1` | Captures the live card DOM as a canvas for PNG export |
| [jsPDF](https://github.com/parallax/jsPDF) | `2.5.1` | Generates the print-ready PDF from the canvas image |
| [Google Fonts](https://fonts.google.com/) | — | Inter · Playfair Display · Space Grotesk · Syne |

No npm, no bundler, no framework — just three `<script>` tags and vanilla JS.

---

## 🎨 Design System

### Typography

| Font | Usage |
|---|---|
| **Syne** | Headings, logo, template names |
| **Space Grotesk** | Card name text, UI buttons |
| **Playfair Display** | Template 3 (Minimal) & Template 5 (Dark Pro) card names |
| **Inter** | All UI body text and form labels |

### Color Palettes

```
Violet   #6366f1 → #a855f7
Rose     #f43f5e → #ec4899
Cyan     #06b6d4 → #3b82f6
Emerald  #10b981 → #06b6d4
Amber    #f59e0b → #f97316
Slate    #475569 → #94a3b8
Gold     #b7950b → #d4ac0d
Ruby     #be123c → #e11d48
```

---

## 🌐 Browser Support

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full support |
| Edge 90+ | ✅ Full support |
| Firefox 88+ | ✅ Full support |
| Safari 14+ | ✅ Full support |
| Mobile Chrome/Safari | ✅ Responsive |

> **Note:** `html2canvas` may occasionally miss certain CSS properties (e.g., `backdrop-filter`) in the exported image. The card is designed to look great even without those effects in the export.

---

## 🛠 Customization

### Adding a new template

1. Add a new `<button>` in the template grid inside `index.html`
2. Add the corresponding CSS block in `style.css` (follow the `.template-N` naming pattern)
3. Add a `case N:` block in the `generateCard()` switch statement in `app.js`

### Adding a new color theme

1. Add a `<button class="swatch">` in the `#swatchRow` div in `index.html`
2. Add a `.color-newname { --a1: ...; --a2: ...; }` rule in `style.css`
3. Add the palette entry to the `colorPalettes` object in `app.js`

### Changing card dimensions

The card is `350px × 200px` (matching a real 3.5″ × 2″ card at 100dpi).  
To change dimensions, update `.bcard { width: ...; height: ...; }` in `style.css`  
and adjust the `cardW` / `cardH` values in `downloadAsPDF()` in `app.js`.

---

## 📸 Screenshots

> Open `index.html` in your browser to see the full experience.

```
┌─────────────────────────────────────────────────────┐
│  HEADER: CardCraft logo + badge pills               │
├───────────────────┬─────────────────────────────────┤
│  LEFT PANEL       │  RIGHT PANEL                    │
│  ─────────────    │  ┌───────────────────────────┐  │
│  Photo upload     │  │  Template picker (6 cards)│  │
│  Personal info    │  └───────────────────────────┘  │
│  Contact fields   │  ┌───────────────────────────┐  │
│  Social links     │  │  Live card preview        │  │
│  Color swatches   │  │  ┌─────────────────────┐  │  │
│  ──────────────   │  │  │  YOUR BUSINESS CARD │  │  │
│  Generate button  │  │  └─────────────────────┘  │  │
│                   │  └───────────────────────────┘  │
│                   │  ┌───────────────────────────┐  │
│                   │  │  Export: PNG | PDF | Text │  │
│                   │  └───────────────────────────┘  │
└───────────────────┴─────────────────────────────────┘
```

---

## 📄 License

```
MIT License

Copyright (c) 2026 HackWeek Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

<div align="center">

**Built with ❤️ during HackWeek 2026**

Made with pure HTML · CSS · Vanilla JS — no framework required.

⭐ Star this repo if you found it useful!

</div>
