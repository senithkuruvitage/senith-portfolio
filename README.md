# Senith Kuruvitage — Portfolio

A responsive developer portfolio built with React, TypeScript and Vite. No backend, accounts, WebGL or 3D runtime are required.

## Development

Use Node.js 24 (same version as GitHub Actions).

```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Structure

```text
public/
  images/        Optional profile photos and project screenshots
  videos/        Optional project demonstrations and caption files
  documents/     Optional résumé PDF
src/
  components/    Shared navigation, appearance picker, profile card and project dialog
  sections/      Home, Projects, Skills, About and Contact
  data/
    profile.ts   Name, education, biography, photo and contact links
    projects.ts  Project content, images, links, videos and technologies
    skills.ts    Technical skill groups
    themes.ts    Appearance palette definitions
  hooks/         Theme persistence, scroll navigation, scroll reveals
  utils/         GitHub Pages-safe asset URLs
  styles/
    themes.css   Dark/light and color palette design tokens
    global.css   Reset, typography, buttons and accessibility
    layout.css   Responsive page layout
    components.css  Component styles
    motion.css   Scroll/entrance animations and reduced motion
  App.tsx        Section composition
  main.tsx       React entry point
.github/workflows/pages.yml  Build validation and GitHub Pages publishing
```

## Personalize

- **Profile:** edit `src/data/profile.ts`. Add a 2D photo in `public/images/` and set `portrait: '/images/senith.webp'`. If unset, the typographic initials are displayed. No 3D models or WebGL are used.
- **Projects:** edit `src/data/projects.ts` to add, remove or update a project. Categories and project count update automatically. Add an authentic screenshot, optional video, captions and real links if available. Missing screenshots display abstract artwork, not fake product screenshots.
- **Contacts:** set your verified `email`, `linkedin` and `cv` values in `profile.ts`. Missing contacts are hidden. A résumé can be placed in `public/documents/resume.pdf`.
- **Skills:** edit `src/data/skills.ts`.

Example project:

```ts
{
  id: 'my-project',
  name: 'My Project',
  category: 'Web',
  status: 'In development',
  summary: 'A concise description.',
  contribution: 'What I personally implemented.',
  technologies: ['React', 'TypeScript'],
  image: '/images/project.webp',
  video: '/videos/project.mp4',
  videoPoster: '/images/project-poster.webp',
  captions: '/videos/project.vtt',
  repository: 'https://github.com/your-account/your-project',
  demo: 'https://example.com'
}
```

Supported categories in the Project type are Web, Networking, Games and Learning; extend the type to add a new category.

## Appearance

Choose Light, Dark or System mode independently from Ocean Blue, Crimson Red, Emerald Green, Royal Purple, Sunset Amber and Monochrome. Preferences persist locally in the browser. To add a palette, update `src/data/themes.ts` and add corresponding dark/light CSS tokens in `src/styles/themes.css`. Buttons, links, profile accents, cards and controls inherit theme tokens automatically.

Animations respect the reduced-motion preference. Project dialogs support Escape and restore focus to the opening card. Filters support category and text search.

## GitHub Pages

The existing workflow validates pull requests and deploys main. In repository Settings → Pages, select GitHub Actions as the source. After review, merge a passing pull request into main and wait for deployment. Relative Vite base paths support project hosting.

For changes, create a feature branch, run `npm run build`, open a pull request, then review and merge. Keep project descriptions and credits accurate. Never commit credentials or private project media.
