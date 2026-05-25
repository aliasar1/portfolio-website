# Ali Asar Khowaja — Portfolio

A responsive, elegant portfolio website built with **Next.js 14** and **Tailwind CSS**.

## ✨ Features

- Responsive design (mobile-first)
- Smooth scroll animations with Intersection Observer
- Particle canvas animation in hero
- Dark theme with amber/gold accent palette
- Sections: Hero · About · Skills · Projects · Contact
- Scroll-aware sticky navigation
- Contact form (opens mail client via `mailto:`)
- All projects linked to GitHub repos

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📦 Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deploys.

## 🎨 Customization

- **Personal info**: Update `components/Hero.jsx` and `components/About.jsx`
- **Projects**: Edit the `projects` array in `components/Projects.jsx`
- **Skills**: Edit the `categories` array in `components/Skills.jsx`
- **Colors**: CSS variables in `app/globals.css` (`:root` block)
- **Fonts**: Change Google Fonts import in `app/globals.css`

## 🗂️ Structure

```
portfolio/
├── app/
│   ├── layout.js        # Root layout + metadata
│   ├── page.js          # Home page assembly
│   └── globals.css      # Global styles, CSS variables, animations
├── components/
│   ├── Navbar.jsx       # Sticky nav with active state
│   ├── Hero.jsx         # Hero with particle canvas
│   ├── About.jsx        # About + stats + highlight cards
│   ├── Skills.jsx       # Tech stack categories
│   ├── Projects.jsx     # GitHub projects grid
│   ├── Contact.jsx      # Contact form + links
│   └── Footer.jsx       # Footer
├── package.json
├── tailwind.config.js
└── next.config.mjs
```

## 📝 Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Google Fonts (Playfair Display, DM Sans, JetBrains Mono)
- Vanilla JS canvas for particles
- Intersection Observer for scroll animations
