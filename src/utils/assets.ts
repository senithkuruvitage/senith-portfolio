// GitHub Pages serves each case study as a real nested HTML document.
const projectPath = /\/projects\/([^/]+)\/(?:index\.html)?$/
export const projectSlug = window.location.pathname.match(projectPath)?.[1] ?? null
export const siteRoot = projectSlug
  ? window.location.pathname.slice(0, window.location.pathname.lastIndexOf('/projects/') + 1)
  : new URL('./', window.location.href).pathname
export const homeHref = (section = 'home') => siteRoot + '#' + section
export const projectHref = (slug: string) => siteRoot + 'projects/' + encodeURIComponent(slug) + '/'
export function publicAsset(path: string) {
  return path.startsWith('/') ? siteRoot + path.slice(1) : path
}
export const external = { target: '_blank', rel: 'noopener noreferrer' } as const
