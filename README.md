# tvisham.github.io

My personal portfolio: a macOS-desktop-style site where each section is a floating app window.

![Screenshot of the portfolio](docs/screenshot.png)

Live at **[tvisham.github.io](https://tvisham.github.io)**.

## Tech stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org) (strict mode)
- [Vite](https://vite.dev) for dev server and builds
- CSS Modules, with shared design tokens as CSS variables in `src/styles/tokens.css`
- [Vitest](https://vitest.dev) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro) for tests
- ESLint + Prettier
- GitHub Actions → GitHub Pages for deployment

## Project structure

```
.
├── .github/workflows/deploy.yml   # lint, test, build and deploy on push to main
├── public/                        # served as-is: favicon, robots.txt, résumé PDF
├── src/
│   ├── assets/                    # images and GIFs (me.jpg, seattle-postcard.jpg, project demos…)
│   ├── components/                # one component + CSS module per UI piece
│   │   ├── Window.tsx, TitleBar.tsx, Folder.tsx, Dock.tsx, Icon.tsx
│   │   └── Hero, About, Internships, Extracurriculars, Projects, Awards, Skills, Contact
│   ├── data/                      # all site content, with exported TypeScript types
│   ├── hooks/useInView.ts         # scroll-reveal for the award banners
│   ├── lib/assets.ts              # looks up images in src/assets by file name
│   ├── styles/                    # tokens.css (design tokens) and global.css
│   ├── App.tsx
│   └── main.tsx
├── index.html                     # <head>: title, meta description, Open Graph, favicon
└── vite.config.ts
```

## Running locally

Requires Node 20+.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run lint      # ESLint
npm test          # Vitest, single run (npm run test:watch to watch)
npm run build     # type-check and build to dist/
npm run preview   # serve the production build locally
```

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies, lints, runs the tests, builds the site, and publishes `dist/` to GitHub Pages using `actions/upload-pages-artifact` and `actions/deploy-pages`. If any step fails, nothing is deployed.

One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

## Updating content

Components only render data, so content changes happen in `src/data/`:

| File                  | What it holds                                                   |
| --------------------- | --------------------------------------------------------------- |
| `profile.ts`          | name, tagline, intro paragraph, postcard, hometown              |
| `links.ts`            | email, GitHub, LinkedIn, résumé path, section nav, contact copy |
| `internships.ts`      | internship cards                                                |
| `extracurriculars.ts` | Messages-window conversations                                   |
| `projects.ts`         | project windows and their links (`"#"` means not filled in yet) |
| `awards.ts`           | notification banners (icon, tile color, date)                   |
| `skills.ts`           | the three skill columns                                         |

**Images:** drop a file into `src/assets/` with the name the data file expects (for example `me.jpg`, `seattle-postcard.jpg`, `boeing.jpg`, `filinglens.gif`) and it shows up automatically. Until then, a labeled placeholder box keeps the layout in place. `sky.jpg` sets the desktop background. Animated project demos also take a first-frame still (`filinglens-still.png`), shown instead of the GIF to visitors who prefer reduced motion.

**Résumé:** add or replace `public/Mishra_Tvisha_Resume.pdf`.
