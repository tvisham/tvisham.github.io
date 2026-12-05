# tvisham.github.io

![Preview of the portfolio](public/og-image.png)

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
├── public/                        # served as-is: favicon, robots.txt, résumé PDF, og-image.png
├── src/
│   ├── assets/                    # images and GIFs, plus logos/ and awards/ subfolders
│   ├── components/                # one component + CSS module (+ test) per UI piece
│   │   ├── Window, TitleBar, Folder, Dock, Icon, Picture, PhotoPreview, SectionHeading
│   │   ├── Hero, About, Experience, Extracurriculars, Projects, Skills, Awards, Contact
│   │   └── OnRepeat, Currently       # the About section's music widget and sticky note
│   ├── data/                      # all site content, with exported TypeScript types
│   ├── hooks/                     # useInView (scroll reveal), usePhotoPreview (one preview at a time)
│   ├── lib/                       # assets (image lookup), urls, previewPlacement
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
npm run format    # Prettier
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
| `profile.ts`          | name, tagline, intro, education, postcard, hometown             |
| `links.ts`            | email, GitHub, LinkedIn, résumé path, section nav, contact copy |
| `experience.ts`       | experience cards                                                |
| `projects.ts`         | project windows: description, results, stack, links             |
| `awards.ts`           | notification banners and the scholarships list                  |
| `skills.ts`           | the three skill columns                                         |
| `currently.ts`        | the "on repeat" song and the "currently" sticky note            |
| `extracurriculars.ts` | Messages-window conversations and logos                         |

**Images:** drop a file into `src/assets/` with the name the data file expects (for example `me.jpg`, `seattle-postcard.jpg`, `album-dreams.jpg`, `logos/deca.png`, `awards/stem-signing-day.jpg`) and it shows up automatically. Until then, a labeled placeholder box keeps the layout in place. `sky.jpg` sets the desktop background. Animated project demos also take a first-frame still (`filinglens-still.png`), shown instead of the GIF to visitors who prefer reduced motion.

**Résumé:** add or replace `public/Mishra_Tvisha_Resume.pdf`.
