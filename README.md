# Senith Kuruvitage · Portfolio

A responsive portfolio for presenting software projects, user interface design, and interactive development. Built with React, TypeScript and Vite.

## Development

Use Node.js 24 and npm. Clone the repository, then run:

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Structure

```text
src/
  App.tsx          Navigation, portfolio sections and project case studies
  AvatarStage.tsx  Spatial identity and optional GLB portrait viewer
  portfolio.ts     Editable profile, project list, skills and asset paths
  portfolio.css    Theme, layout and section styles
  index.css        Global styles and accessibility settings
  main.tsx         React entry point
```

## Update your portfolio

Edit `src/portfolio.ts` for profile details, skills, projects, technology tags and links. Set the LinkedIn and email fields to your actual contact info. Add a CV PDF in `public/documents/` and set the cv path. Add authentic project screenshots in `public/projects/` and the image field on each project. Until then, artistic project tiles are deliberately abstract, not screenshots.

To add an avatar, put a transparent portrait in `public/images/` or a textured GLB model in `public/models/`. Set the portrait or model path in the profile (for example `/models/senith.glb`). The GLB viewer loads only when configured; the default spatial mark is not a likeness. 

## Workflow

Develop in a feature branch, test with `npm run build`, open a pull request, review and merge to main. Keep project descriptions and credits accurate. Only publish links, credentials-free assets and project material you have permission to share.

## Deployment

Run `npm run build` to generate the portable `dist/` directory. The relative-base Vite configuration supports GitHub Pages project paths and other static hosts.
