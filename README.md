# Senith Kuruvitage — Portfolio

Personal developer portfolio with a real profile photo, filterable project showcase and individually addressable case-study pages. Built with React, TypeScript and Vite, without a backend or 3D runtime.

## Development

Use Node.js 24 and npm.

```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

Production builds generate real static HTML documents for every project, such as `dist/projects/network-studio/index.html`. These support direct navigation and reloads on GitHub Pages without an SPA rewrite rule.

## Project structure

```text
public/
  images/           Portrait and authentic project gallery images
  videos/           Optional local walkthroughs and captions
  documents/        Optional résumé PDF
src/
  components/       Header, theme picker, cards, and video player
  sections/         Home page sections
  pages/            ProjectPage.tsx reusable case-study layout
  data/
    profile.ts      Name, education, biography, photo and contacts
    projects.ts     Project slugs, descriptions, features, process and media
    skills.ts       Technical skill groups
    themes.ts       Appearance palettes
  hooks/            Theme persistence, active sections and scroll reveals
  utils/            Asset URLs, project routes and YouTube validation
  styles/           Theme tokens, responsive layout, components and motion
  App.tsx           Home / individual project page composition
  main.tsx          React entry point
scripts/
  build-project-pages.mjs  Generate static project HTML after Vite build
.github/workflows/
  pages.yml         Build and GitHub Pages deployment
```

## Add or update projects

Edit `src/data/projects.ts`. Each project has a unique lowercase URL slug (for example `network-studio`) and its own overview, role, status, contributions, features, development process, technologies, and optional links or gallery.

- **Repository:** Set `repository` to the real publicly shareable GitHub URL.
- **Project screenshot:** Put approved images in `public/images/projects/`. Set `image`, `imageAlt` and `gallery` entries; all captions must describe the actual image.
- **YouTube:** Set `youtube` to the project's real public YouTube video URL (such as a standard watch link or youtu.be link). The player uses a privacy-enhanced embed and loads only after a visitor clicks play. A direct YouTube link remains available. No fake or unrelated videos are used.
- **Local video:** Alternatively set `video`, `videoPoster` and optionally `captions` to files in `public/videos/`.
- For unpublished videos or screenshots, keep the fields unset. The page clearly indicates missing media.
- Set `demo` and `documentation` only to real intended public links. Do not expose private source material.

## Personal information

Edit `src/data/profile.ts` for the profile, education, biography, photo, email, LinkedIn and optional résumé. The original user-supplied photo is displayed without facial alterations.

## Themes and accessibility

Light, Dark and System modes independently support Ocean Blue, Crimson Red, Emerald Green, Royal Purple, Sunset Amber and Monochrome. Preferences persist in local storage. Theme tokens live in `src/styles/themes.css`, and animation settings respect reduced motion.

## Deployment

The existing GitHub Actions workflow builds and publishes main to GitHub Pages. Feature branches are validated by opening a PR. Merging a reviewed PR publishes the updated portfolio at the existing Pages address. Every generated project page has a unique HTML title and description.

## Media attribution

- Portrait: supplied by Senith Kuruvitage for the portfolio.
- Network Studio gallery: publicly documented screenshots from `senithkuruvitage/network-studio`, `docs/screenshots/`.
- CEYLON heritage gallery: original development asset preview from the portfolio owner, not gameplay footage.
- The Last Exit gallery: publicly documented gameplay screenshot from `senithkuruvitage/the-last-exit`, `docs/images/relay-station.webp`.

Other artwork is a labeled graphic cover, not a fabricated product screenshot. Keep project claims and credits accurate.
