# Theja Kumar — Portfolio

A React + Vite portfolio with the original YTK animated 3D introduction loader and a responsive emerald/dark main portfolio page.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── components/
│   └── Loader/
│       ├── Loader.jsx       # Original GSAP intro sequence
│       ├── Loader.css       # Original loader styling
│       └── LoaderScene.jsx  # Original Three.js globe / scene
├── pages/
│   ├── MainPage.jsx         # Main portfolio page
│   └── MainPage.css         # Main portfolio styling
├── App.jsx                  # Loader-to-portfolio transition
├── index.css                # Global styles
└── main.jsx                 # React entry point
```

The original Loader component, stylesheet and Three.js scene are preserved from the supplied project archive. The main page uses the education, skills and project information available in the project context. Add verified contact/social profile URLs and any additional CV details before publishing.
