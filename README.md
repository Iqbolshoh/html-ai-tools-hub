# 🤖 HTML AI Tools Hub — SaaS Landing Page

A dark, futuristic **landing page for an AI tools platform**. 🚀 It has a sticky glass header, a gradient hero, a grid of four AI tool cards and a two-plan pricing section, all in one page.

Plain **HTML, CSS and a few lines of JavaScript**. No build step, no framework, no dependencies to install. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Font%20Awesome-6.5-528DD7.svg?style=for-the-badge&logo=fontawesome&logoColor=white" alt="Font Awesome 6.5">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🧭 Page Sections](#-page-sections)
- [🚀 Getting Started](#-getting-started)
- [🎨 Customizing](#-customizing)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🧊 **Glassmorphism UI:** translucent header and cards with `backdrop-filter` blur on a deep navy radial gradient.
- 📌 **Sticky header** with the logo, anchor links to the sections and a gradient "Get Started" button that jumps to the plans.
- 🧭 **Smooth anchor scrolling** that keeps section titles clear of the sticky header.
- 🌟 **Gradient hero title** ("Build Smarter with *AI Tools*") and an "Explore Tools" button that scrolls to the tools.
- 🧰 **Four AI tool cards:** AI Writer, AI Image, AI Code and AI Chat, each with a Font Awesome icon.
- 🎬 **Fade-up reveal:** the tool cards slide up and fade in as they enter the screen (`IntersectionObserver` in `script.js`); it is switched off for visitors who prefer reduced motion.
- 🎯 **Hover effects:** cards lift with a cyan glow, buttons scale up, nav links turn cyan.
- 💰 **Pricing plans:** a Free plan and a highlighted Pro plan with a glowing border.
- 📱 **Responsive:** `auto-fit` columns go from four cards in a row on desktop to one column on phones, and on small screens the header wraps its links onto a second row and the hero title shrinks.
- 🔤 **Poppins** font from Google Fonts.

## 📸 Screenshots

### 🖥 Desktop

| Home | Tool cards (hover) |
| :---: | :---: |
| ![Home on desktop](./screenshots/01-desktop-home.webp) | ![Tool cards with hover glow](./screenshots/02-desktop-tools-hover.webp) |

| Pricing (Pro plan hover) | Tablet (768 px) |
| :---: | :---: |
| ![Pricing plans](./screenshots/03-desktop-pricing-hover.webp) | ![Tablet view](./screenshots/05-tablet-home.webp) |

<details>
<summary>🖼 Full desktop page</summary>

![Full desktop page](./screenshots/04-desktop-full.webp)

</details>

### 📱 Mobile (390 px)

| Home | Tools | Pricing |
| :---: | :---: | :---: |
| ![Mobile home](./screenshots/06-mobile-home.webp) | ![Mobile tools](./screenshots/07-mobile-tools.webp) | ![Mobile pricing](./screenshots/08-mobile-pricing.webp) |

<details>
<summary>🖼 Full mobile page</summary>

![Full mobile page](./screenshots/09-mobile-full.webp)

</details>

## 🧭 Page Sections

| Section | Anchor | What it shows |
| --- | --- | --- |
| 📌 Header | — | Logo, links to Tools / Pricing / About, "Get Started" (→ `#pricing`) |
| 🌟 Hero | — | Headline, one-line pitch, "Explore Tools" (→ `#tools`) |
| 🧰 Popular AI Tools | `#tools` | AI Writer, AI Image, AI Code, AI Chat cards |
| 💰 Pricing Plans | `#pricing` | Free ($0 / month) and Pro ($9.99 / month) |
| 📄 Footer | `#about` | Copyright line |

> ℹ️ This is a front-end landing page only: there is no backend, and the plan buttons do not take payments.

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/html-ai-tools-hub.git
cd html-ai-tools-hub
```

Then either:

- 📂 open `index.html` in your browser, or
- 🌐 serve the folder locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

An internet connection is needed for the Font Awesome icons (cdnjs) and the Poppins font (Google Fonts).

## 🎨 Customizing

- 🎨 **Colors:** the accent gradient is `linear-gradient(45deg, #7b61ff, #00e5ff)` in `style.css` (`.btn`, `.hero span`); the cyan accent is `#00e5ff`.
- 🧰 **Tools:** copy a `.card` block inside `#tools` in `index.html` and pick any [Font Awesome](https://fontawesome.com/icons) icon.
- 💰 **Plans:** edit the `.price-card` blocks; add the `premium` class to highlight a plan.
- 🎬 **Reveal animation:** the start offset (`translateY(50px)`) and duration (`0.6s`) live in the `.card.reveal` rule in `style.css`.

## 🗂 Structure

```text
html-ai-tools-hub/
├── index.html      # page markup: header, hero, tools, pricing, footer
├── style.css       # dark glassmorphism theme, reveal animation, mobile layout
├── script.js       # fade-up reveal of the tool cards (IntersectionObserver)
├── screenshots/    # README images (WebP)
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 **HTML5** — semantic sections with anchor navigation
- 🎨 **CSS3** — Flexbox, CSS Grid (`auto-fit` / `minmax`), gradients, `backdrop-filter`, transitions
- ⚡ **Vanilla JavaScript** — `IntersectionObserver` reveal animation
- 🔣 **Font Awesome 6.5** — icons via CDN
- 🔤 **Google Fonts** — Poppins

## 🤝 Contributing

Ideas and pull requests are welcome! 🎯

1. 🍴 Fork the repository
2. 🌿 Create a branch: `git checkout -b feature/my-idea`
3. 💾 Commit your changes: `git commit -m "feat: add my idea"`
4. 🚀 Push and open a pull request

Some ideas: a testimonials section, a FAQ accordion, a light theme toggle, or a yearly/monthly price switch.

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
