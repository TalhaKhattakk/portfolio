<div align="center">

<h1>Talha Khattak</h1>

<p><strong>Software Developer. I turn ideas into websites, online stores and apps.</strong></p>

[![CI](https://github.com/TalhaKhattakk/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/TalhaKhattakk/portfolio/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-d5dae1?style=flat&labelColor=0f1012)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-d5dae1?style=flat&labelColor=0f1012)

</div>

---

## About this project

This is the code behind my portfolio. The home page opens with a 3D mechanical keyboard that you can really type on: press a key on your own keyboard, or tap one on screen, and it moves while your words appear on its small display. Around it is a quiet, simple site that shows what I've built and how to reach me.

## Highlights

- **A keyboard made in code.** Every key, light and letter is drawn by the site itself, with no 3D model files to download. It loads after the page text and rests when it's off screen.
- **Type where you want to go.** Write a section or project name on the keyboard, such as "about" or "destiny", and the site takes you there.
- **Smooth from top to bottom.** Scrolling and every scroll effect share a single clock, so they always move together.
- **A cursor with some character.** Mouse users get a dot with a trailing ring. Touch screens keep their normal behaviour.
- **A page for every project.** Each one covers the idea, what it does, how it works and an honest note on where it stands today.
- **Text kept apart from design.** Projects, services and contact details live in two typed files, so updating the site never means digging through components.
- **A contact form that checks as you go,** with clear error messages and a hidden trap for spam bots.
- **Ready for search and sharing,** with page descriptions, a share image, a sitemap and structured data.

## Built with

| Part | Tool | Why I chose it |
| --- | --- | --- |
| Framework | **Next.js and React** | Pages are built ahead of time, so they arrive fast and are easy for search engines to read. |
| Language | **TypeScript** | Strict checks catch mistakes before they reach a visitor. |
| 3D | **Three.js** | Full control over the keyboard, right down to a single key. |
| Motion | **GSAP and Lenis** | Precise animations and smooth scrolling that work as one. |
| Styling | **Tailwind CSS** | One small set of colours and sizes used everywhere. |
| Contact form | **EmailJS** | Sends messages without needing a server of its own. |

## Run it yourself

You need Node.js 20.9 or newer. The version I use is in `.nvmrc`.

```bash
git clone https://github.com/TalhaKhattakk/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run build` | Builds the finished site |
| `npm start` | Runs the finished build |
| `npm run lint` | Looks for common mistakes |
| `npm run typecheck` | Checks the types |

The contact form needs a few optional settings. Copy `.env.example` to `.env.local` and fill them in. The file explains each one.

## Where things are

```
src/
├── app/            Pages, metadata and global styles
├── components/
│   ├── keyboard/   The 3D keyboard
│   ├── layout/     Header and footer
│   ├── motion/     Cursor, smooth scrolling and scroll effects
│   ├── sections/   Home page sections
│   └── ui/         Contact form and other small parts
├── content/        All the text and project details
└── lib/            Shared helpers
public/projects/    Project screenshots
```

## Made for everyone

The site can be used with a keyboard alone, with a skip link and a clear focus outline. If someone's device asks for less motion, the smooth scrolling and entrance effects switch off. If 3D isn't available, the page still works without it.

## Author

**Talha Khattak**, Software Developer · [GitHub](https://github.com/TalhaKhattakk)
